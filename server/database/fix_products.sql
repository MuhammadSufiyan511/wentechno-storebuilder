-- Fix products table: add all missing columns
-- Run this in MySQL. If columns already exist, you'll get errors - that's fine, ignore them.

USE ecommerce_db;

-- Add image column (if missing)
ALTER TABLE products ADD COLUMN image VARCHAR(500) AFTER description;

-- Add category column (if missing)
ALTER TABLE products ADD COLUMN category VARCHAR(100) AFTER image;

-- Add slug column (if missing)
ALTER TABLE products ADD COLUMN slug VARCHAR(255) AFTER name;

-- Add compare_at_price column (if missing)
ALTER TABLE products ADD COLUMN compare_at_price DECIMAL(10,2) AFTER price;

-- Add stock column (if missing)
ALTER TABLE products ADD COLUMN stock INT DEFAULT 0 AFTER category;

-- Add status column (if missing)
ALTER TABLE products ADD COLUMN status ENUM('active', 'draft', 'out_of_stock') DEFAULT 'active' AFTER stock;
