// FlowAPI Types based on OpenAPI schema analysis

export interface User {
  id: string;
  webapp_user_id?: string;
  telegram_user_id?: string;
  discord_user_id?: string;
  camunda_user_id?: string;
  blofin_user_id?: number;
  is_block?: boolean;
  is_premium?: boolean;
  is_admin?: boolean;
  created_at: string;
  updated_at: string;
}

export interface UserSearchParams {
  is_block?: boolean;
  is_premium?: boolean;
  is_admin?: boolean;
  page?: number;
  page_size?: number;
}

export interface PaginatedUsersResponse {
  users: User[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
}

export interface Wallet {
  id: string;
  user_id: string;
  address: string;
  network_type: string;
  is_active: boolean;
  created_at: string;
}

export interface ExternalWorker {
  id: string;
  name: string;
  endpoint: string;
  is_active: boolean;
  config: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface Strategy {
  id: string;
  name: string;
  description?: string;
  config: Record<string, any>;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Flow {
  id: string;
  name: string;
  description?: string;
  process_definition_key: string;
  is_active: boolean;
  config: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface ArtCollection {
  id: string;
  name: string;
  symbol?: string;
  type: string;
  base_uri?: string;
  user_id?: string;
  address?: string;
  parent_id?: string;
  arts?: any[];
  is_active?: boolean;
  created_at: string;
  updated_at?: string;
}

export interface Art {
  id: string;
  type: string;
  name?: string;
  description?: string;
  symbol?: string;
  img_picture?: string;
  tags?: string[];
  description_prompt?: string;
  parent_id?: string;
  reference_id?: string;
  user_id?: string;
  camunda_user_id?: string;
  webapp_user_id?: string;
  collection_id?: string;
  metadata: Record<string, any>;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Invite {
  id: string;
  chain_id: number;
  token_id: number;
  wallet_address: string;
  is_invited: boolean;
  created_at: string;
  updated_at: string;
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Error types
export interface ApiError {
  status: number;
  message: string;
  detail?: any;
}