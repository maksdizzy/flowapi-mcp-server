#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';

import { appConfig } from './config/index.js';
import { FlowApiClient } from './client/flowapi.js';
import { createAllTools, handleToolCall, toolCategories } from './tools/index.js';

class FlowApiMcpServer {
  private server: Server;
  private client: FlowApiClient;

  constructor() {
    this.server = new Server(
      {
        name: appConfig.MCP_SERVER_NAME,
        version: appConfig.MCP_SERVER_VERSION,
      },
      {
        capabilities: {
          tools: {},
        },
      }
    );

    this.client = new FlowApiClient(appConfig.FLOW_API_URL, appConfig.FLOW_API_SYS_KEY);
    
    this.setupHandlers();
  }

  private setupHandlers() {
    // List available tools
    this.server.setRequestHandler(ListToolsRequestSchema, async () => {
      const tools = createAllTools(this.client);
      
      return {
        tools: tools.map(tool => ({
          name: tool.name,
          description: tool.description,
          inputSchema: tool.inputSchema
        }))
      };
    });

    // Handle tool calls
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;
      
      try {
        console.error(`Executing tool: ${name} with args:`, JSON.stringify(args, null, 2));
        
        const result = await handleToolCall(name, args, this.client);
        
        console.error(`Tool ${name} completed successfully`);
        return result;
        
      } catch (error: any) {
        console.error(`Tool ${name} failed:`, error);
        
        return {
          content: [{
            type: 'text',
            text: `Error executing ${name}: ${error.message}${error.detail ? '\n' + JSON.stringify(error.detail, null, 2) : ''}`
          }],
          isError: true
        };
      }
    });
  }

  async run() {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    
    console.error(`FlowAPI MCP Server running with configuration:`);
    console.error(`- Server: ${appConfig.MCP_SERVER_NAME} v${appConfig.MCP_SERVER_VERSION}`);
    console.error(`- FlowAPI: ${appConfig.FLOW_API_URL}`);
    console.error(`- Environment: ${appConfig.NODE_ENV}`);
    console.error(`- Available tool categories: ${Object.keys(toolCategories).join(', ')}`);
    console.error('Server ready and waiting for connections...');
  }
}

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.error('\nReceived SIGINT, shutting down gracefully...');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.error('\nReceived SIGTERM, shutting down gracefully...');
  process.exit(0);
});

// Start the server
const server = new FlowApiMcpServer();
server.run().catch((error) => {
  console.error('Failed to start FlowAPI MCP Server:', error);
  process.exit(1);
});