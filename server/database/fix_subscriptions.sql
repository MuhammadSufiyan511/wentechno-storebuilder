-- Fix subscriptions table: add missing date columns
-- Run this in MySQL. If columns already exist, you'll get an error - that's fine, ignore it.

USE ecommerce_db;

-- Add current_period_end column  
ALTER TABLE subscriptions ADD COLUMN current_period_end DATE AFTER current_period_start;
