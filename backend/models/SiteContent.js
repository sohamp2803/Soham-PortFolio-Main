import mongoose from "mongoose";

// A single flexible document that holds ALL editable portfolio content.
// Keeps the UI untouched while letting you add/remove items from the admin panel.
const siteContentSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      enum: [
        "hero",
        "nav",
        "marquee",
        "devIcons",
        "skills",
        "projects",
        "contact",
        "social",
        "about",
      ],
    },
    data: { type: mongoose.Schema.Types.Mixed, required: true },
  },
  { timestamps: true },
);

export default mongoose.model("SiteContent", siteContentSchema);
