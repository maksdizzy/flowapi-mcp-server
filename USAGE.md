# FlowAPI MCP Server Usage Guide

## Quick Start

### 1. Installation and Setup

```bash
# Clone or create the project
cd flowapi-mcp-server

# Install dependencies
npm install

# Copy environment configuration
cp .env.example .env

# Edit configuration
vim .env
```

### 2. Environment Configuration

Edit `.env` file with your FlowAPI credentials:

```bash
# FlowAPI Configuration
FLOW_API_URL=https://your-flowapi-instance.com/api  # Your FlowAPI base URL
FLOW_API_SYS_KEY=your-system-key-here               # Your system key

# Environment
NODE_ENV=development
LOG_LEVEL=info
```

**Available FlowAPI environments:**
- **Development**: `http://localhost:8000/api` (for local development)
- **Stage**: Your staging FlowAPI instance
- **Production**: Your production FlowAPI instance

### 3. Build and Run

```bash
# Build the project
npm run build

# Run in development
npm run dev

# Run in production
npm start
```

## Claude Code Integration

### MCP Server Configuration

Add to your Claude Code configuration file (usually `~/.claude/mcp.json`):

```json
{
  "mcpServers": {
    "flowapi": {
      "command": "node",
      "args": ["/path/to/flowapi-mcp-server/dist/index.js"],
      "env": {
        "FLOW_API_URL": "http://localhost:8000/api",
        "FLOW_API_SYS_KEY": "your-system-key-here",
        "NODE_ENV": "development"
      }
    }
  }
}
```

### Alternative Configuration (for different environments)

```json
{
  "mcpServers": {
    "flowapi-dev": {
      "command": "node",
      "args": ["/path/to/flowapi-mcp-server/dist/index.js"],
      "env": {
        "FLOW_API_URL": "http://localhost:8000/api",
        "FLOW_API_SYS_KEY": "dev-key-here"
      }
    },
    "flowapi-stage": {
      "command": "node", 
      "args": ["/path/to/flowapi-mcp-server/dist/index.js"],
      "env": {
        "FLOW_API_URL": "https://your-stage-api.com/api",
        "FLOW_API_SYS_KEY": "stage-key-here"
      }
    }
  }
}
```

## Available Tools

### System Operations

**`flowapi_health_check`** - Check system health
- No parameters required
- Returns FlowAPI connectivity status

**`flowapi_system_info`** - Get system information  
- No parameters required
- Returns server configuration and available operations

### User Management

**`search_users`** - Search users with filters
- `is_block` (boolean, optional): Filter blocked users
- `is_premium` (boolean, optional): Filter premium users
- `is_admin` (boolean, optional): Filter admin users
- `page` (number, optional): Page number (default: 1)
- `page_size` (number, optional): Users per page (default: 10, max: 100)

**`create_user`** - Create new user
- `webapp_user_id` (string, optional): Web app UUID
- `telegram_user_id` (string, optional): Telegram user ID
- `discord_user_id` (string, optional): Discord user ID
- `camunda_user_id` (string, optional): Workflow user ID
- `blofin_user_id` (number, optional): Blofin integration ID
- `is_premium` (boolean, optional): Premium status
- `is_admin` (boolean, optional): Admin privileges

**`get_user`** - Get user by identifier (at least one required)
- `user_id` (string, optional): Internal user UUID
- `webapp_user_id` (string, optional): Web app UUID
- `telegram_user_id` (string, optional): Telegram user ID
- `discord_user_id` (string, optional): Discord user ID
- `camunda_user_id` (string, optional): Workflow user ID
- `blofin_user_id` (number, optional): Blofin integration ID

**`delete_user`** - Delete user by ID
- `user_id` (string, required): User ID to delete

### Wallet Operations

**`get_user_wallets`** - Get user wallets (at least one identifier required)
- `user_id` (string, optional): Internal user UUID
- `webapp_user_id` (string, optional): Web app UUID  
- `telegram_user_id` (string, optional): Telegram user ID
- `discord_user_id` (string, optional): Discord user ID
- `camunda_user_id` (string, optional): Workflow user ID

### External Worker Management

**`list_external_workers`** - List external workers
- `limit` (number, optional): Max results (default: 10, max: 100)
- `offset` (number, optional): Skip results (default: 0)

**`create_external_worker`** - Create external worker
- `name` (string, required): Worker name
- `endpoint` (string, required): Worker URL endpoint
- `is_active` (boolean, optional): Active status (default: true)
- `config` (object, optional): Worker configuration

**`get_external_worker`** - Get worker details
- `worker_id` (string, required): Worker ID

**`update_external_worker`** - Update worker
- `worker_id` (string, required): Worker ID
- `name` (string, optional): New worker name
- `endpoint` (string, optional): New endpoint URL
- `is_active` (boolean, optional): Active status
- `config` (object, optional): New configuration

**`delete_external_worker`** - Delete worker
- `worker_id` (string, required): Worker ID

### Invite System

**`get_invited_wallets`** - Get invited wallets for chain
- `chain_id` (number, required): Blockchain chain ID
- `only_updated` (boolean, optional): Only recent updates (default: true)

**`get_invited_wallets_by_token`** - Get invited wallets by token
- `chain_id` (number, required): Blockchain chain ID  
- `token_id` (number, required): Token ID

## Usage Examples

### Example 1: Check System Health

```bash
# In Claude Code, you can use:
flowapi_health_check
```

Expected response:
```json
{
  "status": "ok"
}
```

### Example 2: Search for Admin Users

```bash
search_users --is_admin true --page_size 5
```

### Example 3: Create a New User

```bash
create_user --telegram_user_id "123456789" --is_premium true
```

### Example 4: Get User Wallets

```bash
get_user_wallets --telegram_user_id "123456789"
```

### Example 5: List External Workers

```bash
list_external_workers --limit 20
```

### Example 6: Get Invited Wallets

```bash
get_invited_wallets --chain_id 1 --only_updated false
```

## Troubleshooting

### Common Issues

**1. Connection Refused**
```
Error: connect ECONNREFUSED
```
- Check if FlowAPI server is running
- Verify FLOW_API_URL in configuration
- Check network connectivity

**2. Unauthorized (401)**
```
Error: Request failed with status code 401
```
- Verify FLOW_API_SYS_KEY is correct
- Check if system key has expired
- Confirm you're using system-level endpoints

**3. Invalid Configuration**
```
Configuration validation failed
```
- Check .env file exists and is readable
- Verify all required environment variables
- Check environment variable formats (URLs, etc.)

### Debug Mode

Enable debug logging:

```bash
export LOG_LEVEL=debug
npm run dev
```

This will show detailed request/response information.

### Testing Connection

Use the health check tool to verify connectivity:

```bash
# After server is running in Claude Code
flowapi_health_check
```

## Security Considerations

- **System Key**: Keep `FLOW_API_SYS_KEY` secure and never commit to version control
- **Network**: Use HTTPS in production environments
- **Access**: System keys provide elevated privileges - use responsibly
- **Logging**: Avoid logging sensitive information in production