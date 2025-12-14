import 'dotenv/config';
import express from 'express';

import { connectDB } from "./config/connectionDb.js"; 

import userRouter from './routes/users.js';
import bookRouter from './routes/bookRouter.js';
import adminRouter from './routes/adminRouter.js';
import ordersRouter from './routes/ordersRouter.js';
import reviewsRouter from "./routes/reviewsRouter.js";

const app = express();
app.use(express.json());

const startServer = async () => {
  try {
    await connectDB(); // 🔑 КЛЮЧЕВОЕ МЕСТО

app.use("/users", userRouter);      
app.use("/books", bookRouter);  
app.use('/admin', adminRouter);
app.use("/orders", ordersRouter);
app.use("/reviews", reviewsRouter);

    app.get("/", (req, res) => {
      res.send("Bookstore API running");
    });

    const PORT = process.env.PORT || 3001;
    app.listen(PORT, () =>
      console.log(` Server running on port ${PORT}`)
    );
  } catch (err) {
    console.error(" Startup error:", err);
  }
};

startServer();