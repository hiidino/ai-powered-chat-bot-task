import mongoose from "mongoose";

const queryLogSchema = new mongoose.Schema({
  query: String,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("QueryLog", queryLogSchema);
