# Swagger Quick Reference Guide

## 🚀 Quick Setup Checklist

1. ✅ Swagger is already configured and ready to use
2. ✅ Access Swagger UI at: `http://localhost:3000/api/docs`
3. ✅ JWT authentication is set up in Swagger
4. ✅ All decorators are ready to use

## 📝 Adding a New API - 3 Steps

### Step 1: Create DTOs (in your module's `dto` folder)

```typescript
// src/your-module/dto/your.dto.ts
import { ApiProperty } from '@nestjs/swagger';

export class YourResponseDto {
  @ApiProperty({ description: 'Example', example: 'value' })
  field: string;
}
```

### Step 2: Add Controller Method

```typescript
@Get('endpoint')
@ApiDocAuth(['your-tag'])  // or @ApiDocPublic() or @ApiDocRole()
@ApiOkResponse({ type: YourResponseDto })
yourMethod() {
  return { data: {} };
}
```

### Step 3: Add Tag to Controller

```typescript
@ApiTags('your-tag')
@Controller('your-module')
```

## 🎨 Decorator Cheat Sheet

### Public Endpoint (No Auth)
```typescript
@Get('public')
@Public()
@ApiDocPublic('Summary', 'Description', ['tag'])
@ApiOkResponse({ type: ResponseDto })
```

### Authenticated Endpoint
```typescript
@Get('protected')
@ApiDocAuth(['tag'])
@ApiOkResponse({ type: ResponseDto })
```

### Role-Based Endpoint
```typescript
@Get('admin')
@Roles(ROLES.ADMIN)
@ApiDocRole([ROLES.ADMIN], 'Summary', 'Description', ['tag'])
@ApiOkResponse({ type: ResponseDto })
```

## 📋 Common Patterns

### GET with Query Parameters
```typescript
@Get()
@ApiQuery({ name: 'page', required: false, example: 1 })
@ApiQuery({ name: 'limit', required: false, example: 10 })
findAll(@Query('page') page: number, @Query('limit') limit: number) {}
```

### GET with Path Parameter
```typescript
@Get(':id')
@ApiParam({ name: 'id', description: 'Resource ID', example: '123' })
findOne(@Param('id') id: string) {}
```

### POST with Body
```typescript
@Post()
@ApiBody({ type: CreateDto })
create(@Body() createDto: CreateDto) {}
```

## 🎯 Example: Complete Controller

```typescript
import { Controller, Get, Post } from '@nestjs/common';
import { ApiTags, ApiOkResponse, ApiParam, ApiBody } from '@nestjs/swagger';
import { ApiDocAuth, ApiDocPublic } from '../common/decorators/api-docs.decorator';
import { CreateDto, ResponseDto } from './dto/your.dto';

@ApiTags('your-module')
@Controller('your-module')
export class YourController {
  @Get('public')
  @Public()
  @ApiDocPublic('Get public data', 'Description', ['your-module'])
  @ApiOkResponse({ type: ResponseDto })
  getPublic() {
    return { data: {} };
  }

  @Get('protected')
  @ApiDocAuth(['your-module'])
  @ApiOkResponse({ type: ResponseDto })
  getProtected() {
    return { data: {} };
  }

  @Post()
  @ApiDocAuth(['your-module'])
  @ApiBody({ type: CreateDto })
  @ApiOkResponse({ type: ResponseDto })
  create(@Body() dto: CreateDto) {
    return { data: {} };
  }
}
```

## 💡 Tips

1. **Use templates**: See `src/common/templates/` for complete examples
2. **Consistent tags**: Use module name as tag (e.g., 'users', 'products')
3. **Type safety**: Always specify `type` in `@ApiOkResponse`
4. **Examples**: Add examples to help API consumers
5. **Descriptions**: Clear descriptions improve API usability

## 📚 Files to Reference

- **Templates**: `src/common/templates/controller.template.ts`
- **DTO Template**: `src/common/templates/dto.template.ts`
- **Decorators**: `src/common/decorators/api-docs.decorator.ts`
- **Full Guide**: `SWAGGER_GUIDE.md`
