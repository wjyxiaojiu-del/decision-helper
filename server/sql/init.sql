CREATE DATABASE IF NOT EXISTS decision_helper DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE decision_helper;

CREATE TABLE IF NOT EXISTS decisions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  severity ENUM('重大','重要','一般') DEFAULT '一般',
  status ENUM('草稿','已确立','已复盘','已归档') DEFAULT '草稿',
  assumptions JSON DEFAULT NULL,
  alternatives JSON DEFAULT NULL,
  analysis TEXT,
  owner VARCHAR(100) DEFAULT '',
  review_date DATE DEFAULT NULL,
  quality_score INT DEFAULT 0,
  ai_analysis JSON DEFAULT NULL,
  dissent_adopted TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_status (status),
  INDEX idx_review_date (review_date)
);

CREATE TABLE IF NOT EXISTS dissents (
  id INT AUTO_INCREMENT PRIMARY KEY,
  decision_id INT NOT NULL,
  content TEXT NOT NULL,
  author VARCHAR(100) DEFAULT '',
  adopted TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (decision_id) REFERENCES decisions(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS reviews (
  id INT AUTO_INCREMENT PRIMARY KEY,
  decision_id INT NOT NULL,
  result ENUM('假设推翻','假设成立','部分成立') NOT NULL,
  quality_score INT DEFAULT 0,
  lessons TEXT,
  next_steps TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (decision_id) REFERENCES decisions(id) ON DELETE CASCADE
);
