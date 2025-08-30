import axios, { AxiosInstance, AxiosError } from 'axios';
import { appConfig } from '../config/index.js';
import { 
  User, 
  UserSearchParams, 
  PaginatedUsersResponse, 
  Wallet, 
  ExternalWorker, 
  Strategy, 
  Flow, 
  ArtCollection, 
  Art, 
  Invite, 
  ApiError 
} from '../types/flowapi.js';

export class FlowApiClient {
  private api: AxiosInstance;

  constructor(
    baseURL: string = appConfig.FLOW_API_URL,
    sysKey: string = appConfig.FLOW_API_SYS_KEY
  ) {
    this.api = axios.create({
      baseURL,
      headers: {
        'X-SYS-KEY': sysKey,
        'Content-Type': 'application/json',
      },
      timeout: 30000,
    });

    // Response interceptor for error handling
    this.api.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        const apiError: ApiError = {
          status: error.response?.status || 500,
          message: error.message,
          detail: error.response?.data,
        };
        throw apiError;
      }
    );
  }

  // User Management
  async searchUsers(params: UserSearchParams = {}): Promise<PaginatedUsersResponse> {
    const { data } = await this.api.get('/users/search', { params });
    return data;
  }

  async createUser(userData: Partial<User>): Promise<User> {
    const { data } = await this.api.post('/users', userData);
    return data;
  }

  async getUserBy(params: {
    user_id?: string;
    webapp_user_id?: string;
    telegram_user_id?: string;
    discord_user_id?: string;
    camunda_user_id?: string;
    blofin_user_id?: number;
  }): Promise<User> {
    const { data } = await this.api.get('/users', { params });
    return data;
  }

  async updateUser(userData: Partial<User>): Promise<User> {
    const { data } = await this.api.put('/users', userData);
    return data;
  }

  async deleteUser(userId: string): Promise<void> {
    await this.api.delete(`/users/${userId}`);
  }

  // Wallet Operations
  async getUserWallet(params: {
    user_id?: string;
    webapp_user_id?: string;
    telegram_user_id?: string;
    discord_user_id?: string;
    camunda_user_id?: string;
  }): Promise<Wallet[]> {
    const { data } = await this.api.get('/wallets', { params });
    return data;
  }

  // External Workers
  async getExternalWorkers(limit = 10, offset = 0): Promise<ExternalWorker[]> {
    const { data } = await this.api.get('/external_workers', {
      params: { limit, offset }
    });
    return data;
  }

  async createExternalWorker(workerData: Partial<ExternalWorker>): Promise<ExternalWorker> {
    const { data } = await this.api.post('/external_workers', workerData);
    return data;
  }

  async getExternalWorker(workerId: string): Promise<ExternalWorker> {
    const { data } = await this.api.get(`/external_workers/${workerId}`);
    return data;
  }

  async updateExternalWorker(workerId: string, workerData: Partial<ExternalWorker>): Promise<ExternalWorker> {
    const { data } = await this.api.put(`/external_workers/${workerId}`, workerData);
    return data;
  }

  async deleteExternalWorker(workerId: string): Promise<void> {
    await this.api.delete(`/external_workers/${workerId}`);
  }

  // Strategies
  async getStrategies(limit = 10, offset = 0): Promise<Strategy[]> {
    const { data } = await this.api.get('/strategy', {
      params: { limit, offset }
    });
    return data;
  }

  async createStrategy(strategyData: Partial<Strategy>): Promise<Strategy> {
    const { data } = await this.api.post('/strategy', strategyData);
    return data;
  }

  async getStrategy(strategyId: string): Promise<Strategy> {
    const { data } = await this.api.get(`/strategy/${strategyId}`);
    return data;
  }

  async updateStrategy(strategyId: string, strategyData: Partial<Strategy>): Promise<Strategy> {
    const { data } = await this.api.put(`/strategy/${strategyId}`, strategyData);
    return data;
  }

  async deleteStrategy(strategyId: string): Promise<void> {
    await this.api.delete(`/strategy/${strategyId}`);
  }

  // Flows
  async getFlows(limit = 10, offset = 0): Promise<Flow[]> {
    const { data } = await this.api.get('/flows', {
      params: { limit, offset }
    });
    return data;
  }

  async createFlow(flowData: Partial<Flow>): Promise<Flow> {
    const { data } = await this.api.post('/flow', flowData);
    return data;
  }

  async getFlow(flowId: string): Promise<Flow> {
    const { data } = await this.api.get(`/flow/${flowId}`);
    return data;
  }

  async updateFlow(flowId: string, flowData: Partial<Flow>): Promise<Flow> {
    const { data } = await this.api.put(`/flow/${flowId}`, flowData);
    return data;
  }

  async deleteFlow(flowId: string): Promise<void> {
    await this.api.delete(`/flow/${flowId}`);
  }

  // Art Collections
  async getCollections(parentId?: string, limit = 10, offset = 0): Promise<ArtCollection[]> {
    const params: any = { limit, offset };
    if (parentId) params.parent_id = parentId;
    
    const { data } = await this.api.get('/art_collection', { params });
    return data;
  }

  async createCollection(collectionData: Partial<ArtCollection>): Promise<ArtCollection> {
    const { data } = await this.api.post('/art_collection', collectionData);
    return data;
  }

  async getCollection(collectionId: string): Promise<ArtCollection> {
    const { data } = await this.api.get(`/art_collection/${collectionId}`);
    return data;
  }

  async updateCollection(collectionId: string, collectionData: Partial<ArtCollection>): Promise<ArtCollection> {
    const { data } = await this.api.put(`/art_collection/${collectionId}`, collectionData);
    return data;
  }

  async deleteCollection(collectionId: string): Promise<void> {
    await this.api.delete(`/art_collection/${collectionId}`);
  }

  // Invites
  async getInvitedWallets(chainId: number, onlyUpdated = true): Promise<string[]> {
    const { data } = await this.api.get(`/invites/chain/${chainId}`, {
      params: { only_updated: onlyUpdated }
    });
    return data;
  }

  async getInvitedWalletsByToken(chainId: number, tokenId: number): Promise<string[]> {
    const { data } = await this.api.get(`/invites/chain/${chainId}/token/${tokenId}`);
    return data;
  }

  // Art Operations
  async getArts(limit = 10, offset = 0, parameters = '{}'): Promise<Art[]> {
    const { data } = await this.api.get('/arts', {
      params: { limit, offset, parameters }
    });
    return data;
  }

  async createArt(artData: Partial<Art>): Promise<Art> {
    const { data } = await this.api.post('/art', artData);
    return data;
  }

  async getArt(artId: string): Promise<Art> {
    const { data } = await this.api.get(`/art/${artId}`);
    return data;
  }

  async updateArt(artId: string, artData: Partial<Art>): Promise<Art> {
    const { data } = await this.api.put(`/art/${artId}`, artData);
    return data;
  }

  async getRecommendedArts(count = 10): Promise<Art[]> {
    const { data } = await this.api.get('/arts/recommended', {
      params: { count }
    });
    return data;
  }

  async getNextArts(count = 1): Promise<Art[]> {
    const { data } = await this.api.get('/arts/next', {
      params: { count }
    });
    return data;
  }

  async getArtsHistory(count = 10): Promise<Art[]> {
    const { data } = await this.api.get('/arts/history', {
      params: { count }
    });
    return data;
  }

  // Health Check
  async healthCheck(): Promise<{ status: string }> {
    const { data } = await this.api.get('/health_check');
    return data || { status: 'ok' };
  }
}