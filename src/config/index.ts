import { config } from 'dotenv';
import { z } from 'zod';

// Load environment variables
config();

const configSchema = z.object({
  // FlowAPI Configuration
  FLOW_API_URL: z.string().url().default('http://localhost:8000/api'),
  FLOW_API_SYS_KEY: z.string().min(1, 'FlowAPI system key is required'),
  
  // Environment
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  LOG_LEVEL: z.enum(['error', 'warn', 'info', 'debug']).default('info'),
  
  // MCP Server Configuration
  MCP_SERVER_NAME: z.string().default('flowapi-server'),
  MCP_SERVER_VERSION: z.string().default('1.0.0'),
});

const parseConfig = () => {
  const result = configSchema.safeParse(process.env);
  
  if (!result.success) {
    console.error('Configuration validation failed:');
    console.error(result.error.format());
    process.exit(1);
  }
  
  return result.data;
};

export const appConfig = parseConfig();

// Note: All sensitive configuration should be provided via environment variables
// See .env.example for required environment variables