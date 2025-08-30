import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { FlowApiClient } from '../client/flowapi.js';

export const createSystemTools = (client: FlowApiClient): Tool[] => [
  {
    name: 'flowapi_health_check',
    description: 'Check FlowAPI system health and connectivity. Verifies system is operational.',
    inputSchema: {
      type: 'object',
      properties: {}
    }
  },
  {
    name: 'flowapi_system_info',
    description: 'Get system information including configuration and connectivity status.',
    inputSchema: {
      type: 'object',
      properties: {}
    }
  }
];

export const handleSystemTools = async (name: string, args: any, client: FlowApiClient) => {
  try {
    switch (name) {
      case 'flowapi_health_check': {
        const health = await client.healthCheck();
        return {
          content: [{
            type: 'text',
            text: `FlowAPI Health Check:\n${JSON.stringify(health, null, 2)}`
          }]
        };
      }
      
      case 'flowapi_system_info': {
        const health = await client.healthCheck();
        
        // Get system information
        const systemInfo = {
          flowapi_status: health.status || 'unknown',
          base_url: client['api']?.defaults?.baseURL || 'unknown',
          authentication: 'X-SYS-KEY (system level)',
          server_info: {
            name: 'flowapi-mcp-server',
            version: '1.0.0',
            description: 'MCP server for FlowAPI system operations'
          },
          available_operations: [
            'User Management (search, create, get, delete)',
            'Wallet Operations (get user wallets)', 
            'External Worker Management (CRUD operations)',
            'Invite System (get invited wallets)',
            'System Health Monitoring'
          ]
        };
        
        return {
          content: [{
            type: 'text',
            text: `FlowAPI MCP Server System Information:\n${JSON.stringify(systemInfo, null, 2)}`
          }]
        };
      }
      
      default:
        throw new Error(`Unknown system tool: ${name}`);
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