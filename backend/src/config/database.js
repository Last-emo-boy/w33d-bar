const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

// 获取数据库路径
const dbPath = process.env.DATABASE_PATH || path.join(__dirname, '../../database/bar.db');
const dbDir = path.dirname(dbPath);

// 确保数据库目录存在
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

// 创建数据库连接
const db = new Database(dbPath, {
  verbose: process.env.NODE_ENV === 'development' ? console.log : null
});

// 启用外键约束
db.pragma('foreign_keys = ON');

// 性能优化设置
db.pragma('journal_mode = WAL');
db.pragma('synchronous = NORMAL');

/**
 * 初始化数据库
 */
function initDatabase() {
  const sqlPath = path.join(__dirname, '../../database/init.sql');
  const sql = fs.readFileSync(sqlPath, 'utf8');
  
  try {
    db.exec(sql);
    console.log('✅ Database initialized successfully');
    return true;
  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    throw error;
  }
}

/**
 * 检查数据库是否已初始化
 */
function isDatabaseInitialized() {
  try {
    const result = db.prepare('SELECT name FROM sqlite_master WHERE type=\'table\' AND name=\'products\'').get();
    return !!result;
  } catch (error) {
    return false;
  }
}

// 如果数据库未初始化，自动初始化
if (!isDatabaseInitialized()) {
  console.log('Database not initialized, initializing...');
  initDatabase();
}

module.exports = {
  db,
  initDatabase,
  isDatabaseInitialized
};
