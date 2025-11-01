import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiOkResponse,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Public } from '../auth/decorators/public.decorator';
import { ApiDoc, ApiDocAuth, ApiDocRole, ApiDocPublic } from '../common/decorators/api-docs.decorator';
import type { User } from '../auth/interfaces/user.interface';
import { ROLES, API_MESSAGES } from '../common/constants';
import {
  UserProfileResponseDto,
  AdminDataResponseDto,
  ManagerDataResponseDto,
  StaffDataResponseDto,
  OwnerDataResponseDto,
  PublicDataResponseDto,
} from './dto/user-response.dto';

@ApiTags('users')
@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  @Get('profile')
  @ApiDocAuth(['users'])
  @ApiOkResponse({ type: UserProfileResponseDto, description: 'User profile retrieved successfully' })
  @ApiOperation({ summary: 'Get user profile', description: 'Retrieve the authenticated user profile information' })
  getProfile(@CurrentUser() user: User) {
    return {
      message: API_MESSAGES.SUCCESS.USER_CREATED,
      user: {
        uid: user.uid,
        email: user.email,
        name: user.name,
        picture: user.picture,
        roles: user.roles,
        emailVerified: user.emailVerified,
      },
    };
  }

  @Get('admin-only')
  @Roles(ROLES.ADMIN)
  @ApiDocRole([ROLES.ADMIN], 'Get admin-only data', 'Retrieve sensitive admin information', ['users'])
  @ApiOkResponse({ type: AdminDataResponseDto })
  getAdminData(@CurrentUser() user: User) {
    return {
      message: 'This is admin-only data',
      user: user.email,
      data: 'Sensitive admin information',
    };
  }

  @Get('manager-or-admin')
  @Roles(ROLES.ADMIN, ROLES.MANAGER)
  @ApiDocRole([ROLES.ADMIN, ROLES.MANAGER], 'Get manager data', 'Retrieve manager-level information', ['users'])
  @ApiOkResponse({ type: ManagerDataResponseDto })
  getManagerData(@CurrentUser() user: User) {
    return {
      message: 'This data is accessible to managers and admins',
      user: user.email,
      data: 'Manager-level information',
    };
  }

  @Get('staff-only')
  @Roles(ROLES.BARBER, ROLES.STYLIST, ROLES.RECEPTIONIST)
  @ApiDocRole(
    [ROLES.BARBER, ROLES.STYLIST, ROLES.RECEPTIONIST],
    'Get staff data',
    'Retrieve staff member information',
    ['users'],
  )
  @ApiOkResponse({ type: StaffDataResponseDto })
  getStaffData(@CurrentUser() user: User) {
    return {
      message: 'This data is accessible to staff members',
      user: user.email,
      data: 'Staff information',
    };
  }

  @Get('owner-only')
  @Roles(ROLES.OWNER)
  @ApiDocRole([ROLES.OWNER], 'Get owner data', 'Retrieve owner-only information', ['users'])
  @ApiOkResponse({ type: OwnerDataResponseDto })
  getOwnerData(@CurrentUser() user: User) {
    return {
      message: 'This data is accessible only to owners',
      user: user.email,
      data: 'Owner-only information',
    };
  }

  @Get('public')
  @Public()
  @ApiDocPublic('Get public data', 'Retrieve public information that does not require authentication', ['users'])
  @ApiOkResponse({ type: PublicDataResponseDto })
  getPublicData() {
    return {
      message: 'This is public data accessible without authentication',
      data: 'Public information',
      timestamp: new Date().toISOString(),
    };
  }
}
