# FlowAPI MCP Server Tools Reference

Complete reference for all available MCP tools provided by the FlowAPI server.

## Tool Categories

- **System Operations**: Health checks and server information
- **User Management**: Search, create, update and manage users
- **Wallet Operations**: Retrieve user wallet information
- **External Workers**: Manage external worker processes
- **Invite System**: Manage blockchain invitations

---

## System Operations

### `flowapi_health_check`

Check FlowAPI connectivity and system health.

**Parameters**: None

**Returns**: System health status

**Example**:
```json
{
  "status": "ok"
}
```

**Use Cases**:
- Verify FlowAPI connectivity
- System monitoring and diagnostics
- Pre-operation health validation

---

### `flowapi_system_info`

Get comprehensive system information including configuration and available operations.

**Parameters**: None  

**Returns**: Detailed system information

**Example Response**:
```json
{
  "flowapi_status": "ok",
  "base_url": "http://localhost:8000/api",
  "authentication": "X-SYS-KEY (system level)",
  "server_info": {
    "name": "flowapi-mcp-server",
    "version": "1.0.0",
    "description": "MCP server for FlowAPI system operations"
  },
  "available_operations": [
    "User Management (search, create, get, delete)",
    "Wallet Operations (get user wallets)",
    "External Worker Management (CRUD operations)",
    "Invite System (get invited wallets)",
    "System Health Monitoring"
  ]
}
```

**Use Cases**:
- System configuration verification
- Available operations discovery
- Integration documentation

---

## User Management

### `search_users`

Search for users with optional filters and pagination. **System-level operation.**

**Parameters**:
- `is_block` (boolean, optional): Filter by blocked status
- `is_premium` (boolean, optional): Filter by premium status  
- `is_admin` (boolean, optional): Filter by admin status
- `page` (number, optional): Page number (1-based, default: 1)
- `page_size` (number, optional): Users per page (1-100, default: 10)

**Returns**: Paginated user results

**Example**:
```bash
search_users --is_admin true --page_size 20
```

**Response**:
```json
{
  "total": 15,
  "page": 1,
  "page_size": 20,
  "total_pages": 1,
  "users": [
    {
      "id": "uuid-here",
      "webapp_user_id": "webapp-uuid",
      "telegram_user_id": "123456789",
      "is_admin": true,
      "is_premium": false,
      "created_at": "2024-01-01T00:00:00Z"
    }
  ]
}
```

**Use Cases**:
- Administrative user searches
- User analytics and reporting
- Bulk user operations setup

---

### `create_user`

Create a new user in the system. **System-level operation.**

**Parameters**:
- `webapp_user_id` (string, optional): Web application user UUID
- `telegram_user_id` (string, optional): Telegram user ID
- `discord_user_id` (string, optional): Discord user ID
- `camunda_user_id` (string, optional): Camunda workflow user ID  
- `blofin_user_id` (number, optional): Blofin integration user ID
- `is_premium` (boolean, optional): Premium status
- `is_admin` (boolean, optional): Admin privileges

**Returns**: Created user details

**Example**:
```bash
create_user --telegram_user_id "987654321" --is_premium true
```

**Use Cases**:
- System user provisioning
- Integration account creation
- Bulk user import operations

---

### `get_user`

Get user information by various identifiers. **At least one identifier required.**

**Parameters** (at least one required):
- `user_id` (string, optional): Internal user UUID
- `webapp_user_id` (string, optional): Web application user UUID
- `telegram_user_id` (string, optional): Telegram user ID
- `discord_user_id` (string, optional): Discord user ID
- `camunda_user_id` (string, optional): Camunda workflow user ID
- `blofin_user_id` (number, optional): Blofin integration user ID

**Returns**: User details

**Example**:
```bash
get_user --telegram_user_id "123456789"
```

**Use Cases**:
- User lookup operations
- Cross-platform user identification
- User data retrieval for integrations

---

### `delete_user`

Delete a user by user ID. **System-level administrative operation.**

**Parameters**:
- `user_id` (string, required): User ID to delete

**Returns**: Deletion confirmation

**Example**:
```bash
delete_user --user_id "user-uuid-here"
```

**Use Cases**:
- User account termination
- Data cleanup operations
- GDPR compliance (right to be forgotten)

---

## Wallet Operations

### `get_user_wallets`

Get wallet information for a user by various identifiers. **At least one identifier required.**

**Parameters** (at least one required):
- `user_id` (string, optional): Internal user UUID
- `webapp_user_id` (string, optional): Web application user UUID
- `telegram_user_id` (string, optional): Telegram user ID
- `discord_user_id` (string, optional): Discord user ID
- `camunda_user_id` (string, optional): Camunda workflow user ID

**Returns**: Array of user wallets

**Example**:
```bash
get_user_wallets --telegram_user_id "123456789"
```

