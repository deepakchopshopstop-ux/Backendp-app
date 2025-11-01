import { ApiProperty } from '@nestjs/swagger';

export class BaseResponseDto<T = any> {
  @ApiProperty({ description: 'Response status code', example: 200 })
  statusCode: number;

  @ApiProperty({ description: 'Response message', example: 'Success' })
  message: string;

  @ApiProperty({ description: 'Response data' })
  data?: T;
}

export class ErrorResponseDto {
  @ApiProperty({ description: 'Error status code', example: 400 })
  statusCode: number;

  @ApiProperty({ description: 'Error message', example: 'Bad request' })
  message: string;

  @ApiProperty({ description: 'Error details', required: false })
  error?: string;

  @ApiProperty({ description: 'Request path', example: '/api/v1/users/profile' })
  path?: string;

  @ApiProperty({ description: 'Error timestamp', example: '2024-01-01T00:00:00.000Z' })
  timestamp?: string;
}
