import { applyDecorators } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiBearerAuth, ApiTags } from '@nestjs/swagger';

/**
 * Decorator for API endpoint documentation
 * Makes it easy to document endpoints with common patterns
 */
export function ApiDoc(
  summary: string,
  description?: string,
  responses?: Array<{ status: number; description: string; type?: any }>,
  tags?: string[],
) {
  const decorators: any[] = [];

  // Add tags
  if (tags && tags.length > 0) {
    decorators.push(ApiTags(...tags));
  }

  // Add operation summary
  decorators.push(
    ApiOperation({
      summary,
      description: description || summary,
    }),
  );

  // Add default responses
  decorators.push(
    ApiResponse({ status: 200, description: 'Successful response' }),
    ApiResponse({ status: 400, description: 'Bad request' }),
    ApiResponse({ status: 401, description: 'Unauthorized' }),
    ApiResponse({ status: 403, description: 'Forbidden' }),
    ApiResponse({ status: 500, description: 'Internal server error' }),
  );

  // Add custom responses
  if (responses) {
    responses.forEach((response) => {
      decorators.push(
        ApiResponse({
          status: response.status,
          description: response.description,
          type: response.type,
        }),
      );
    });
  }

  return applyDecorators(...decorators);
}

/**
 * Decorator for authenticated endpoints
 */
export function ApiDocAuth(tags?: string[]) {
  const decorators: any[] = [
    ApiBearerAuth('JWT-auth'),
    ApiResponse({ status: 401, description: 'Unauthorized - Invalid or missing token' }),
    ApiResponse({ status: 403, description: 'Forbidden - Insufficient permissions' }),
  ];

  if (tags && tags.length > 0) {
    decorators.push(ApiTags(...tags));
  }

  return applyDecorators(...decorators);
}

/**
 * Decorator for role-based endpoints
 */
export function ApiDocRole(
  roles: string[],
  summary: string,
  description?: string,
  tags?: string[],
) {
  const decorators: any[] = [];

  if (tags && tags.length > 0) {
    decorators.push(ApiTags(...tags));
  }

  decorators.push(
    ApiOperation({
      summary,
      description: `${description || summary}. Required roles: ${roles.join(', ')}`,
    }),
    ApiBearerAuth('JWT-auth'),
    ApiResponse({ status: 200, description: 'Successful response' }),
    ApiResponse({ status: 400, description: 'Bad request' }),
    ApiResponse({ status: 401, description: 'Unauthorized - Invalid or missing token' }),
    ApiResponse({
      status: 403,
      description: `Forbidden - Requires one of these roles: ${roles.join(', ')}`,
    }),
    ApiResponse({ status: 500, description: 'Internal server error' }),
  );

  return applyDecorators(...decorators);
}

/**
 * Decorator for public endpoints
 */
export function ApiDocPublic(summary: string, description?: string, tags?: string[]) {
  const decorators: any[] = [];

  if (tags && tags.length > 0) {
    decorators.push(ApiTags(...tags));
  }

  decorators.push(
    ApiOperation({
      summary,
      description: description || summary,
    }),
    ApiResponse({ status: 200, description: 'Public endpoint - No authentication required' }),
    ApiResponse({ status: 400, description: 'Bad request' }),
    ApiResponse({ status: 500, description: 'Internal server error' }),
  );

  return applyDecorators(...decorators);
}
