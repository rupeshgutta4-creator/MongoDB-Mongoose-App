const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");

const connectDB = async () => {
    const uri = process.env.MONGO_URI;

    const options = {
        serverSelectionTimeoutMS: 15000,
        family: 4,
    };

    try {
        if (!uri) {
            throw new Error("MONGO_URI is not set.");
        }

        await mongoose.connect(uri, options);
        console.log("MongoDB Connected Successfully");
        return true;
    } catch (error) {
        console.warn("Atlas connection failed, trying local in-memory MongoDB fallback...");

        try {
            const memoryServer = await MongoMemoryServer.create();
            const memoryUri = await memoryServer.getUri();

            await mongoose.connect(memoryUri, options);
            console.log("MongoDB Connected Successfully via in-memory fallback");
            return true;
        } catch (fallbackError) {
            console.error("MongoDB connection failed:", fallbackError.message);
            return false;
        }
    }
};

module.exports = connectDB;