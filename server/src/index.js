import dotenv from "dotenv";
dotenv.config();


import connectDB from "./db/index.js";
import app from "./app.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    console.log("ENV CHECK:", process.env.MONGO_URI);

    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });

  } catch (error) {
    console.log("Server start error:", error);
  }
};

startServer();