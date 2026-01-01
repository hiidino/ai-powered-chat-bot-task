import mongoose from "mongoose";

const articleSchema = new mongoose.Schema({
  title: String,
  content: String,
});

articleSchema.index({ title: "text", content: "text" });

export default mongoose.model("Article", articleSchema);
