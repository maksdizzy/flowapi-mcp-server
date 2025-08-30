import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { FlowApiClient } from '../client/flowapi.js';
import { z } from 'zod';

const getExternalWorkersSchema = z.object({
  limit: z.number().int().min(1).max(100).optional().default(10),
  offset: z.number().int().min(0).optional().default(0)
});

const createExternalWorkerSchema = z.object({
  name: z.string().min(1),
  endpoint: z.string().url(),
  is_active: z.boolean().optional().default(true),
  config: z.record(z.any()).optional().default({})
});

const updateExternalWorkerSchema = z.object({
  worker_id: z.string(),
  name: z.string().min(1).optional(),
  endpoint: z.string().url().optional(),
  is_active: z.boolean().optional(),
  config: z.record(z.any()).optional()
});

export const createExternalWorkerTools = (client: FlowApiClient): Tool[] => [
  {
    name: 'list_external_workers',
    description: 'List external workers with pagination. System-level operation for worker management.',
    inputSchema: {
      type: 'object',
      properties: {
        limit: {
          type: 'number',
          description: 'Maximum number of workers to return',
          minimum: 1,
          maximum: 100,
          default: 10
        },
        offset: {
          type: 'number',
          description: 'Number of workers to skip',
          minimum: 0,
          default: 0
        }
      }
    }
  },
  {
    name: 'create_external_worker',
    description: 'Create a new external worker. System-level operation for worker management.',
    inputSchema: {
      type: 'object',
      properties: {
        name: {
          type: 'string',
          description: 'Worker name',
          minLength: 1
        },
        endpoint: {
          type: 'string',
          format: 'uri',
          description: 'Worker endpoint URL'
        },
        is_active: {
          type: 'boolean',
          description: 'Whether worker is active',
          default: true
        },
        config: {
          type: 'object',
          description: 'Worker configuration',
          default: {}
        }
      },
      required: ['name', 'endpoint']
    }
  },
  {
    name: 'get_external_worker',
    description: 'Get external worker details by ID. System-level operation.',
    inputSchema: {
      type: 'object',
      properties: {
        worker_id: {
          type: 'string',
          description: 'External worker ID'
        }
      },
      required: ['worker_id']
    }
  },
  {
    name: 'update_external_worker',
    description: 'Update external worker configuration. System-level operation.',
    inputSchema: {
      type: 'object',
      properties: {
        worker_id: {
          type: 'string',
          description: 'External worker ID'
        },
        name: {
          type: 'string',
          description: 'Worker name',
          minLength: 1
        },
        endpoint: {
          type: 'string',
          format: 'uri',
          description: 'Worker endpoint URL'
        },
        is_active: {
          type: 'boolean',
          description: 'Whether worker is active'
        },
        config: {
          type: 'object',
          description: 'Worker configuration'
        }
      },
      required: ['worker_id']
    }
  },
  {
    name: 'delete_external_worker',
    description: 'Delete an external worker. System-level administrative operation.',
    inputSchema: {
      type: 'object',
      properties: {
        worker_id: {
          type: 'string',
          description: 'External worker ID'
        }
      },
      required: ['worker_id']
    }
  }
];

export const handleExternalWorkerTools = async (name: string, args: any, client: FlowApiClient) => {
  try {
    switch (name) {
      case 'list_external_workers': {
        const params = getExternalWorkersSchema.parse(args);
        const workers = await client.getExternalWorkers(params.limit, params.offset);
        return {
          content: [{
            type: 'text',
            text: `Found ${workers.length} external workers:\n${JSON.stringify(workers, null, 2)}`
          }]
        };
      }
      
      case 'create_external_worker': {
        const workerData = createExternalWorkerSchema.parse(args);
        const worker = await client.createExternalWorker(workerData);
        return {
          content: [{
            type: 'text',
            text: `External worker created successfully:\n${JSON.stringify(worker, null, 2)}`
          }]
        };
      }
      
      case 'get_external_worker': {
        const { worker_id } = args;
        const worker = await client.getExternalWorker(worker_id);
        return {
          content: [{
            type: 'text',
            text: `External worker details:\n${JSON.stringify(worker, null, 2)}`
          }]
        };
      }
      
      case 'update_external_worker': {
        const { worker_id, ...updateData } = updateExternalWorkerSchema.parse(args);
        const worker = await client.updateExternalWorker(worker_id, updateData);
        return {
          content: [{
            type: 'text',
            text: `External worker updated successfully:\n${JSON.stringify(worker, null, 2)}`
          }]
        };
      }
      
      case 'delete_external_worker': {
        const { worker_id } = args;
        await client.deleteExternalWorker(worker_id);
        return {
          content: [{
            type: 'text',
            text: `External worker ${worker_id} deleted successfully`
          }]
        };
      }
      
      default:
        throw new Error(`Unknown external worker tool: ${name}`);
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