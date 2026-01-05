
/**
 * Simulated API Client
 * In a real production environment, this would be an Axios instance or a fetch wrapper
 * configured with base URL, headers, and interceptors for JWT.
 */
export class ApiClient {
  private static async request<T>(method: string, path: string, data?: any): Promise<T> {
    // Simulate network latency
    await new Promise(resolve => setTimeout(resolve, 300));
    
    console.debug(`[API ${method}] ${path}`, data || '');

    // Note: In MVP, this still points to the mock backend logic
    // but the architecture is now decoupled through this interface.
    // When moving to FastAPI, you only change the internal implementation here.
    return data; 
  }

  static get<T>(path: string): Promise<T> {
    return this.request<T>('GET', path);
  }

  static post<T>(path: string, data: any): Promise<T> {
    return this.request<T>('POST', path, data);
  }

  static put<T>(path: string, data: any): Promise<T> {
    return this.request<T>('PUT', path, data);
  }

  static delete<T>(path: string): Promise<T> {
    return this.request<T>('DELETE', path);
  }
}
