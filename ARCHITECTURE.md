# Backend Architecture

## Project Structure

```
src/
├── auth/                          # Authentication module
│   ├── decorators/               # Custom decorators
│   │   ├── current-user.decorator.ts
│   │   ├── public.decorator.ts
│   │   └── roles.decorator.ts
│   ├── guards/                   # Authentication guards
│   │   ├── jwt-auth.guard.ts
│   │   └── roles.guard.ts
│   ├── interfaces/               # Type definitions
│   │   └── user.interface.ts
│   ├── strategies/               # Passport strategies
│   │   └── jwt.strategy.ts
│   ├── auth.module.ts
│   └── auth.service.ts
├── common/                       # Shared utilities
│   ├── filters/                  # Exception filters
│   │   └── http-exception.filter.ts
│   └── interceptors/             # Response interceptors
│       └── transform.interceptor.ts
├── config/                       # Configuration
│   ├── config.module.ts
│   ├── environment.config.ts
│   ├── firebase.config.ts
│   ├── firebase.module.ts        # Global Firebase module
│   └── FIREBASE_USAGE.md         # Firebase usage guide
├── users/                        # Users module (example)
│   ├── users.controller.ts
│   └── users.module.ts
├── app.controller.ts
├── app.module.ts
├── app.service.ts
└── main.ts
```

## Features

### 🔐 Authentication & Authorization
- **JWT Authentication**: Secure token-based authentication
- **Firebase Integration**: Firebase Admin SDK for user management
- **Role-based Access Control**: Granular permission system
- **Guards**: JWT and role-based guards for route protection

### 🛡️ Security Features
- **CORS Configuration**: Environment-specific CORS settings
- **Input Validation**: Class-validator for request validation
- **Exception Handling**: Global exception filter
- **Response Transformation**: Consistent API response format

### 🌍 Environment Management
- **Multi-environment Support**: Development, staging, production, test
- **Type-safe Configuration**: Strongly typed environment variables
- **Environment-specific Settings**: Different configs per environment

## Usage Examples

### 1. Public Endpoint (No Authentication Required)
```typescript
@Get('public')
@Public()
getPublicData() {
  return { message: 'This is public data' };
}
```

### 2. Protected Endpoint (Authentication Required)
```typescript
@Get('profile')
getProfile(@CurrentUser() user: User) {
  return { user: user.email };
}
```

### 3. Role-based Endpoint
```typescript
@Get('admin-only')
@Roles('admin')
getAdminData(@CurrentUser() user: User) {
  return { data: 'Admin only data' };
}
```

### 4. Multiple Roles
```typescript
@Get('manager-or-admin')
@Roles('admin', 'manager')
getManagerData(@CurrentUser() user: User) {
  return { data: 'Manager or admin data' };
}
```

## Environment Variables

Create a `.env` file in the root directory:

```env
# Environment
NODE_ENV=development
PORT=3000

# Firebase Configuration
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY_HERE\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project-id.iam.gserviceaccount.com

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=24h

# CORS Configuration
CORS_ORIGIN=http://localhost:3000,http://localhost:3001
```

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment**
   - Copy `.env.example` to `.env`
   - Update Firebase credentials
   - Set JWT secret and other configurations

3. **Run the Application**
   ```bash
   # Development
   npm run start:dev
   
   # Production
   npm run build
   npm run start:prod
   ```

## API Endpoints

- `GET /api/v1/users/public` - Public endpoint (no auth required)
- `GET /api/v1/users/profile` - Get user profile (auth required)
- `GET /api/v1/users/admin-only` - Admin only endpoint
- `GET /api/v1/users/manager-or-admin` - Manager or admin endpoint

## Authentication Flow

1. **Firebase Token Validation**: Validate Firebase ID tokens
2. **JWT Generation**: Generate JWT tokens for authenticated users
3. **Role Assignment**: Assign roles to users (default: 'user')
4. **Route Protection**: Use guards to protect routes
5. **User Context**: Access user information via decorators

## Adding New Modules

1. Create module folder in `src/`
2. Create controller, service, and module files
3. Import the module in `app.module.ts`
4. Use guards and decorators as needed

## Best Practices

- Always use the `@CurrentUser()` decorator to get user information
- Use `@Public()` for endpoints that don't require authentication
- Use `@Roles()` for role-based access control
- Validate input using DTOs with class-validator
- Handle errors consistently using the global exception filter
