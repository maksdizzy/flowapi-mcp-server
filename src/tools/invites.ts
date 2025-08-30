import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { FlowApiClient } from '../client/flowapi.js';
import { z } from 'zod';

const getInvitedWalletsSchema = z.object({
  chain_id: z.number().int(),
  only_updated: z.boolean().optional().default(true)
});

const getInvitedWalletsByTokenSchema = z.object({
  chain_id: z.number().int(),
  token_id: z.number().int()
});

export const createInviteTools = (client: FlowApiClient): Tool[] => [
  {
    name: 'get_invited_wallets',
    description: 'Get invited wallet addresses for a specific chain. System-level operation for invite management.',
    inputSchema: {
      type: 'object',
      properties: {
        chain_id: {
          type: 'number',
          description: 'Blockchain chain ID'
        },
        only_updated: {
          type: 'boolean',
          description: 'Only return recently updated wallets',
          default: true
        }
      },
      required: ['chain_id']
    }
  },
  {
    name: 'get_invited_wallets_by_token',
    description: 'Get invited wallet addresses for a specific chain and token. System-level operation requiring authentication.',
    inputSchema: {
      type: 'object', 
      properties: {
        chain_id: {
          type: 'number',
          description: 'Blockchain chain ID'
        },
        token_id: {
          type: 'number',
          description: 'Token ID'
        }
      },
      required: ['chain_id', 'token_id']
    }
  }
];

export const handleInviteTools = async (name: string, args: any, client: FlowApiClient) => {
  try {
    switch (name) {
      case 'get_invited_wallets': {
        const params = getInvitedWalletsSchema.parse(args);
        const wallets = await client.getInvitedWallets(params.chain_id, params.only_updated);
        
        return {
          content: [{
            type: 'text',
            text: `Found ${wallets.length} invited wallets for chain ${params.chain_id}:\n` +
                  JSON.stringify(wallets, null, 2)
          }]
        };
      }
      
      case 'get_invited_wallets_by_token': {
        const params = getInvitedWalletsByTokenSchema.parse(args);
        const wallets = await client.getInvitedWalletsByToken(params.chain_id, params.token_id);
        
        return {
          content: [{
            type: 'text',
            text: `Found ${wallets.length} invited wallets for chain ${params.chain_id}, token ${params.token_id}:\n` +
                  JSON.stringify(wallets, null, 2)
          }]
        };
      }
      
      default:
        throw new Error(`Unknown invite tool: ${name}`);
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