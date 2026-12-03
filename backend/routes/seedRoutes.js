import express from "express";
import SiteContent from "../models/SiteContent.js";
import { protect } from "../middleware/auth.js";
import defaultContent from "../seed/defaultContent.js";

const router = express.Router();

// Protected: (re)insert the default content into DB
router.post("/seed", protect, async (req, res) => {
  try {
    for (const item of defaultContent) {
      await SiteContent.findOneAndUpdate(
        { key: item.key },
        { key: item.key, data: item.data },
        { upsert: true, setDefaultsOnInsert: true },
      );
    }
    res.json({ message: "Default content seeded" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
