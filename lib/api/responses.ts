import { NextResponse } from 'next/server';

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: ErrorResponse;
  meta?: ResponseMeta;
}

export interface ErrorResponse {
  code: string;
  message: string;
  details?: any;
  requestId?: string;
  timestamp?: string;
}

export interface ResponseMeta {
  timestamp: string;
  requestId?: string;
  duration?: number;
  pagination?: PaginationMeta;
  version?: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  offset?: number;
}

export interface ValidationError {
  field: string;
  message: string;
  value?: any;
  code?: string;
}

export enum HttpStatus {
  OK = 200,
  CREATED = 201,
  ACCEPTED = 202,
  NO_CONTENT = 204,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  METHOD_NOT_ALLOWED = 405,
  CONFLICT = 409,
  UNPROCESSABLE_ENTITY = 422,
  TOO_MANY_REQUESTS = 429,
  INTERNAL_SERVER_ERROR = 500,
  BAD_GATEWAY = 502,
  SERVICE_UNAVAILABLE = 503,
  GATEWAY_TIMEOUT = 504,
}

export enum ErrorCode {
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  INVALID_INPUT = 'INVALID_INPUT',
  MISSING_FIELD = 'MISSING_FIELD',
  INVALID_FORMAT = 'INVALID_FORMAT',
  UNAUTHORIZED = 'UNAUTHORIZED',
  INVALID_CREDENTIALS = 'INVALID_CREDENTIALS',
  TOKEN_EXPIRED = 'TOKEN_EXPIRED',
  TOKEN_INVALID = 'TOKEN_INVALID',
  FORBIDDEN = 'FORBIDDEN',
  INSUFFICIENT_PERMISSIONS = 'INSUFFICIENT_PERMISSIONS',
  NOT_FOUND = 'NOT_FOUND',
  ALREADY_EXISTS = 'ALREADY_EXISTS',
  CONFLICT = 'CONFLICT',
  RATE_LIMIT_EXCEEDED = 'RATE_LIMIT_EXCEEDED',
  INTERNAL_ERROR = 'INTERNAL_ERROR',
  DATABASE_ERROR = 'DATABASE_ERROR',
  EXTERNAL_SERVICE_ERROR = 'EXTERNAL_SERVICE_ERROR',
  SERVICE_UNAVAILABLE = 'SERVICE_UNAVAILABLE',
}

const API_VERSION = '1.0.0';
const DEFAULT_PAGE_SIZE = 20;
const MAX_PAGE_SIZE = 100;

export function generateRequestId(): string {
  return crypto.randomUUID();
}

export function getTimestamp(): string {
  return new Date().toISOString();
}

function buildMeta(options?: {
  requestId?: string;
  duration?: number;
  pagination?: PaginationMeta;
}): ResponseMeta {
  return {
    timestamp: getTimestamp(),
    requestId: options?.requestId,
    duration: options?.duration,
    pagination: options?.pagination,
    version: API_VERSION,
  };
}

function buildError(
  code: string,
  message: string,
  options?: {
    details?: any;
    requestId?: string;
  }
): ErrorResponse {
  return {
    code,
    message,
    details: options?.details,
    requestId: options?.requestId,
    timestamp: getTimestamp(),
  };
}

function createResponse<T>(
  data: ApiResponse<T>,
  status: number,
  headers?: Record<string, string>
): NextResponse {
  const responseHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store, must-revalidate',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'X-XSS-Protection': '1; mode=block',
    ...headers,
  };

  if (data.meta?.requestId) {
    responseHeaders['X-Request-ID'] = data.meta.requestId;
  }

  if (process.env.NODE_ENV === 'development') {
    responseHeaders['Access-Control-Allow-Origin'] = 
      process.env.NEXT_PUBLIC_APP_URL || '*';
    responseHeaders['Access-Control-Allow-Methods'] = 
      'GET, POST, PUT, PATCH, DELETE, OPTIONS';
    responseHeaders['Access-Control-Allow-Headers'] = 
      'Content-Type, Authorization';
  }

  return NextResponse.json(data, {
    status,
    headers: responseHeaders,
  });
}

export function successResponse<T>(
  data: T,
  status: number = HttpStatus.OK,
  options?: {
    requestId?: string;
    duration?: number;
    pagination?: PaginationMeta;
    headers?: Record<string, string>;
  }
): NextResponse {
  const response: ApiResponse<T> = {
    success: true,
    data,
    meta: buildMeta({
      requestId: options?.requestId,
      duration: options?.duration,
      pagination: options?.pagination,
    }),
  };

  return createResponse(response, status, options?.headers);
}

export function createdResponse<T>(
  data: T,
  options?: {
    requestId?: string;
    location?: string;
  }
): NextResponse {
  const headers: Record<string, string> = {};
  if (options?.location) {
    headers['Location'] = options.location;
  }

  return successResponse(data, HttpStatus.CREATED, {
    requestId: options?.requestId,
    headers,
  });
}

export function acceptedResponse<T>(
  data: T,
  options?: {
    requestId?: string;
  }
): NextResponse {
  return successResponse(data, HttpStatus.ACCEPTED, {
    requestId: options?.requestId,
  });
}

