# Setup Guide

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Setup Environment**
   ```bash
   npm run setup
   ```
   This will create a `.env` file from the example. Update it with your Firebase credentials.

3. **Configure Firebase**
   - Go to Firebase Console
   - Create a new project or use existing
   - Go to Project Settings > Service Accounts
   - Generate a new private key
   - Update the `.env` file with your Firebase credentials

4. **Run the Application**
   ```bash
   # Development
   npm run start:dev
   
   # Production
   npm run build
   npm run start:prod
   
   # Staging
   npm run start:staging
   
   # Test Environment
   npm run start:test
   ```

## Environment Configuration

The application supports multiple environments:

- **Development**: `NODE_ENV=development` (default)
- **Staging**: `NODE_ENV=staging`
- **Production**: `NODE_ENV=production`
- **Test**: `NODE_ENV=test`

Each environment has different CORS settings and configurations.

## API Testing

Once running, you can test the API endpoints:

- **Public Endpoint**: `GET http://localhost:3000/api/v1/users/public`
- **Protected Endpoint**: `GET http://localhost:3000/api/v1/users/profile` (requires JWT token)
- **Admin Endpoint**: `GET http://localhost:3000/api/v1/users/admin-only` (requires admin role)

## Authentication Flow

1. **Firebase Authentication**: Users authenticate with Firebase
2. **Token Exchange**: Exchange Firebase token for JWT token
3. **Role Assignment**: Assign roles to users
4. **Route Protection**: Use guards and decorators to protect routes

## Adding New Features

1. Create a new module in `src/`
2. Add controllers, services, and DTOs
3. Import the module in `app.module.ts`
4. Use authentication guards and decorators as needed

## Project Structure

See `ARCHITECTURE.md` for detailed project structure and usage examples.
