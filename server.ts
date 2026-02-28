import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import Database from "better-sqlite3";
import fs from "fs";
import multer from "multer";
import { WebSocketServer, WebSocket } from "ws";
import http from "http";

const db = new Database("shop.db");

const uploadDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    password TEXT,
    role TEXT DEFAULT 'user'
  );

  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    name_vi TEXT,
    description TEXT,
    description_vi TEXT,
    price REAL,
    image_url TEXT
  );

  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    total REAL,
    address TEXT,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    sender_id INTEGER,
    content TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id),
    FOREIGN KEY(sender_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT
  );
`);

// Seed admin user if not exists
const admin = db.prepare("SELECT * FROM users WHERE email = ?").get("admin@shop.com");
if (!admin) {
  db.prepare("INSERT INTO users (email, password, role) VALUES (?, ?, ?)").run("admin@shop.com", "admin123", "admin");
}

// Seed settings if empty
const settingsCount = db.prepare("SELECT COUNT(*) as count FROM settings").get().count;
if (settingsCount === 0) {
  const defaultSettings = [
    { key: 'site_name', value: 'BrotherBuy' },
    { key: 'hero_title_en', value: 'Curated' },
    { key: 'hero_accent_en', value: 'Excellence' },
    { key: 'hero_title_vi', value: 'Sự Tuyển Chọn' },
    { key: 'hero_accent_vi', value: 'Hoàn Hảo' },
    { key: 'hero_subtitle_en', value: 'Discover our collection of premium goods designed for the modern lifestyle.' },
    { key: 'hero_subtitle_vi', value: 'Khám phá bộ sưu tập hàng hóa cao cấp được thiết kế cho lối sống hiện đại.' },
    { key: 'hero_image', value: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&q=80&w=1920&h=1080' },
    { key: 'trusted_text_en', value: 'Trusted by 10k+ customers' },
    { key: 'trusted_text_vi', value: 'Được tin dùng bởi 10k+ khách hàng' },
  ];
  const insertSetting = db.prepare("INSERT INTO settings (key, value) VALUES (?, ?)");
  defaultSettings.forEach(s => insertSetting.run(s.key, s.value));
}

// Seed some products if empty
const productCount = db.prepare("SELECT COUNT(*) as count FROM products").get().count;
if (productCount === 0) {
  const seedProducts = [
    { 
      name: "Premium Watch", 
      name_vi: "Đồng Hồ Cao Cấp",
      description: "Elegant timepiece for every occasion.", 
      description_vi: "Mẫu đồng hồ sang trọng phù hợp cho mọi dịp.",
      price: 199.99, 
      image_url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400&h=400" 
    },
    { 
      name: "Wireless Headphones", 
      name_vi: "Tai Nghe Không Dây",
      description: "Noise-cancelling high-fidelity sound.", 
      description_vi: "Âm thanh trung thực cao với khả năng chống ồn.",
      price: 299.99, 
      image_url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400&h=400" 
    },
    { 
      name: "Smart Phone", 
      name_vi: "Điện Thoại Thông Minh",
      description: "Latest generation with advanced features.", 
      description_vi: "Thế hệ mới nhất với các tính năng tiên tiến.",
      price: 899.99, 
      image_url: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=400&h=400" 
    },
    { 
      name: "Leather Backpack", 
      name_vi: "Balo Da",
      description: "Handcrafted genuine leather for daily use.", 
      description_vi: "Da thật thủ công cho nhu cầu sử dụng hàng ngày.",
      price: 149.50, 
      image_url: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=400&h=400" 
    },
    { 
      name: "Mechanical Keyboard", 
      name_vi: "Bàn Phím Cơ",
      description: "Tactile feedback with RGB lighting.", 
      description_vi: "Phản hồi xúc giác tốt với hệ thống đèn RGB.",
      price: 129.99, 
      image_url: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=400&h=400" 
    },
    { 
      name: "Minimalist Lamp", 
      name_vi: "Đèn Tối Giản",
      description: "Warm lighting for your workspace.", 
      description_vi: "Ánh sáng ấm áp cho không gian làm việc của bạn.",
      price: 79.00, 
      image_url: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=400&h=400" 
    },
  ];
  const insert = db.prepare("INSERT INTO products (name, name_vi, description, description_vi, price, image_url) VALUES (?, ?, ?, ?, ?, ?)");
  seedProducts.forEach(p => insert.run(p.name, p.name_vi, p.description, p.description_vi, p.price, p.image_url));
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use("/uploads", express.static(uploadDir));

  // Upload API
  app.post("/api/upload", upload.single("image"), (req: any, res) => {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }
    const imageUrl = `/uploads/${req.file.filename}`;
    res.json({ imageUrl });
  });

  // Auth API
  app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body;
    const user = db.prepare("SELECT id, email, role FROM users WHERE email = ? AND password = ?").get(email, password);
    if (user) {
      res.json({ user });
    } else {
      res.status(401).json({ error: "Invalid credentials" });
    }
  });

  app.post("/api/auth/register", (req, res) => {
    const { email, password } = req.body;
    try {
      const result = db.prepare("INSERT INTO users (email, password) VALUES (?, ?)").run(email, password);
      res.json({ user: { id: result.lastInsertRowid, email, role: 'user' } });
    } catch (e) {
      res.status(400).json({ error: "Email already exists" });
    }
  });

  // Products API
  app.get("/api/products", (req, res) => {
    const products = db.prepare("SELECT * FROM products").all();
    res.json(products);
  });

  app.get("/api/products/:id", (req, res) => {
    const { id } = req.params;
    const product = db.prepare("SELECT * FROM products WHERE id = ?").get(id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ error: "Product not found" });
    }
  });

  app.post("/api/products", (req, res) => {
    const { name, name_vi, description, description_vi, price, image_url } = req.body;
    // In a real app, we'd check for admin role here
    const result = db.prepare("INSERT INTO products (name, name_vi, description, description_vi, price, image_url) VALUES (?, ?, ?, ?, ?, ?)").run(name, name_vi || name, description, description_vi || description, price, image_url);
    res.json({ id: result.lastInsertRowid, name, name_vi, description, description_vi, price, image_url });
  });

  app.delete("/api/products/:id", (req, res) => {
    const { id } = req.params;
    db.prepare("DELETE FROM products WHERE id = ?").run(id);
    res.json({ success: true });
  });

  app.patch("/api/products/:id", (req, res) => {
    const { id } = req.params;
    const { name, name_vi, description, description_vi, price, image_url } = req.body;
    db.prepare(`
      UPDATE products 
      SET name = ?, name_vi = ?, description = ?, description_vi = ?, price = ?, image_url = ?
      WHERE id = ?
    `).run(name, name_vi, description, description_vi, price, image_url, id);
    res.json({ success: true });
  });

  // Orders API
  app.get("/api/orders", (req, res) => {
    const { user_id, role } = req.query;
    let orders;
    if (role === 'admin') {
      orders = db.prepare("SELECT orders.*, users.email FROM orders JOIN users ON orders.user_id = users.id ORDER BY created_at DESC").all();
    } else {
      orders = db.prepare("SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC").all(user_id);
    }
    res.json(orders);
  });

  app.patch("/api/orders/:id/status", (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    db.prepare("UPDATE orders SET status = ? WHERE id = ?").run(status, id);
    res.json({ success: true });
  });

  app.post("/api/orders", (req, res) => {
    const { user_id, total, address } = req.body;
    const result = db.prepare("INSERT INTO orders (user_id, total, address) VALUES (?, ?, ?)").run(user_id, total, address);
    res.json({ id: result.lastInsertRowid });
  });

  // Admin Stats API
  app.get("/api/admin/stats", (req, res) => {
    const totalRevenue = db.prepare("SELECT SUM(total) as total FROM orders WHERE status != 'cancelled'").get().total || 0;
    const totalOrders = db.prepare("SELECT COUNT(*) as count FROM orders").get().count;
    
    // Daily sales for last 7 days
    const dailySales = db.prepare(`
      SELECT 
        date(created_at) as date, 
        SUM(total) as total 
      FROM orders 
      WHERE status != 'cancelled' 
      AND created_at >= date('now', '-7 days')
      GROUP BY date(created_at)
      ORDER BY date ASC
    `).all();

    // Status distribution
    const statusStats = db.prepare(`
      SELECT status, COUNT(*) as count 
      FROM orders 
      GROUP BY status
    `).all();

    res.json({
      totalRevenue,
      totalOrders,
      dailySales,
      statusStats
    });
  });

  // Chat API
  app.get("/api/messages/:userId", (req, res) => {
    const { userId } = req.params;
    const messages = db.prepare(`
      SELECT m.*, u.email as sender_email 
      FROM messages m 
      JOIN users u ON m.sender_id = u.id 
      WHERE m.user_id = ? 
      ORDER BY m.created_at ASC
    `).all(userId);
    res.json(messages);
  });

  app.get("/api/admin/chats", (req, res) => {
    const chats = db.prepare(`
      SELECT DISTINCT u.id, u.email, 
      (SELECT content FROM messages WHERE user_id = u.id ORDER BY created_at DESC LIMIT 1) as last_message,
      (SELECT created_at FROM messages WHERE user_id = u.id ORDER BY created_at DESC LIMIT 1) as last_time
      FROM users u
      JOIN messages m ON u.id = m.user_id
      WHERE u.role = 'user'
      ORDER BY last_time DESC
    `).all();
    res.json(chats);
  });

  // Settings API
  app.get("/api/settings", (req, res) => {
    const settings = db.prepare("SELECT * FROM settings").all();
    const settingsMap = settings.reduce((acc: any, s: any) => {
      acc[s.key] = s.value;
      return acc;
    }, {});
    res.json(settingsMap);
  });

  app.patch("/api/settings", (req, res) => {
    const updates = req.body;
    const updateStmt = db.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)");
    const transaction = db.transaction((data) => {
      for (const [key, value] of Object.entries(data)) {
        updateStmt.run(key, value);
      }
    });
    transaction(updates);
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.resolve(__dirname, "dist", "index.html"));
    });
  }

  const server = http.createServer(app);
  const wss = new WebSocketServer({ server });

  const clients = new Map<number, WebSocket>();

  wss.on("connection", (ws) => {
    let userId: number | null = null;

    ws.on("message", (data) => {
      const message = JSON.parse(data.toString());

      if (message.type === "auth") {
        userId = message.userId;
        if (userId) clients.set(userId, ws);
      } else if (message.type === "chat") {
        const { user_id, sender_id, content } = message;
        const result = db.prepare("INSERT INTO messages (user_id, sender_id, content) VALUES (?, ?, ?)").run(user_id, sender_id, content);
        const newMessage = {
          id: result.lastInsertRowid,
          user_id,
          sender_id,
          content,
          created_at: new Date().toISOString(),
          sender_email: db.prepare("SELECT email FROM users WHERE id = ?").get(sender_id).email
        };

        // Broadcast to user and admin
        const userWs = clients.get(user_id);
        if (userWs && userWs.readyState === WebSocket.OPEN) {
          userWs.send(JSON.stringify({ type: "chat", message: newMessage }));
        }

        // Broadcast to all admins
        const admins = db.prepare("SELECT id FROM users WHERE role = 'admin'").all();
        admins.forEach((admin: any) => {
          const adminWs = clients.get(admin.id);
          if (adminWs && adminWs.readyState === WebSocket.OPEN && admin.id !== user_id) {
            adminWs.send(JSON.stringify({ type: "chat", message: newMessage }));
          }
        });
      }
    });

    ws.on("close", () => {
      if (userId) clients.delete(userId);
    });
  });

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
