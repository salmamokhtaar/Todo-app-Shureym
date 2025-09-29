import express from "express"
import mongoose from "mongoose"
import dotenv from "dotenv"
import cors from "cors"



import  todoRoutes from "./routes/todoRoutes.js"
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";
dotenv.config();

const app=express()

app.use(cors());
app.use(express.json());


//test api
app.get("/", (req,res)=>{
    res.send("API is running....")
})
 

// our apis
// GET /api/todos

// POST /api/todos

// GET /api/todos/:id

// PUT /api/todos/:id

// DELETE /api/todos/:id

app.use("/api/todos", todoRoutes);


// Middleware (must come after routes)
app.use(notFound);
app.use(errorHandler);

// .env ports 
const PORT=process.env.PORT || 8000
const URI=process.env.MONGODB_URI;

mongoose
  .connect(URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () =>
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });

  









