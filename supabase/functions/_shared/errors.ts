export class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export const ApiError = {
  badRequest: (msg = 'Invalid request') => new AppError(400, msg),
  unauthorized: () => new AppError(401, 'Unauthorized'),
  forbidden: () => new AppError(403, 'Forbidden'),
  notFound: (msg = 'Resource not found') => new AppError(404, msg),
  conflict: (msg = 'Resource already exists') => new AppError(409, msg),
  tooMany: (msg = 'Too many requests') => new AppError(429, msg),
  internal: (msg = 'Internal server error') => new AppError(500, msg),
};

export function handleError(error: any): Response {
  const status = error instanceof AppError ? error.statusCode : 500;
  const message = error instanceof Error ? error.message : 'Unknown error';
  
  console.error(`[API Error ${status}]:`, message);
  
  return new Response(
    JSON.stringify({ error: message }),
    { 
      status,
      headers: { 
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      }
    }
  );
}