// ===== INFJ心情小站 · 后端服务 =====
// 使用 Node.js + Express，数据存储在 JSON 文件中（轻量方案）

const express = require('express');
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = parseInt(process.env.PORT) || 3000;
const DATA_FILE = path.join(__dirname, 'data', 'messages.json');

// 确保数据目录存在
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([]));
}

// 中间件
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

// 读取数据
function readMessages() {
  const data = fs.readFileSync(DATA_FILE, 'utf-8');
  return JSON.parse(data);
}

// 写入数据
function writeMessages(messages) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(messages, null, 2));
}

// ===== API 路由 =====

// 获取所有消息（最新在前）
app.get('/api/messages', (req, res) => {
  const messages = readMessages();
  res.json(messages.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
});

// 投递新消息
app.post('/api/messages', (req, res) => {
  const { content } = req.body;

  if (!content || content.trim().length === 0) {
    return res.status(400).json({ error: '内容不能为空' });
  }
  if (content.length > 500) {
    return res.status(400).json({ error: '最多500字' });
  }

  const messages = readMessages();
  const newMsg = {
    id: uuidv4(),
    content: content.trim(),
    createdAt: new Date().toISOString(),
    hugs: 0
  };

  messages.push(newMsg);
  writeMessages(messages);
  res.status(201).json(newMsg);
});

// 抱一下（+1）
app.post('/api/messages/:id/hug', (req, res) => {
  const messages = readMessages();
  const msg = messages.find(m => m.id === req.params.id);

  if (!msg) {
    return res.status(404).json({ error: '消息不存在' });
  }

  msg.hugs = (msg.hugs || 0) + 1;
  writeMessages(messages);
  res.json(msg);
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`\n  🌙 INFJ心情小站已启动`);
  console.log(`  📍 访问地址：http://localhost:${PORT}`);
  console.log(`  💌 树洞API：http://localhost:${PORT}/api/messages\n`);
});
