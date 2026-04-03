CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  profile_image VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE books (
  id INT AUTO_INCREMENT PRIMARY KEY,

  title VARCHAR(255) NOT NULL,
  caption TEXT,
  image VARCHAR(255),

  user_id INT NOT NULL,

  rating TINYINT CHECK (rating >= 1 AND rating <= 5),

  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    -- 🔒 Prevent duplicate titles per user
  CONSTRAINT unique_user_book UNIQUE (user_id, title),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);