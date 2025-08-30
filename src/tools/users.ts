import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { FlowApiClient } from '../client/flowapi.js';
import { z } from 'zod';

const searchUsersSchema = z.object({
  is_block: z.boolean().optional(),
  is_premium: z.boolean().optional(), 
  is_admin: z.boolean().optional(),
  page: z.number().int().min(1).optional(),
  page_size: z.number().int().min(1).max(100).optional()
});

const createUserSchema = z.object({
  webapp_user_id: z.string().uuid().optional(),
  telegram_user_id: z.string().optional(),
  discord_user_id: z.string().optional(),
  camunda_user_id: z.string().optional(),
  blofin_user_id: z.number().optional(),
  is_premium: z.boolean().optional(),
  is_admin: z.boolean().optional()
});

const getUserBySchema = z.object({
  user_id: z.string().uuid().optional(),
  webapp_user_id: z.string().uuid().optional(),
  telegram_user_id: z.string().optional(),
  discord_user_id: z.string().optional(),
  camunda_user_id: z.string().optional(),
  blofin_user_id: z.number().optional()
}).refine(data => Object.values(data).some(v => v !== undefined), {
  message: "At least one user identifier must be provided"
});

export const createUserTools = (client: FlowApiClient): Tool[] => [
  {
    name: 'search_users',
    description: 'Search for users with optional filters. System-level operation for administrative purposes.',
    inputSchema: {
      type: 'object',
      properties: {
        is_block: {
          type: 'boolean',
          description: 'Filter by blocked users'
        },
        is_premium: {
          type: 'boolean', 
          description: 'Filter by premium users'
        },
        is_admin: {
          type: 'boolean',
          description: 'Filter by admin users'
        },
        page: {
          type: 'number',
          description: 'Page number (1-based)',
          minimum: 1
        },
        page_size: {
          type: 'number',
          description: 'Number of users per page',
          minimum: 1,
          maximum: 100
        }
      }
    }
  },
  {
    name: 'create_user',
    description: 'Create a new user in the system. System-level operation for user management.',
    inputSchema: {
      type: 'object',
      properties: {
        webapp_user_id: {
          type: 'string',
          format: 'uuid',
          description: 'Web application user ID'
        },
        telegram_user_id: {
          type: 'string',
          description: 'Telegram user ID'
        },
        discord_user_id: {
          type: 'string',
          description: 'Discord user ID'
        },
        camunda_user_id: {
          type: 'string',
          description: 'Camunda workflow user ID'
        },
        blofin_user_id: {
          type: 'number',
          description: 'Blofin integration user ID'
        },
        is_premium: {
          type: 'boolean',
          description: 'Whether user has premium status'
        },
        is_admin: {
          type: 'boolean',
          description: 'Whether user has admin privileges'
        }
      }
    }
  },
  {
    name: 'get_user',
    description: 'Get user information by various identifiers. At least one identifier must be provided.',
    inputSchema: {
      type: 'object',
      properties: {
        user_id: {
          type: 'string',
          format: 'uuid',
          description: 'Internal user ID'
        },
        webapp_user_id: {
          type: 'string',
          format: 'uuid',
          description: 'Web application user ID'
        },
        telegram_user_id: {
          type: 'string',
          description: 'Telegram user ID'
        },
        discord_user_id: {
          type: 'string',
          description: 'Discord user ID'  
        },
        camunda_user_id: {
          type: 'string',
          description: 'Camunda workflow user ID'
        },
        blofin_user_id: {
          type: 'number',
          description: 'Blofin integration user ID'
        }
      }
    }
  },
  {
    name: 'delete_user',
    description: 'Delete a user by user ID. System-level administrative operation.',
    inputSchema: {
      type: 'object',
      properties: {
        user_id: {
          type: 'string',
          description: 'User ID to delete'
        }
      },
      required: ['user_id']
    }
  }
];

export const handleUserTools = async (name: string, args: any, client: FlowApiClient) => {
  try {
    switch (name) {
      case 'search_users': {
        const params = searchUsersSchema.parse(args);
        const result = await client.searchUsers(params);
        return {
          content: [{
            type: 'text',
            text: `Found ${result.total} users (page ${result.page}/${result.total_pages}):\n` +
                  JSON.stringify(result.users, null, 2)
          }]
        };
      }
      
      case 'create_user': {
        const userData = createUserSchema.parse(args);
        const user = await client.createUser(userData);
        return {
          content: [{
            type: 'text',
            text: `User created successfully:\n${JSON.stringify(user, null, 2)}`
          }]
        };
      }
      
      case 'get_user': {
        const params = getUserBySchema.parse(args);
        const user = await client.getUserBy(params);
        return {
          content: [{
            type: 'text',
            text: `User details:\n${JSON.stringify(user, null, 2)}`
          }]
        };
      }
      
      case 'delete_user': {
        const { user_id } = args;
        await client.deleteUser(user_id);
        return {
          content: [{
            type: 'text',
            text: `User ${user_id} deleted successfully`
          }]
        };
      }
      
      default:
        throw new Error(`Unknown user tool: ${name}`);
    }
  } catch (error: any) {
    return {
      content: [{
        type: 'text',
        text: `Error: ${error.message}`
      }],
      isError: true
    };
  }
};