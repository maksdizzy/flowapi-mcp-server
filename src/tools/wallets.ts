import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { FlowApiClient } from '../client/flowapi.js';
import { z } from 'zod';

const getUserWalletSchema = z.object({
  user_id: z.string().uuid().optional(),
  webapp_user_id: z.string().uuid().optional(),
  telegram_user_id: z.string().optional(),
  discord_user_id: z.string().optional(),
  camunda_user_id: z.string().optional()
}).refine(data => Object.values(data).some(v => v !== undefined), {
  message: "At least one user identifier must be provided"
});

export const createWalletTools = (client: FlowApiClient): Tool[] => [
  {
    name: 'get_user_wallets',
    description: 'Get wallet information for a user by various identifiers. System-level operation for wallet management.',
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
        }
      }
    }
  }
];

export const handleWalletTools = async (name: string, args: any, client: FlowApiClient) => {
  try {
    switch (name) {
      case 'get_user_wallets': {
        const params = getUserWalletSchema.parse(args);
        const wallets = await client.getUserWallet(params);
        
        if (!wallets || wallets.length === 0) {
          return {
            content: [{
              type: 'text',
              text: 'No wallets found for the specified user'
            }]
          };
        }
        
        return {
          content: [{
            type: 'text', 
            text: `Found ${wallets.length} wallet(s):\n${JSON.stringify(wallets, null, 2)}`
          }]
        };
      }
      
      default:
        throw new Error(`Unknown wallet tool: ${name}`);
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