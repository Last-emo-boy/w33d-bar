/**
 * 全局错误处理中间件
 */

class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * 404 错误处理
 */
const notFound = (req, res, next) => {
  const error = new AppError(`Not Found - ${req.originalUrl}`, 404);
  next(error);
};

/**
 * 全局错误处理
 */
const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';

  // SQLite 错误处理
  if (err.code === 'SQLITE_CONSTRAINT') {
    statusCode = 400;
    message = 'Database constraint violation';
    
    if (err.message.includes('UNIQUE')) {
      message = 'Duplicate entry found';
    } else if (err.message.includes('FOREIGN KEY')) {
      message = 'Related record not found';
    }
  }

  // 开发环境显示详细错误
  const isDevelopment = process.env.NODE_ENV === 'development';

  res.status(statusCode).json({
    success: false,
    error: {
      message,
      ...(isDevelopment && {
        stack: err.stack,
        details: err
      })
    }
  });

  // 记录错误日志
  if (statusCode >= 500) {
    console.error('❌ Server Error:', err);
  }
};

/**
 * 异步错误包装器
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = {
  AppError,
  notFound,
  errorHandler,
  asyncHandler
};
