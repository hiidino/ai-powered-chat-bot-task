import express from "express";
import QueryLog from "../models/QueryLog.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const data = await QueryLog.aggregate([
    { $group: { _id: "$query", count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 10 },
  ]);

  res.json(data);
});

export default router;
