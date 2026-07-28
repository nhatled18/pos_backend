import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// API endpoints
app.get('/api/status', (req, res) => {
  res.json({
    status: 'online',
    message: 'Backend Node.js / Express đang kết nối thành công!',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/stats', (req, res) => {
  res.json({
    performance: '99.9%',
    usersActive: 1420,
    requestsPerSec: '5.4k',
    systemLoad: '12%'
  });
});

app.get('/api/features', (req, res) => {
  res.json([
    { id: 1, title: 'Hiệu năng đỉnh cao', desc: 'Tối ưu hóa tốc độ phản hồi tính bằng milisecond.' },
    { id: 2, title: 'Bảo mật tuyệt đối', desc: 'Chuẩn mã hóa end-to-end cho mọi giao dịch.' },
    { id: 3, title: 'Trải nghiệm mượt mà', desc: 'Giao diện React tối ưu render và animations.' }
  ]);
});

app.listen(PORT, () => {
  console.log(`🚀 Backend server running at http://localhost:${PORT}`);
});
