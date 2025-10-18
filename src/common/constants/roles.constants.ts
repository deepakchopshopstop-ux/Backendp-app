export const ROLES = {
  // User roles
  USER: 'user',
  CUSTOMER: 'customer',
  
  // Staff roles
  BARBER: 'barber',
  STYLIST: 'stylist',
  RECEPTIONIST: 'receptionist',
  MANAGER: 'manager',
  
  // Admin roles
  ADMIN: 'admin',
  SUPER_ADMIN: 'super_admin',
  
  // Owner roles
  OWNER: 'owner',
} as const;

export type Role = typeof ROLES[keyof typeof ROLES];

// Role hierarchy for permission checking
export const ROLE_HIERARCHY: Record<Role, number> = {
  [ROLES.USER]: 1,
  [ROLES.CUSTOMER]: 1,
  [ROLES.BARBER]: 2,
  [ROLES.STYLIST]: 2,
  [ROLES.RECEPTIONIST]: 3,
  [ROLES.MANAGER]: 4,
  [ROLES.ADMIN]: 5,
  [ROLES.SUPER_ADMIN]: 6,
  [ROLES.OWNER]: 7,
};

// Role groups for easier management
export const ROLE_GROUPS = {
  CUSTOMERS: [ROLES.USER, ROLES.CUSTOMER],
  STAFF: [ROLES.BARBER, ROLES.STYLIST, ROLES.RECEPTIONIST],
  MANAGEMENT: [ROLES.MANAGER, ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.OWNER],
  ADMINISTRATORS: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.OWNER],
  OWNERS: [ROLES.OWNER],
} as const;

// Default role for new users
export const DEFAULT_ROLE = ROLES.CUSTOMER;

// Helper functions
export const hasRole = (userRoles: string[], requiredRole: Role): boolean => {
  return userRoles.includes(requiredRole);
};

export const hasAnyRole = (userRoles: string[], requiredRoles: Role[]): boolean => {
  return requiredRoles.some(role => userRoles.includes(role));
};

export const hasHigherRole = (userRoles: string[], requiredRole: Role): boolean => {
  const userHighestRole = Math.max(
    ...userRoles.map(role => ROLE_HIERARCHY[role as Role] || 0)
  );
  return userHighestRole >= ROLE_HIERARCHY[requiredRole];
};

export const canAccessRole = (userRoles: string[], targetRole: Role): boolean => {
  const userHighestRole = Math.max(
    ...userRoles.map(role => ROLE_HIERARCHY[role as Role] || 0)
  );
  return userHighestRole >= ROLE_HIERARCHY[targetRole];
};
