import mongoose from "mongoose";

const conversationSchema = new mongoose.Schema({
  sessionId: String,
  messages: [
    {
      role: String,
      content: String,
    },
  ],
});

export default mongoose.model("Conversation", conversationSchema);
