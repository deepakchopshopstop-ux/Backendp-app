# Swagger API Documentation Guide

This guide shows you how to easily add new APIs with Swagger documentation in the saloon app backend.

## 📚 Accessing Swagger Documentation

Once the server is running, access Swagger UI at:
```
http://localhost:3000/api/docs
```

## 🚀 Quick Start: Adding a New API

### Step 1: Create DTOs (Data Transfer Objects)

Create a new DTO file in your module's `dto` folder:

```typescript
// src/your-module/dto/your-response.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { BaseResponseDto } from '../../common/dto/base-response.dto';

export class YourDataDto {
  @ApiProperty({ description: 'Example field', example: 'example value' })
  field: string;

  @ApiProperty({ description: 'Another field', example: 123 })
  number: number;
}

export class YourResponseDto extends BaseResponseDto<YourDataDto> {
  @ApiProperty({ type: YourDataDto })
  data: YourDataDto;
}
```

### Step 2: Add Controller with Swagger Decorators

```typescript
// src/your-module/your.controller.ts
import { Controller, Get, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOkResponse } from '@nestjs/swagger';
import { ApiDoc, ApiDocAuth, ApiDocRole, ApiDocPublic } from '../common/decorators/api-docs.decorator';
import { YourResponseDto } from './dto/your-response.dto';
import { ROLES } from '../common/constants';

@ApiTags('your-module')
@Controller('your-module')
export class YourController {
  // Public endpoint (no authentication)
  @Get('public')
  @ApiDocPublic('Get public data', 'Description of what this endpoint does', ['your-module'])
  @ApiOkResponse({ type: YourResponseDto })
  getPublicData() {
    return { message: 'Success', data: {} };
  }

  // Authenticated endpoint (requires JWT)
  @Get('protected')
  @ApiDocAuth(['your-module'])
  @ApiOkResponse({ type: YourResponseDto })
  getProtectedData() {
    return { message: 'Success', data: {} };
  }

  // Role-based endpoint
  @Get('admin-only')
  @Roles(ROLES.ADMIN)
  @ApiDocRole([ROLES.ADMIN], 'Admin endpoint', 'Description', ['your-module'])
  @ApiOkResponse({ type: YourResponseDto })
  getAdminData() {
    return { message: 'Success', data: {} };
  }
}
```

## 🎨 Available Decorators

### 1. `@ApiDoc()` - Basic Documentation
```typescript
@ApiDoc('Summary', 'Description', [{ status: 200, description: 'Success' }], ['tags'])
```

### 2. `@ApiDocAuth()` - Authenticated Endpoint
```typescript
@ApiDocAuth(['users', 'products'])
```

### 3. `@ApiDocRole()` - Role-Based Endpoint
```typescript
@ApiDocRole([ROLES.ADMIN], 'Summary', 'Description', ['tags'])
```

### 4. `@ApiDocPublic()` - Public Endpoint
```typescript
@ApiDocPublic('Summary', 'Description', ['tags'])
```

## 📝 Complete Example

Here's a complete example for a new module:

```typescript
// src/products/products.controller.ts
import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOkResponse, ApiParam } from '@nestjs/swagger';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { ApiDocAuth, ApiDocRole } from '../common/decorators/api-docs.decorator';
import { CreateProductDto, ProductResponseDto } from './dto/product.dto';
import { ROLES } from '../common/constants';

@ApiTags('products')
@Controller('products')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ProductsController {
  @Post()
  @Roles(ROLES.ADMIN, ROLES.MANAGER)
  @ApiDocRole(
    [ROLES.ADMIN, ROLES.MANAGER],
    'Create product',
    'Create a new product in the system',
    ['products'],
  )
  @ApiOkResponse({ type: ProductResponseDto })
  createProduct(@Body() createProductDto: CreateProductDto) {
    // Implementation
  }

  @Get(':id')
  @ApiDocAuth(['products'])
  @ApiParam({ name: 'id', description: 'Product ID', example: '123' })
  @ApiOkResponse({ type: ProductResponseDto })
  getProduct(@Param('id') id: string) {
    // Implementation
  }
}
```

## 🔧 DTO Best Practices

### Request DTOs (for POST/PUT/PATCH)
```typescript
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEmail, IsOptional, MinLength } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ description: 'User email', example: 'user@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ description: 'User password', example: 'SecurePass123!', minLength: 8 })
  @IsString()
  @MinLength(8)
  password: string;

  @ApiProperty({ description: 'User full name', example: 'John Doe', required: false })
  @IsString()
  @IsOptional()
  name?: string;
}
```

### Response DTOs
```typescript
import { ApiProperty } from '@nestjs/swagger';
import { BaseResponseDto } from '../../common/dto/base-response.dto';

export class UserResponseDto extends BaseResponseDto {
  @ApiProperty({ type: UserDto })
  data: UserDto;
}
```

## 📋 Common Patterns

### Pagination
```typescript
export class PaginationDto {
  @ApiProperty({ description: 'Page number', example: 1, default: 1 })
  page: number;

  @ApiProperty({ description: 'Items per page', example: 10, default: 10 })
  limit: number;
}
```

### Query Parameters
```typescript
export class QueryDto {
  @ApiProperty({ description: 'Search term', required: false })
  search?: string;

  @ApiProperty({ description: 'Filter by status', enum: ['active', 'inactive'], required: false })
  status?: string;
}
```

## 🎯 Tips

1. **Always use DTOs**: Don't use inline types in controllers
2. **Add examples**: Help API consumers understand expected values
3. **Use appropriate tags**: Group related endpoints
4. **Document responses**: Show all possible response types
5. **Use constants**: Import roles from constants file
6. **Add descriptions**: Make your API self-documenting

## 🔍 Swagger Features

- **Try it out**: Test endpoints directly from Swagger UI
- **Authentication**: JWT tokens persist across requests
- **Filtering**: Filter endpoints by tags
- **Sorting**: Sort operations alphabetically
- **Examples**: See example requests and responses

## 📚 Additional Resources

- [NestJS Swagger Documentation](https://docs.nestjs.com/openapi/introduction)
- [OpenAPI Specification](https://swagger.io/specification/)
