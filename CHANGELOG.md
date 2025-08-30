# Changelog

## [1.1.0] - Bug Fixes for Art Operations

### Fixed
- **create_art tool**: Added required `type` parameter (was causing 422 errors)
- **create_art_collection tool**: Added required `type` parameter (was causing 422 errors)  
- **User association**: Added support for `user_id`, `camunda_user_id`, `webapp_user_id` parameters
- **Extended art parameters**: Added support for `tags`, `description_prompt`, `parent_id`, `reference_id`

### Changed
- Updated Zod validation schemas to match FlowAPI specification
- Updated TypeScript interfaces for Art and ArtCollection  
- Enhanced documentation with usage examples

### Technical Details
- Fixed 422 "Unprocessable Entity" errors when creating arts/collections
- All create operations now include proper required parameters
- Maintained backward compatibility for optional parameters

## [1.0.0] - Initial Release
- Basic FlowAPI MCP server with system authentication
- User management, wallet operations, external workers
- Art and collection operations (with bugs fixed in 1.1.0)