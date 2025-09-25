import { SetMetadata } from '@nestjs/common';

export const ROLES_KEY = 'roles';

// Define all possible roles
export type Role = 
  | 'user' 
  | 'merchant_cashier' 
  | 'merchant_manager' 
  | 'admin';

export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);

