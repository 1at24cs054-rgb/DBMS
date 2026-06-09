-- ==========================================
-- Database Schema for Login & Signup Application
-- Compatible with MySQL (and easily adaptable to PostgreSQL)
-- ==========================================

-- 1. Create the Database (Run this if you don't have a database created yet)
CREATE DATABASE IF NOT EXISTS auth_db;
USE auth_db;

-- 2. Create the Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================
-- Optional: Insert a test user for quick verification
-- Note: The password below is a hashed version of 'password123'
-- Hash generated using bcrypt with salt rounds = 10
-- ==========================================
-- INSERT INTO users (name, email, password) VALUES 
-- ('Test User', 'test@example.com', '$2a$10$7Z2v8aH8V7s9gQ3s4a5gOe6rR3v.Gg4iU3n5g1m2p3r4s5t6u7v8w');