**Response**:
```json
[
  {
    "id": "wallet-uuid",
    "user_id": "user-uuid",
    "address": "0x1234567890abcdef...",
    "network_type": "ethereum",
    "is_active": true,
    "created_at": "2024-01-01T00:00:00Z"
  }
]
```

**Use Cases**:
- Wallet management and verification
- Cross-chain wallet lookups
- Financial operations integration

---

## External Workers

### `list_external_workers`

List external workers with pagination. **System-level operation.**

**Parameters**:
- `limit` (number, optional): Max results (1-100, default: 10)
- `offset` (number, optional): Skip results (default: 0)

**Returns**: Array of external workers

**Example**:
```bash
list_external_workers --limit 50
```

**Use Cases**:
- Worker infrastructure management
- Service discovery and monitoring
- Operational dashboards

---

### `create_external_worker`

Create a new external worker. **System-level operation.**

**Parameters**:
- `name` (string, required): Worker name
- `endpoint` (string, required): Worker URL endpoint
- `is_active` (boolean, optional): Active status (default: true)
- `config` (object, optional): Worker configuration (default: {})

**Returns**: Created worker details

**Example**:
```bash
create_external_worker --name "Payment Processor" --endpoint "https://payments.example.com/webhook"
```

**Use Cases**:
- Service integration setup
- Microservice registration
- Webhook endpoint management

---

### `get_external_worker`

Get external worker details by ID. **System-level operation.**

**Parameters**:
- `worker_id` (string, required): External worker ID

**Returns**: Worker details

**Example**:
```bash
get_external_worker --worker_id "worker-uuid-here"
```

**Use Cases**:
- Worker configuration inspection
- Service health monitoring
- Integration debugging

---

### `update_external_worker`

Update external worker configuration. **System-level operation.**

**Parameters**:
- `worker_id` (string, required): External worker ID
- `name` (string, optional): New worker name
- `endpoint` (string, optional): New endpoint URL
- `is_active` (boolean, optional): Active status
- `config` (object, optional): New configuration

**Returns**: Updated worker details

**Example**:
```bash
update_external_worker --worker_id "worker-uuid" --is_active false
```

**Use Cases**:
- Service configuration updates
- Worker endpoint migration
- Service activation/deactivation

---

### `delete_external_worker`

Delete an external worker. **System-level administrative operation.**

**Parameters**:
- `worker_id` (string, required): External worker ID

**Returns**: Deletion confirmation

**Example**:
```bash
delete_external_worker --worker_id "worker-uuid-here"
```

**Use Cases**:
- Service decommissioning
- Infrastructure cleanup
- Integration removal

---

## Invite System

### `get_invited_wallets`

Get invited wallet addresses for a specific blockchain chain.

**Parameters**:
- `chain_id` (number, required): Blockchain chain ID  
- `only_updated` (boolean, optional): Only recent updates (default: true)

**Returns**: Array of wallet addresses

**Example**:
```bash
get_invited_wallets --chain_id 1 --only_updated false
```

**Response**:
```json
[
  "0x1234567890abcdef...",
  "0xabcdef1234567890...",
  "0x9876543210fedcba..."
]
```

**Chain ID Examples**:
- `1`: Ethereum Mainnet
- `56`: BSC Mainnet  
- `137`: Polygon Mainnet
- `8453`: Base Mainnet

**Use Cases**:
- Blockchain access management
- Whitelist management
- Airdrop preparation

---

### `get_invited_wallets_by_token`

Get invited wallet addresses for a specific chain and token. **Requires authentication.**

**Parameters**:
- `chain_id` (number, required): Blockchain chain ID
- `token_id` (number, required): Token ID

**Returns**: Array of wallet addresses

**Example**:
```bash
get_invited_wallets_by_token --chain_id 1 --token_id 12345
```

**Use Cases**:
- NFT allowlist management
- Token-specific access control
- Targeted distribution campaigns

---

## Error Handling

All tools return errors in a consistent format:

```json
{
  "content": [{
    "type": "text", 
    "text": "Error: Detailed error message with context"
  }],
  "isError": true
}
```

**Common Error Types**:
- **Authentication**: Invalid or expired system key
- **Validation**: Invalid parameter values or missing required fields
- **Not Found**: Requested resource doesn't exist
- **Network**: Connection issues with FlowAPI
- **Permission**: Insufficient privileges for operation

**Error Recovery**:
1. Check system connectivity with `flowapi_health_check`
2. Verify parameters match the documented schemas  
3. Ensure system key has appropriate permissions
4. Check FlowAPI service availability

---

## Best Practices

### Security
- Always verify system connectivity before bulk operations
- Use appropriate filters to limit data exposure
- Monitor failed requests for security issues

### Performance  
- Use pagination for large result sets
- Batch related operations when possible
- Cache frequently accessed data

### Reliability
- Implement retry logic for transient failures
- Validate parameters before making requests
- Handle rate limiting appropriately

### Monitoring
- Use health checks for system monitoring
- Log operational metrics and errors
- Set up alerts for critical failures