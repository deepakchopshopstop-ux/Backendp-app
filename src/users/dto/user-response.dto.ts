import { ApiProperty } from '@nestjs/swagger';
import { BaseResponseDto } from '../../common/dto/base-response.dto';

export class UserDto {
  @ApiProperty({ description: 'User unique identifier', example: 'user-123' })
  uid: string;

  @ApiProperty({ description: 'User email address', example: 'user@example.com' })
  email: string;

  @ApiProperty({ description: 'User full name', example: 'John Doe', required: false })
  name?: string;

  @ApiProperty({ description: 'User profile picture URL', example: 'https://example.com/avatar.jpg', required: false })
  picture?: string;

  @ApiProperty({ description: 'User roles', example: ['customer'], type: [String] })
  roles: string[];

  @ApiProperty({ description: 'Email verification status', example: true, required: false })
  emailVerified?: boolean;
}

export class UserProfileResponseDto extends BaseResponseDto<UserDto> {
  @ApiProperty({ type: UserDto })
  declare data: UserDto;
}

export class AdminDataResponseDto {
  @ApiProperty({ description: 'Response status code', example: 200 })
  statusCode: number;

  @ApiProperty({ description: 'Admin data message', example: 'This is admin-only data' })
  message: string;

  @ApiProperty({ description: 'User email', example: 'admin@example.com' })
  user: string;

  @ApiProperty({ description: 'Sensitive admin information', example: 'Admin data' })
  data: string;
}

export class ManagerDataResponseDto {
  @ApiProperty({ description: 'Response status code', example: 200 })
  statusCode: number;

  @ApiProperty({ description: 'Manager data message', example: 'This data is accessible to managers and admins' })
  message: string;

  @ApiProperty({ description: 'User email', example: 'manager@example.com' })
  user: string;

  @ApiProperty({ description: 'Manager-level information', example: 'Manager data' })
  data: string;
}

export class StaffDataResponseDto {
  @ApiProperty({ description: 'Response status code', example: 200 })
  statusCode: number;

  @ApiProperty({ description: 'Staff data message', example: 'This data is accessible to staff members' })
  message: string;

  @ApiProperty({ description: 'User email', example: 'staff@example.com' })
  user: string;

  @ApiProperty({ description: 'Staff information', example: 'Staff data' })
  data: string;
}

export class OwnerDataResponseDto {
  @ApiProperty({ description: 'Response status code', example: 200 })
  statusCode: number;

  @ApiProperty({ description: 'Owner data message', example: 'This data is accessible only to owners' })
  message: string;

  @ApiProperty({ description: 'User email', example: 'owner@example.com' })
  user: string;

  @ApiProperty({ description: 'Owner-only information', example: 'Owner data' })
  data: string;
}

export class PublicDataResponseDto {
  @ApiProperty({ description: 'Response status code', example: 200 })
  statusCode: number;

  @ApiProperty({ description: 'Public data message', example: 'This is public data accessible without authentication' })
  message: string;

  @ApiProperty({ description: 'Public information', example: 'Public data' })
  data: string;

  @ApiProperty({ description: 'Response timestamp', example: '2024-01-01T00:00:00.000Z' })
  timestamp: string;
}
