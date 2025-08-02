import mongoose from "mongoose";

const dbConnect = async () => {
  if (mongoose.connection.readyState >= 1) return;

  try {
    await mongoose.connect(process.env.DB_URL!);
  } catch (err) {
    console.log(err);
    throw new Error("Could not connect to MongoDB");
  }
};

export default dbConnect;
