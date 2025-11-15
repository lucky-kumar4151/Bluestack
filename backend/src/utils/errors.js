import createError from 'http-errors';

export const createHttpError = (statusCode, message) => {
  return createError(statusCode, message);
};

export const handleError = (err, req, res, next) => {
  const status = err.status || err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  res.status(status).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

