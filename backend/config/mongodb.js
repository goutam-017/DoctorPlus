
import mongoose from "mongoose";

const connectDB = async () => {
    try {
        mongoose.connection.on("connected", () => {
            console.log("Database Connected");
        });

        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: "doctorplus",
            family: 4
        });

    } catch (error) {
        console.error("MongoDB Connection Failed:", error.message);
        throw error;
    }
};

export default connectDB;