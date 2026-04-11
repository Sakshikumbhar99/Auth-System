// import dotenv from "dotenv";

// // ✅ Load .env FIRST (very important)
// dotenv.config();

// import connectDB from "../db/index.js";
// import { app } from "./app.js";

// const PORT = process.env.PORT || 5000;

// const startServer = async () => {
//   try {
//     // ✅ Connect DB first
//     await connectDB();

//     // ✅ Start server
//     app.listen(PORT, () => {
//       console.log(`Server running at http://localhost:${PORT}`);
//     });

//   } catch (error) {
//     console.log("Server start error:", error);
//     process.exit(1);
//   }
// };

// startServer();



import mongoose from "mongoose";

mongoose.set("strictQuery", false);

const connectDB = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGO_URI);

    console.log(`MongoDB Connected: ${connection.connection.host}`);

    return connection;

  } catch (error) {
    console.log("Error connecting to database:", error);
    process.exit(1);
  }
};

export default connectDB;