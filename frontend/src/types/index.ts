export interface User {
  _id: string;
  name: string;
  email: string;
  bio: string;
  createdAt: string;
  updatedAt: string;
  postsCount?: number;
}

export interface Post {
  _id: string;
  content: string;
  author: User;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
  bio?: string;
}

export interface UpdateProfileData {
  name?: string;
  bio?: string;
} 