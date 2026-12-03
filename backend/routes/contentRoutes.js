import express from "express";
import SiteContent from "../models/SiteContent.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// Public: get all site content
router.get("/", async (req, res) => {
  try {
    const docs = await SiteContent.find();
    res.json(docs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Public: get one section
router.get("/:key", async (req, res) => {
  try {
    const doc = await SiteContent.findOne({ key: req.params.key });
    if (!doc) return res.status(404).json({ message: "Section not found" });
    res.json(doc);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Protected: create/update a section
router.put("/:key", protect, async (req, res) => {
  try {
    const { key } = req.params;
    const doc = await SiteContent.findOneAndUpdate(
      { key },
      { key, data: req.body },
      { new: true, upsert: true, setDefaultsOnInsert: true },
    );
    res.json(doc);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Protected: delete a section
router.delete("/:key", protect, async (req, res) => {
  try {
    await SiteContent.findOneAndDelete({ key: req.params.key });
    res.json({ message: "Section deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
