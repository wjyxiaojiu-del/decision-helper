const db = require('./config/db');

(async () => {
  try {
    const [test] = await db.query('SELECT 1 as ok');
    console.log('MySQL connection OK');

    await db.query("CREATE DATABASE IF NOT EXISTS decision_helper DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
    console.log('Database ready');

    const pool = require('mysql2').createPool({
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT) || 3306,
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || 'root',
      database: 'decision_helper',
      charset: 'utf8mb4'
    });
    const db2 = pool.promise();

    await db2.query(`CREATE TABLE IF NOT EXISTS decisions (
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
    )`);
    console.log('decisions table OK');

    await db2.query(`CREATE TABLE IF NOT EXISTS dissents (
      id INT AUTO_INCREMENT PRIMARY KEY,
      decision_id INT NOT NULL,
      content TEXT NOT NULL,
      author VARCHAR(100) DEFAULT '',
      adopted TINYINT(1) DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (decision_id) REFERENCES decisions(id) ON DELETE CASCADE
    )`);
    console.log('dissents table OK');

    await db2.query(`CREATE TABLE IF NOT EXISTS reviews (
      id INT AUTO_INCREMENT PRIMARY KEY,
      decision_id INT NOT NULL,
      result ENUM('假设推翻','假设成立','部分成立') NOT NULL,
      quality_score INT DEFAULT 0,
      lessons TEXT,
      next_steps TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (decision_id) REFERENCES decisions(id) ON DELETE CASCADE
    )`);
    console.log('reviews table OK');

    console.log('All tables created successfully!');
    process.exit(0);
  } catch (e) {
    console.error('Error:', e.message);
    process.exit(1);
  }
})();
