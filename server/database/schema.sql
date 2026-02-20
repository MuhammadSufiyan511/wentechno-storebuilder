-- ecommerce_db: Multi-tenant SaaS schema
-- Every major table includes store_id (except users, plans, themes which are global)

CREATE DATABASE IF NOT EXISTS ecommerce_db;
USE ecommerce_db;

-- Users (store owners / admins)
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('owner', 'super_admin') DEFAULT 'owner',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Plans (global, no store_id)
CREATE TABLE IF NOT EXISTS plans (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  product_limit INT NOT NULL,
  features_json JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Themes (global)
CREATE TABLE IF NOT EXISTS themes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  preview_image VARCHAR(500),
  layout_config JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Stores (one per signup; owner_id links to users)
CREATE TABLE IF NOT EXISTS stores (
  id INT AUTO_INCREMENT PRIMARY KEY,
  owner_id INT NOT NULL,
  store_name VARCHAR(255) NOT NULL,
  slug VARCHAR(100) NOT NULL UNIQUE,
  plan_id INT NOT NULL,
  theme_id INT NOT NULL,
  status ENUM('active', 'suspended', 'trial') DEFAULT 'trial',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (plan_id) REFERENCES plans(id),
  FOREIGN KEY (theme_id) REFERENCES themes(id)
);

-- Subscriptions (per store)
CREATE TABLE IF NOT EXISTS subscriptions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  store_id INT NOT NULL,
  plan_id INT NOT NULL,
  status ENUM('active', 'cancelled', 'past_due', 'trial') DEFAULT 'trial',
  current_period_start DATE,
  current_period_end DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE,
  FOREIGN KEY (plan_id) REFERENCES plans(id)
);

-- Products (store_id for multi-tenant)
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  store_id INT NOT NULL,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255),
  price DECIMAL(10,2) NOT NULL,
  compare_at_price DECIMAL(10,2),
  description TEXT,
  image VARCHAR(500),
  category VARCHAR(100),
  stock INT DEFAULT 0,
  status ENUM('active', 'draft', 'out_of_stock') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE,
  INDEX idx_products_store (store_id)
);

-- Orders (store_id)
CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  store_id INT NOT NULL,
  customer_email VARCHAR(255),
  customer_name VARCHAR(255),
  total DECIMAL(10,2) NOT NULL,
  status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE,
  INDEX idx_orders_store (store_id)
);

-- Order items (order_id)
CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT,
  product_name VARCHAR(255),
  quantity INT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

-- Payments (store_id for revenue; links to subscription or order)
CREATE TABLE IF NOT EXISTS payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  store_id INT NOT NULL,
  subscription_id INT,
  order_id INT,
  amount DECIMAL(10,2) NOT NULL,
  currency VARCHAR(10) DEFAULT 'PKR',
  status ENUM('pending', 'completed', 'failed', 'refunded') DEFAULT 'pending',
  gateway VARCHAR(50),
  gateway_reference VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE,
  FOREIGN KEY (subscription_id) REFERENCES subscriptions(id),
  FOREIGN KEY (order_id) REFERENCES orders(id),
  INDEX idx_payments_store (store_id)
);

-- Seed default plans
INSERT INTO plans (name, price, product_limit, features_json) VALUES
('Starter', 3000, 50, '["Your own store subdomain","1 theme","Basic analytics","Email support"]'),
('Pro', 7000, 500, '["Everything in Starter","All themes","Advanced analytics","Priority support","Custom domain"]'),
('Business', 15000, 999999, '["Everything in Pro","Unlimited products","API access","Dedicated support","Multi-user access"]')
ON DUPLICATE KEY UPDATE name=name;

-- Seed default themes
INSERT INTO themes (name, preview_image, layout_config) VALUES
('Minimal', 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop', '{"primaryColor":"#334155","layout":"minimal"}'),
('Bold', 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop', '{"primaryColor":"#4f46e5","layout":"bold"}'),
('Classic', 'https://images.unsplash.com/photo-1472851294608-062f824d78cc?w=600&h=400&fit=crop', '{"primaryColor":"#b45309","layout":"classic"}'),
('Modern', 'https://images.unsplash.com/photo-1556742111-a301067d8305?w=600&h=400&fit=crop', '{"primaryColor":"#059669","layout":"modern"}')
ON DUPLICATE KEY UPDATE name=name;
