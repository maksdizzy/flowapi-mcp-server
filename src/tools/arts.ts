import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { FlowApiClient } from '../client/flowapi.js';
import { z } from 'zod';

const getArtsSchema = z.object({
  limit: z.number().int().min(1).max(100).optional().default(10),
  offset: z.number().int().min(0).optional().default(0),
  parameters: z.string().optional().default('{}')
});

const getCollectionsSchema = z.object({
  parent_id: z.string().optional(),
  limit: z.number().int().min(1).max(100).optional().default(10),
  offset: z.number().int().min(0).optional().default(0)
});

export const createArtTools = (client: FlowApiClient): Tool[] => [
  {
    name: 'list_arts',
    description: 'Get list of arts with optional parameters and filters. Works with sys_key authentication.',
    inputSchema: {
      type: 'object',
      properties: {
        limit: {
          type: 'number',
          description: 'Maximum number of arts to return',
          minimum: 1,
          maximum: 100,
          default: 10
        },
        offset: {
          type: 'number',
          description: 'Number of arts to skip',
          minimum: 0,
          default: 0
        },
        parameters: {
          type: 'string',
          description: 'Query parameters as JSON string for filtering',
          default: '{}'
        }
      }
    }
  },
  {
    name: 'get_art',
    description: 'Get art details by ID. System-level operation.',
    inputSchema: {
      type: 'object',
      properties: {
        art_id: {
          type: 'string',
          description: 'Art ID'
        }
      },
      required: ['art_id']
    }
  },
  {
    name: 'get_recommended_arts',
    description: 'Get recommended arts for discovery. System-level operation.',
    inputSchema: {
      type: 'object',
      properties: {
        count: {
          type: 'number',
          description: 'Number of recommended arts to return',
          minimum: 1,
          maximum: 10,
          default: 10
        }
      }
    }
  },
  {
    name: 'list_art_collections',
    description: 'List art collections with optional filters. System-level operation.',
    inputSchema: {
      type: 'object',
      properties: {
        parent_id: {
          type: 'string',
          description: 'Parent collection ID for nested collections'
        },
        limit: {
          type: 'number',
          description: 'Maximum number of collections to return',
          minimum: 1,
          maximum: 100,
          default: 10
        },
        offset: {
          type: 'number',
          description: 'Number of collections to skip',
          minimum: 0,
          default: 0
        }
      }
    }
  },
  {
    name: 'get_art_collection',
    description: 'Get art collection details by ID. System-level operation.',
    inputSchema: {
      type: 'object',
      properties: {
        collection_id: {
          type: 'string',
          description: 'Art collection ID'
        }
      },
      required: ['collection_id']
    }
  }
];

export const handleArtTools = async (name: string, args: any, client: FlowApiClient) => {
  try {
    switch (name) {
      case 'list_arts': {
        const params = getArtsSchema.parse(args);
        const arts = await client.getArts(params.limit, params.offset, params.parameters);
        return {
          content: [{
            type: 'text',
            text: `Found ${arts.length} arts:\n${JSON.stringify(arts, null, 2)}`
          }]
        };
      }
      
      case 'get_art': {
        const { art_id } = args;
        const art = await client.getArt(art_id);
        return {
          content: [{
            type: 'text',
            text: `Art details:\n${JSON.stringify(art, null, 2)}`
          }]
        };
      }
      
      case 'get_recommended_arts': {
        const { count = 10 } = args;
        const arts = await client.getRecommendedArts(count);
        return {
          content: [{
            type: 'text',
            text: `Found ${arts.length} recommended arts:\n${JSON.stringify(arts, null, 2)}`
          }]
        };
      }
      
      case 'list_art_collections': {
        const params = getCollectionsSchema.parse(args);
        const collections = await client.getCollections(params.parent_id, params.limit, params.offset);
        return {
          content: [{
            type: 'text',
            text: `Found ${collections.length} collections:\n${JSON.stringify(collections, null, 2)}`
          }]
        };
      }
      
      case 'get_art_collection': {
        const { collection_id } = args;
        const collection = await client.getCollection(collection_id);
        return {
          content: [{
            type: 'text',
            text: `Collection details:\n${JSON.stringify(collection, null, 2)}`
          }]
        };
      }
      
      default:
        throw new Error(`Unknown art tool: ${name}`);
    }
  } catch (error: any) {
    const errorMessage = error.response?.data?.error || error.response?.data?.message || error.message;
    const errorStatus = error.response?.status || 'Unknown';
    const errorDetail = error.response?.data ? JSON.stringify(error.response.data, null, 2) : 'No details';
    
    return {
      content: [{
        type: 'text',
        text: `Error ${errorStatus}: ${errorMessage}\n\nDetails: ${errorDetail}\n\nTool: ${name}`
      }],
      isError: true
    };
  }
};