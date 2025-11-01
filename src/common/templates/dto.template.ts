/**
 * TEMPLATE: Copy this file as a reference when creating new DTOs
 * This template shows the standard structure for request and response DTOs
 */

import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEmail, IsOptional, IsNumber, Min, Max, IsEnum, IsBoolean } from 'class-validator';
import { BaseResponseDto } from '../dto/base-response.dto';

// ============================================
// REQUEST DTOs (for POST, PUT, PATCH)
// ============================================

export class CreateResourceDto {
  @ApiProperty({ description: 'Resource name', example: 'Example Resource' })
  @IsString()
  name: string;

  @ApiProperty({ description: 'Resource email', example: 'resource@example.com', required: false })
  @IsEmail()
  @IsOptional()
  email?: string;

  @ApiProperty({ description: 'Resource status', enum: ['active', 'inactive'], example: 'active' })
  @IsEnum(['active', 'inactive'])
  status: string;

  @ApiProperty({ description: 'Resource priority', example: 5, minimum: 1, maximum: 10, required: false })
  @IsNumber()
  @Min(1)
  @Max(10)
  @IsOptional()
  priority?: number;

  @ApiProperty({ description: 'Is resource active', example: true, required: false })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}

export class UpdateResourceDto {
  @ApiProperty({ description: 'Resource name', example: 'Updated Resource', required: false })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiProperty({ description: 'Resource status', enum: ['active', 'inactive'], required: false })
  @IsEnum(['active', 'inactive'])
  @IsOptional()
  status?: string;
}

export class QueryResourceDto {
  @ApiProperty({ description: 'Page number', example: 1, default: 1, required: false })
  @IsNumber()
  @Min(1)
  @IsOptional()
  page?: number;

  @ApiProperty({ description: 'Items per page', example: 10, default: 10, required: false })
  @IsNumber()
  @Min(1)
  @Max(100)
  @IsOptional()
  limit?: number;

  @ApiProperty({ description: 'Search term', example: 'example', required: false })
  @IsString()
  @IsOptional()
  search?: string;

  @ApiProperty({ description: 'Filter by status', enum: ['active', 'inactive'], required: false })
  @IsEnum(['active', 'inactive'])
  @IsOptional()
  status?: string;
}

// ============================================
// RESPONSE DTOs
// ============================================

export class ResourceDto {
  @ApiProperty({ description: 'Resource ID', example: '123' })
  id: string;

  @ApiProperty({ description: 'Resource name', example: 'Example Resource' })
  name: string;

  @ApiProperty({ description: 'Resource email', example: 'resource@example.com', required: false })
  email?: string;

  @ApiProperty({ description: 'Resource status', example: 'active' })
  status: string;

  @ApiProperty({ description: 'Created at', example: '2024-01-01T00:00:00.000Z' })
  createdAt: string;

  @ApiProperty({ description: 'Updated at', example: '2024-01-01T00:00:00.000Z' })
  updatedAt: string;
}

export class ResourceResponseDto extends BaseResponseDto<ResourceDto> {
  @ApiProperty({ type: ResourceDto })
  declare data: ResourceDto;
}

export class ResourceListResponseDto {
  @ApiProperty({ description: 'Response status code', example: 200 })
  statusCode: number;

  @ApiProperty({ description: 'Response message', example: 'Success' })
  message: string;

  @ApiProperty({ description: 'List of resources', type: [ResourceDto] })
  data: ResourceDto[];

  @ApiProperty({ description: 'Pagination info', example: { page: 1, limit: 10, total: 100 } })
  pagination: {
    page: number;
    limit: number;
    total: number;
  };
}

// ============================================
// ERROR DTOs
// ============================================

export class ErrorResponseDto {
  @ApiProperty({ description: 'Error status code', example: 400 })
  statusCode: number;

  @ApiProperty({ description: 'Error message', example: 'Validation failed' })
  message: string;

  @ApiProperty({ description: 'Error details', required: false })
  error?: string;
}