export function noContentResponse(): NextResponse {
  return new NextResponse(null, {
    status: HttpStatus.NO_CONTENT,
    headers: {
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

export function errorResponse(
  message: string,
  status: number = HttpStatus.BAD_REQUEST,
  options?: {
    code?: string;
    details?: any;
    requestId?: string;
    headers?: Record<string, string>;
  }
): NextResponse {
  const code = options?.code || getErrorCodeFromStatus(status);
  
  const response: ApiResponse<null> = {
    success: false,
    error: buildError(code, message, {
      details: options?.details,
      requestId: options?.requestId,
    }),
    meta: buildMeta({
      requestId: options?.requestId,
    }),
  };

  return createResponse(response, status, options?.headers);
}

export function badRequestResponse(
  message: string = 'Bad request',
  options?: {
    details?: any;
    requestId?: string;
  }
): NextResponse {
  return errorResponse(message, HttpStatus.BAD_REQUEST, {
    code: ErrorCode.INVALID_INPUT,
    details: options?.details,
    requestId: options?.requestId,
  });
}

export function validationErrorResponse(
  errors: ValidationError[],
  options?: {
    requestId?: string;
  }
): NextResponse {
  const message = errors.length === 1
    ? errors[0].message
    : `Validation failed with ${errors.length} error(s)`;

  return errorResponse(message, HttpStatus.UNPROCESSABLE_ENTITY, {
    code: ErrorCode.VALIDATION_ERROR,
    details: { errors },
    requestId: options?.requestId,
  });
}

export function unauthorizedResponse(
  message: string = 'Unauthorized',
  options?: {
    requestId?: string;
    realm?: string;
  }
): NextResponse {
  const headers: Record<string, string> = {};
  if (options?.realm) {
    headers['WWW-Authenticate'] = `Bearer realm="${options.realm}"`;
  }

  return errorResponse(message, HttpStatus.UNAUTHORIZED, {
    code: ErrorCode.UNAUTHORIZED,
    requestId: options?.requestId,
    headers,
  });
}

export function forbiddenResponse(
  message: string = 'Forbidden',
  options?: {
    requestId?: string;
  }
): NextResponse {
  return errorResponse(message, HttpStatus.FORBIDDEN, {
    code: ErrorCode.FORBIDDEN,
    requestId: options?.requestId,
  });
}

export function notFoundResponse(
  message: string = 'Not found',
  options?: {
    requestId?: string;
  }
): NextResponse {
  return errorResponse(message, HttpStatus.NOT_FOUND, {
    code: ErrorCode.NOT_FOUND,
    requestId: options?.requestId,
  });
}

export function methodNotAllowedResponse(
  allowedMethods: string[] = [],
  options?: {
    requestId?: string;
  }
): NextResponse {
  const headers: Record<string, string> = {};
  if (allowedMethods.length > 0) {
    headers['Allow'] = allowedMethods.join(', ');
  }

  return errorResponse(
    `Method not allowed. Allowed: ${allowedMethods.join(', ')}`,
    HttpStatus.METHOD_NOT_ALLOWED,
    {
      requestId: options?.requestId,
      headers,
    }
  );
}

export function conflictResponse(
  message: string = 'Conflict',
  options?: {
    requestId?: string;
  }
): NextResponse {
  return errorResponse(message, HttpStatus.CONFLICT, {
    code: ErrorCode.CONFLICT,
    requestId: options?.requestId,
  });
}

export function tooManyRequestsResponse(
  retryAfter: number = 60,
  options?: {
    requestId?: string;
    limit?: number;
    remaining?: number;
  }
): NextResponse {
  const headers: Record<string, string> = {
    'Retry-After': String(retryAfter),
  };

  if (options?.limit !== undefined) {
    headers['X-RateLimit-Limit'] = String(options.limit);
  }
  if (options?.remaining !== undefined) {
    headers['X-RateLimit-Remaining'] = String(options.remaining);
  }

  return errorResponse(
    `Too many requests. Please try again in ${retryAfter} seconds.`,
    HttpStatus.TOO_MANY_REQUESTS,
    {
      code: ErrorCode.RATE_LIMIT_EXCEEDED,
      details: { retryAfter },
      requestId: options?.requestId,
      headers,
    }
  );
}

export function internalErrorResponse(
  message: string = 'Internal server error',
  options?: {
    requestId?: string;
    showDetails?: boolean;
  }
): NextResponse {
  const safeMessage = process.env.NODE_ENV === 'production' && !options?.showDetails
    ? 'Internal server error'
    : message;

  return errorResponse(safeMessage, HttpStatus.INTERNAL_SERVER_ERROR, {
    code: ErrorCode.INTERNAL_ERROR,
    requestId: options?.requestId,
  });
}

export function badGatewayResponse(
  message: string = 'Bad gateway',
  options?: {
    requestId?: string;
  }
): NextResponse {
  return errorResponse(message, HttpStatus.BAD_GATEWAY, {
    code: ErrorCode.EXTERNAL_SERVICE_ERROR,
    requestId: options?.requestId,
  });
}

export function serviceUnavailableResponse(
  retryAfter?: number,
  options?: {
    requestId?: string;
  }
): NextResponse {
  const headers: Record<string, string> = {};
  if (retryAfter) {
    headers['Retry-After'] = String(retryAfter);
  }

  return errorResponse(
    'Service temporarily unavailable',
    HttpStatus.SERVICE_UNAVAILABLE,
    {
      code: ErrorCode.SERVICE_UNAVAILABLE,
      requestId: options?.requestId,
      headers,
    }
  );
}

export function parsePaginationParams(
  request: Request,
  options?: {
    defaultLimit?: number;
    maxLimit?: number;
  }
): { page: number; limit: number; offset: number } {
  const { searchParams } = new URL(request.url);
  
  const defaultLimit = options?.defaultLimit || DEFAULT_PAGE_SIZE;
  const maxLimit = options?.maxLimit || MAX_PAGE_SIZE;
  
  let page = parseInt(searchParams.get('page') || '1', 10);
  let limit = parseInt(searchParams.get('limit') || String(defaultLimit), 10);
  
  if (isNaN(page) || page < 1) {
    page = 1;
  }
  
  if (isNaN(limit) || limit < 1) {
    limit = defaultLimit;
  }
  if (limit > maxLimit) {
    limit = maxLimit;
  }
  
  const offset = (page - 1) * limit;
  
  return { page, limit, offset };
}

export function buildPaginationMeta(
  total: number,
  page: number,
  limit: number
): PaginationMeta {
  const totalPages = Math.ceil(total / limit);
  
  return {
    page,
    limit,
    total,
    totalPages,
    hasNext: page < totalPages,
    hasPrev: page > 1,
  };
}

export function paginatedResponse<T>(
  data: T[],
  pagination: {
    page: number;
    limit: number;
    total: number;
  },
  options?: {
    requestId?: string;
    duration?: number;
  }
): NextResponse {
  const meta = buildPaginationMeta(
    pagination.total,
    pagination.page,
    pagination.limit
  );

  return successResponse(data, HttpStatus.OK, {
    requestId: options?.requestId,
    duration: options?.duration,
    pagination: meta,
  });
}

function getErrorCodeFromStatus(status: number): string {
  const codeMap: Record<number, string> = {
    400: ErrorCode.INVALID_INPUT,
    401: ErrorCode.UNAUTHORIZED,
    403: ErrorCode.FORBIDDEN,
    404: ErrorCode.NOT_FOUND,
    409: ErrorCode.CONFLICT,
    422: ErrorCode.VALIDATION_ERROR,
    429: ErrorCode.RATE_LIMIT_EXCEEDED,
    500: ErrorCode.INTERNAL_ERROR,
    502: ErrorCode.EXTERNAL_SERVICE_ERROR,
    503: ErrorCode.SERVICE_UNAVAILABLE,
  };

  return codeMap[status] || ErrorCode.INTERNAL_ERROR;
}

export function withErrorHandler<T extends (...args: any[]) => Promise<NextResponse>>(
  handler: T
): T {
  return (async (...args: Parameters<T>) => {
    try {
      return await handler(...args);
    } catch (error: any) {
      console.error('[API Error]', error);
      
      const requestId = generateRequestId();
      
      if (error instanceof NextResponse) {
        return error;
      }
      
      if (error.statusCode) {
        return errorResponse(
          error.message || 'An error occurred',
          error.statusCode,
          { requestId }
        );
      }
      
      return internalErrorResponse(
        error.message || 'Internal server error',
        { requestId }
      );
    }
  }) as T;
}

export function validateRequiredFields(
  data: any,
  fields: string[]
): { valid: boolean; errors: ValidationError[] } {
  const errors: ValidationError[] = [];

  for (const field of fields) {
    const value = data?.[field];
    
    if (value === undefined || value === null || value === '') {
      errors.push({
        field,
        message: `${field} is required`,
        code: ErrorCode.MISSING_FIELD,
      });
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function sanitizeErrorMessage(error: any): string {
  if (process.env.NODE_ENV === 'production') {
    if (error instanceof Error) {
      const sensitivePatterns = [
        /password/i,
        /secret/i,
        /token/i,
        /key/i,
        /credential/i,
      ];
      
      for (const pattern of sensitivePatterns) {
        if (pattern.test(error.message)) {
          return 'An error occurred';
        }
      }
    }
    
    return error.message || 'An error occurred';
  }
  
  return error.message || 'An error occurred';
}

export default {
  successResponse,
  createdResponse,
  acceptedResponse,
  noContentResponse,
  errorResponse,
  badRequestResponse,
  validationErrorResponse,
  unauthorizedResponse,
  forbiddenResponse,
  notFoundResponse,
  methodNotAllowedResponse,
  conflictResponse,
  tooManyRequestsResponse,
  internalErrorResponse,
  badGatewayResponse,
  serviceUnavailableResponse,
  parsePaginationParams,
  buildPaginationMeta,
  paginatedResponse,
  generateRequestId,
  getTimestamp,
  withErrorHandler,
  validateRequiredFields,
  isValidEmail,
  sanitizeErrorMessage,
  HttpStatus,
  ErrorCode,
};