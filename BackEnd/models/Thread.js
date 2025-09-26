import mongoose from 'mongoose';

// In models, We generally define only a single schema in one file but here there is no bigger role of individual messages apart from being part of a thread, so we can create threadSchema and messageSchema in this single file
const MessageSchema  = new mongoose.Schema({
    role:{
        type: String,
        enum: ["user", "assistant"],
        required: true
    },
    content:{
        type: String,
        required: true
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
});

const ThreadSchema = new mongoose.Schema({
    threadId: {
        type: String,
        required: true,
        unique: true
    },
    title: {
        type: String,
        default: "New Chat"
    },
    messages: [MessageSchema],
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    } 
});

export default mongoose.model("Thread", ThreadSchema);

