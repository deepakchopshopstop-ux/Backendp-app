# Constants Documentation

This directory contains all the constants used throughout the application.

## Files

### `roles.constants.ts`
Contains role definitions and role management utilities for the saloon application.

#### Available Roles:
- **USER**: Basic user role
- **CUSTOMER**: Customer role (default for new users)
- **BARBER**: Barber staff role
- **STYLIST**: Stylist staff role
- **RECEPTIONIST**: Reception staff role
- **MANAGER**: Management role
- **ADMIN**: Administrator role
- **SUPER_ADMIN**: Super administrator role
- **OWNER**: Business owner role

#### Role Hierarchy:
Roles are organized in a hierarchy from 1 (lowest) to 7 (highest):
1. USER, CUSTOMER (1)
2. BARBER, STYLIST (2)
3. RECEPTIONIST (3)
4. MANAGER (4)
5. ADMIN (5)
6. SUPER_ADMIN (6)
7. OWNER (7)

#### Role Groups:
- **CUSTOMERS**: USER, CUSTOMER
- **STAFF**: BARBER, STYLIST, RECEPTIONIST
- **MANAGEMENT**: MANAGER, ADMIN, SUPER_ADMIN, OWNER
- **ADMINISTRATORS**: ADMIN, SUPER_ADMIN, OWNER
- **OWNERS**: OWNER

#### Helper Functions:
- `hasRole(userRoles, requiredRole)`: Check if user has specific role
- `hasAnyRole(userRoles, requiredRoles)`: Check if user has any of the required roles
- `hasHigherRole(userRoles, requiredRole)`: Check if user has higher or equal role
- `canAccessRole(userRoles, targetRole)`: Check if user can access role-based resource

### `api.constants.ts`
Contains API-related constants including messages, status codes, and endpoints.

#### API Messages:
- **SUCCESS**: Success messages for various operations
- **ERROR**: Error messages for different scenarios
- **VALIDATION**: Validation error messages

#### HTTP Status Codes:
Standard HTTP status codes used throughout the application.

#### API Endpoints:
Centralized endpoint definitions for consistency.

## Usage Examples

### Using Role Constants:
```typescript
import { ROLES, hasAnyRole, ROLE_GROUPS } from '../common/constants';

// Check if user is staff
const isStaff = hasAnyRole(user.roles, ROLE_GROUPS.STAFF);

// Check specific role
const isAdmin = hasRole(user.roles, ROLES.ADMIN);
```

### Using API Constants:
```typescript
import { API_MESSAGES, HTTP_STATUS } from '../common/constants';

// Return success message
return {
  message: API_MESSAGES.SUCCESS.USER_CREATED,
  data: userData
};

// Return error message
throw new HttpException(
  API_MESSAGES.ERROR.USER_NOT_FOUND,
  HTTP_STATUS.NOT_FOUND
);
```

### Using Role Decorators:
```typescript
import { ROLES } from '../common/constants';

@Get('admin-only')
@Roles(ROLES.ADMIN)
getAdminData() {
  // Only admins can access this endpoint
}

@Get('staff-only')
@Roles(ROLES.BARBER, ROLES.STYLIST, ROLES.RECEPTIONIST)
getStaffData() {
  // Only staff members can access this endpoint
}
```

## Best Practices

1. **Always use constants** instead of hardcoded strings
2. **Use role hierarchy** for permission checking
3. **Group related roles** using role groups
4. **Use helper functions** for complex role logic
5. **Keep constants organized** by functionality
6. **Document new constants** when adding them
