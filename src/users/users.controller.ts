import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Public } from '../auth/decorators/public.decorator';
import type { User } from '../auth/interfaces/user.interface';
import { ROLES, API_MESSAGES } from '../common/constants';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  @Get('profile')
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
  getAdminData(@CurrentUser() user: User) {
    return {
      message: 'This is admin-only data',
      user: user.email,
      data: 'Sensitive admin information',
    };
  }

  @Get('manager-or-admin')
  @Roles(ROLES.ADMIN, ROLES.MANAGER)
  getManagerData(@CurrentUser() user: User) {
    return {
      message: 'This data is accessible to managers and admins',
      user: user.email,
      data: 'Manager-level information',
    };
  }

  @Get('staff-only')
  @Roles(ROLES.BARBER, ROLES.STYLIST, ROLES.RECEPTIONIST)
  getStaffData(@CurrentUser() user: User) {
    return {
      message: 'This data is accessible to staff members',
      user: user.email,
      data: 'Staff information',
    };
  }

  @Get('owner-only')
  @Roles(ROLES.OWNER)
  getOwnerData(@CurrentUser() user: User) {
    return {
      message: 'This data is accessible only to owners',
      user: user.email,
      data: 'Owner-only information',
    };
  }

  @Get('public')
  @Public()
  getPublicData() {
    return {
      message: 'This is public data accessible without authentication',
      data: 'Public information',
      timestamp: new Date().toISOString(),
    };
  }
}
