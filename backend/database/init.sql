-- W33D Bar Database Schema
-- SQLite Database Initialization Script

-- 删除已存在的表（如果存在）
DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS products;

-- 创建商品表
CREATE TABLE products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  category TEXT NOT NULL CHECK(category IN ('beer', 'wine', 'cocktail', 'drink', 'snack')),
  price REAL NOT NULL CHECK(price >= 0),
  description TEXT,
  image_url TEXT,
  stock INTEGER DEFAULT 0 CHECK(stock >= 0),
  is_available BOOLEAN DEFAULT 1 CHECK(is_available IN (0, 1)),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 创建订单表
CREATE TABLE orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_number TEXT UNIQUE NOT NULL,
  customer_name TEXT,
  room_number TEXT NOT NULL,
  total_amount REAL NOT NULL CHECK(total_amount >= 0),
  status TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'preparing', 'completed', 'cancelled')),
  notes TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 创建订单明细表
CREATE TABLE order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id INTEGER NOT NULL,
  product_id INTEGER NOT NULL,
  product_name TEXT NOT NULL,
  quantity INTEGER NOT NULL CHECK(quantity > 0),
  price REAL NOT NULL CHECK(price >= 0),
  subtotal REAL NOT NULL CHECK(subtotal >= 0),
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id)
);

-- 创建索引以提高查询性能
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_available ON products(is_available);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created_at ON orders(created_at);
CREATE INDEX idx_order_items_order_id ON order_items(order_id);

-- 插入真实鸡尾酒商品数据
INSERT INTO products (name, category, price, description, image_url, stock, is_available) VALUES
-- 鸡尾酒类
('Blue Lagoon', 'cocktail', 35.00, '蓝色礁湖 - 伏特加1.5oz + 蓝柑橘0.5oz + 柠檬汁0.75oz，加冰后雪碧加满(4-5oz)，轻搅即可。清爽蓝色系鸡尾酒。', 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400', 0, 1),

('Dirty Shirley', 'cocktail', 32.00, '成人雪莉寺 - 伏特加1.5oz + 雪碧4-5oz + 红石榴糖浆0.5oz(沿杯壁慢倒做分层) + 挤少许柠檬。甜美渐变色鸡尾酒。', 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400', 0, 1),

('Electric Lemonade', 'cocktail', 38.00, '电气柠檬 - 伏特加1.5oz + 蓝柑橘0.5oz + 柠檬汁0.75oz，加冰后汤力水加满(偏清爽微苦)或雪碧4-5oz(偏甜)。蓝色电光系鸡尾酒。', 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=400', 0, 1),

('Bacardi Cocktail', 'cocktail', 36.00, '巴卡迪鸡尾酒 - 白朗姆1.75oz + 柠檬汁0.75oz + 红石榴糖浆0.33oz，加冰猛摇后滤入杯中。经典古巴风味。', 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=400', 0, 1),

('Rum Sour', 'cocktail', 34.00, '朗姆酸 - 白朗姆1.75oz + 柠檬汁0.75oz + 红石榴糖浆0.33oz，加冰猛摇后倒入加冰的老式杯。酸甜平衡经典款。', 'https://images.unsplash.com/photo-1541546559672-0e82150b3b6e?w=400', 0, 1),

('Blue Rum Highball', 'cocktail', 33.00, '蓝色朗姆高球 - 白朗姆1.5oz + 蓝柑橘0.5oz + 汤力水或雪碧4-5oz，挤一块柠檬。清爽高球系列。', 'https://images.unsplash.com/photo-1560512823-829485b8bf24?w=400', 0, 1),

('Vodka Tonic', 'cocktail', 30.00, '伏特加汤力 - 伏特加1.5oz + 汤力水4-5oz + 柠檬角挤汁后丢入。简约清爽，经典百搭。', 'https://images.unsplash.com/photo-1514361892635-6b07e31e75f9?w=400', 0, 1),

('Baileys Martini', 'cocktail', 40.00, 'Blind Russian - 伏特加1.5oz + 百利甜1.5oz，加冰摇至起霜后滤入杯中(或直接加冰搅拌)。甜点向马天尼。', 'https://images.unsplash.com/photo-1587223075055-82e9a937ddff?w=400', 0, 1);

-- 插入示例订单数据（用于演示）
INSERT INTO orders (order_number, customer_name, room_number, total_amount, status, notes) VALUES
('ORD20251011001', '张三', '302', 70.00, 'completed', '少冰'),
('ORD20251011002', '李四', '405', 68.00, 'preparing', ''),
('ORD20251011003', '王五', '501', 40.00, 'pending', '尽快送达');

INSERT INTO order_items (order_id, product_id, product_name, quantity, price, subtotal) VALUES
-- 订单1的商品
(1, 1, 'Blue Lagoon', 2, 35.00, 70.00),
-- 订单2的商品
(2, 3, 'Electric Lemonade', 1, 38.00, 38.00),
(2, 7, 'Vodka Tonic', 1, 30.00, 30.00),
-- 订单3的商品
(3, 8, 'Baileys Martini', 1, 40.00, 40.00);
