import express from 'express';
import cors from 'cors';
import "dotenv/config" ;
import connectDB from './config/db.js';
import resumeRouter from './routes/resumeRoutes.js';
import aiRouter from './routes/aiRoutes.js';
import userRouter from './routes/userRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

await connectDB();
app.use(cors());
app.use(express.json());

// Routes

app.get('/', (req, res) => {res.send('Hello World!');
});
app.use('/api/users', userRouter);
app.use("/api/resumes",resumeRouter);
app.use("/api/ai",aiRouter);

app.listen(PORT, async () => {
    console.log(`Server is running on port ${PORT}`);
});
