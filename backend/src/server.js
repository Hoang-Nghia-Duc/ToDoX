import express from 'express';
import dotenv from 'dotenv';
import dns from 'dns';
import cors from 'cors';

import tasksRouter from './routes/tasksRouters.js';
import { connectDB } from './config/db.js';

// 1️⃣ Load environment variables trước
dotenv.config();

// 2️⃣ DNS config (nếu thật sự cần)
dns.setServers(['8.8.8.8', '8.8.4.4']);

// 3️⃣ Tạo app
const app = express();

// 4️⃣ Middleware
app.use(express.json());
app.use(cors({
  origin: 'http://localhost:5173', // Thay đổi nếu frontend chạy ở địa chỉ khác
}));


// 5️⃣ Routes
app.use('/api/tasks', tasksRouter);

// 6️⃣ Connect DB rồi mới start server
const PORT = process.env.PORT || 5001;

//kết nối DB trước rồi mới start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server đang chạy on port ${PORT}`);
  });
});