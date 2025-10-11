// Admin authentication controller
const asyncHandler = require('../middleware/errorHandler').asyncHandler;
const AppError = require('../middleware/errorHandler').AppError;

/**
 * Admin login
 * POST /api/admin/login
 */
const login = asyncHandler(async (req, res) => {
  const { username, password } = req.body;

  // 验证输入
  if (!username || !password) {
    throw new AppError('用户名和密码不能为空', 400);
  }

  // 从环境变量获取管理员凭证
  const adminUsername = process.env.ADMIN_USERNAME || 'admin';
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';

  // 验证凭证
  if (username !== adminUsername || password !== adminPassword) {
    throw new AppError('用户名或密码错误', 401);
  }

  // 生成简单的 token（生产环境应使用 JWT）
  const token = Buffer.from(`${username}:${Date.now()}`).toString('base64');

  res.json({
    success: true,
    data: {
      token,
      username,
      expiresIn: 86400 // 24小时
    },
    message: '登录成功'
  });
});

/**
 * Verify admin token
 * GET /api/admin/verify
 */
const verify = asyncHandler(async (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '');

  if (!token) {
    throw new AppError('未提供认证令牌', 401);
  }

  // 简单验证 token 格式（生产环境应使用 JWT）
  try {
    const decoded = Buffer.from(token, 'base64').toString('utf-8');
    const [username] = decoded.split(':');
    
    const adminUsername = process.env.ADMIN_USERNAME || 'admin';
    if (username !== adminUsername) {
      throw new AppError('无效的令牌', 401);
    }

    res.json({
      success: true,
      data: { username },
      message: '令牌有效'
    });
  } catch (error) {
    throw new AppError('无效的令牌', 401);
  }
});

module.exports = {
  login,
  verify
};
