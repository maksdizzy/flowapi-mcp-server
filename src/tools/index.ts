import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { FlowApiClient } from '../client/flowapi.js';

// Import all tool modules
import { createUserTools, handleUserTools } from './users.js';
import { createWalletTools, handleWalletTools } from './wallets.js';
import { createExternalWorkerTools, handleExternalWorkerTools } from './external-workers.js';
import { createInviteTools, handleInviteTools } from './invites.js';
import { createSystemTools, handleSystemTools } from './system.js';
import { createArtTools, handleArtTools } from './arts.js';

export const createAllTools = (client: FlowApiClient): Tool[] => {
  return [
    ...createSystemTools(client),
    ...createUserTools(client),
    ...createWalletTools(client),
    ...createExternalWorkerTools(client),
    ...createInviteTools(client),
    ...createArtTools(client)
  ];
};

export const handleToolCall = async (name: string, args: any, client: FlowApiClient) => {
  // System tools
  if (['flowapi_health_check', 'flowapi_system_info'].includes(name)) {
    return handleSystemTools(name, args, client);
  }
  
  // User tools
  if (['search_users', 'create_user', 'get_user', 'delete_user'].includes(name)) {
    return handleUserTools(name, args, client);
  }
  
  // Wallet tools
  if (['get_user_wallets'].includes(name)) {
    return handleWalletTools(name, args, client);
  }
  
  // External worker tools
  if (['list_external_workers', 'create_external_worker', 'get_external_worker', 'update_external_worker', 'delete_external_worker'].includes(name)) {
    return handleExternalWorkerTools(name, args, client);
  }
  
  // Invite tools
  if (['get_invited_wallets', 'get_invited_wallets_by_token'].includes(name)) {
    return handleInviteTools(name, args, client);
  }
  
  // Art tools
  if (['list_arts', 'create_art', 'get_art', 'update_art', 'get_recommended_arts', 'get_next_arts', 'get_arts_history', 'list_art_collections', 'create_art_collection', 'get_art_collection'].includes(name)) {
    return handleArtTools(name, args, client);
  }
  
  throw new Error(`Unknown tool: ${name}`);
};

// Tool categories for documentation
export const toolCategories = {
  system: {
    name: 'System Operations',
    description: 'Health checks and system information',
    tools: ['flowapi_health_check', 'flowapi_system_info']
  },
  users: {
    name: 'User Management',
    description: 'Search, create, update and manage users',
    tools: ['search_users', 'create_user', 'get_user', 'delete_user']
  },
  wallets: {
    name: 'Wallet Operations', 
    description: 'Retrieve and manage user wallet information',
    tools: ['get_user_wallets']
  },
  workers: {
    name: 'External Workers',
    description: 'Manage external worker processes and configurations',
    tools: ['list_external_workers', 'create_external_worker', 'get_external_worker', 'update_external_worker', 'delete_external_worker']
  },
  invites: {
    name: 'Invite System',
    description: 'Manage blockchain invitations and wallet access',
    tools: ['get_invited_wallets', 'get_invited_wallets_by_token']
  },
  arts: {
    name: 'Art & NFT Operations',
    description: 'Manage arts, NFTs, and collections',
    tools: ['list_arts', 'create_art', 'get_art', 'update_art', 'get_recommended_arts', 'get_next_arts', 'get_arts_history', 'list_art_collections', 'create_art_collection', 'get_art_collection']
  }
};