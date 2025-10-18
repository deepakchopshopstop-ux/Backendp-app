export interface User {
  uid: string;
  email: string;
  name?: string;
  picture?: string;
  roles: string[];
  emailVerified?: boolean;
}

export interface JwtPayload {
  sub: string;
  email: string;
  roles: string[];
  iat?: number;
  exp?: number;
}
