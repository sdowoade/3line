const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export interface UserRole {
  id: string;
  name: string;
  type: 'DEFAULT' | 'CUSTOM' | 'SYSTEM-CUSTOM';
  dateCreated: string;
  status: 'Active' | 'Inactive';
  roleUsers: {
    count: number;
    avatars: string[];
  };
}

export interface ActiveRole {
  id: string;
  name: string;
  description: string;
  lastActive: string;
  isSelected: boolean;
  isPrimary: boolean;
  variant: 'primary' | 'secondary';
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  total?: number;
  error?: string;
}

export interface UserRolesQueryParams {
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  status?: string;
  type?: string;
}

class UserRolesApi {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'An error occurred');
      }

      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  async getUserRoles(params: UserRolesQueryParams = {}): Promise<ApiResponse<UserRole[]>> {
    const queryString = new URLSearchParams(
      Object.entries(params).filter(([_, value]) => value !== undefined)
    ).toString();
    
    return this.request<UserRole[]>(`/user-roles${queryString ? `?${queryString}` : ''}`);
  }

  async getUserRole(id: string): Promise<ApiResponse<UserRole>> {
    return this.request<UserRole>(`/user-roles/${id}`);
  }

  async createUserRole(role: Partial<UserRole>): Promise<ApiResponse<UserRole>> {
    return this.request<UserRole>('/user-roles', {
      method: 'POST',
      body: JSON.stringify(role),
    });
  }

  async updateUserRole(id: string, updates: Partial<UserRole>): Promise<ApiResponse<UserRole>> {
    return this.request<UserRole>(`/user-roles/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async deleteUserRole(id: string): Promise<ApiResponse<UserRole>> {
    return this.request<UserRole>(`/user-roles/${id}`, {
      method: 'DELETE',
    });
  }

  async getActiveRoles(): Promise<ApiResponse<ActiveRole[]>> {
    return this.request<ActiveRole[]>('/active-roles');
  }

  async updateActiveRoles(roles: ActiveRole[]): Promise<ApiResponse<ActiveRole[]>> {
    return this.request<ActiveRole[]>('/active-roles', {
      method: 'PUT',
      body: JSON.stringify({ roles }),
    });
  }

  async healthCheck(): Promise<ApiResponse<{ message: string; timestamp: string }>> {
    return this.request<{ message: string; timestamp: string }>('/health');
  }
}

export const userRolesApi = new UserRolesApi();
