import app from "./app.js";
import mongoose from "mongoose";

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(5000, () => {
      console.log("Backend running on http://localhost:5000");
    });
  })
  .catch(console.error);
