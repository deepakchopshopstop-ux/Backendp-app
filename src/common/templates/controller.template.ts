/**
 * TEMPLATE: Copy this file as a reference when creating new controllers
 * This template shows the standard structure for adding new APIs with Swagger documentation
 */

import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOkResponse, ApiParam, ApiQuery, ApiBody } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { Roles } from '../../auth/decorators/roles.decorator';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import { Public } from '../../auth/decorators/public.decorator';
import { ApiDocAuth, ApiDocRole, ApiDocPublic } from '../../common/decorators/api-docs.decorator';
import type { User } from '../../auth/interfaces/user.interface';
import { ROLES } from '../../common/constants';
// import { YourDto } from './dto/your.dto';

@ApiTags('your-module')
@Controller('your-module')
@UseGuards(JwtAuthGuard, RolesGuard)
export class YourController {
  // Example: Public endpoint (no authentication required)
  @Get('public')
  @Public()
  @ApiDocPublic('Get public data', 'Retrieve public information', ['your-module'])
  @ApiOkResponse({ description: 'Success response' })
  getPublicData() {
    return {
      message: 'Success',
      data: {},
    };
  }

  // Example: Authenticated endpoint (requires JWT)
  @Get('protected')
  @ApiDocAuth(['your-module'])
  @ApiOkResponse({ description: 'Success response' })
  getProtectedData(@CurrentUser() user: User) {
    return {
      message: 'Success',
      data: {},
      user: user.email,
    };
  }

  // Example: Role-based endpoint
  @Get('admin-only')
  @Roles(ROLES.ADMIN)
  @ApiDocRole([ROLES.ADMIN], 'Get admin data', 'Retrieve admin-only information', ['your-module'])
  @ApiOkResponse({ description: 'Admin data retrieved successfully' })
  getAdminData(@CurrentUser() user: User) {
    return {
      message: 'Success',
      data: {},
      user: user.email,
    };
  }

  // Example: POST endpoint with body
  @Post()
  @Roles(ROLES.ADMIN, ROLES.MANAGER)
  @ApiDocRole([ROLES.ADMIN, ROLES.MANAGER], 'Create resource', 'Create a new resource', ['your-module'])
  @ApiBody({ /* Your DTO here */ })
  @ApiOkResponse({ description: 'Resource created successfully' })
  create(@Body() createDto: any, @CurrentUser() user: User) {
    return {
      message: 'Resource created',
      data: {},
    };
  }

  // Example: GET with parameter
  @Get(':id')
  @ApiDocAuth(['your-module'])
  @ApiParam({ name: 'id', description: 'Resource ID', example: '123' })
  @ApiOkResponse({ description: 'Resource retrieved successfully' })
  getById(@Param('id') id: string, @CurrentUser() user: User) {
    return {
      message: 'Success',
      data: { id },
    };
  }

  // Example: GET with query parameters
  @Get()
  @ApiDocAuth(['your-module'])
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  @ApiOkResponse({ description: 'List retrieved successfully' })
  findAll(@Query('page') page: number, @Query('limit') limit: number) {
    return {
      message: 'Success',
      data: [],
      pagination: { page, limit },
    };
  }

  // Example: PUT endpoint
  @Put(':id')
  @Roles(ROLES.ADMIN, ROLES.MANAGER)
  @ApiDocRole([ROLES.ADMIN, ROLES.MANAGER], 'Update resource', 'Update an existing resource', ['your-module'])
  @ApiParam({ name: 'id', description: 'Resource ID', example: '123' })
  @ApiBody({ /* Your DTO here */ })
  @ApiOkResponse({ description: 'Resource updated successfully' })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return {
      message: 'Resource updated',
      data: { id },
    };
  }

  // Example: DELETE endpoint
  @Delete(':id')
  @Roles(ROLES.ADMIN)
  @ApiDocRole([ROLES.ADMIN], 'Delete resource', 'Delete a resource', ['your-module'])
  @ApiParam({ name: 'id', description: 'Resource ID', example: '123' })
  @ApiOkResponse({ description: 'Resource deleted successfully' })
  delete(@Param('id') id: string) {
    return {
      message: 'Resource deleted',
      data: { id },
    };
  }
}
