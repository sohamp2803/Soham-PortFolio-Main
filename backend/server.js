import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import contentRoutes from "./routes/contentRoutes.js";
import seedRoutes from "./routes/seedRoutes.js";
import Admin from "./models/Admin.js";
import SiteContent from "./models/SiteContent.js";
import defaultContent from "./seed/defaultContent.js";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: true,
    credentials: true,
  }),
);

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/content", contentRoutes);
app.use("/api/admin", seedRoutes);

app.get("/", (req, res) => {
  res.send("Portfolio CMS API is running!");
});

// 404 handler (Express 5 does not accept next in some contexts)
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

const startServer = async () => {
  try {
    await connectDB();

    // Auto-create first admin
    const adminCount = await Admin.countDocuments();
    if (adminCount === 0 && process.env.DEFAULT_ADMIN_USERNAME) {
      await Admin.create({
        username: process.env.DEFAULT_ADMIN_USERNAME,
        email: process.env.DEFAULT_ADMIN_EMAIL,
        password: process.env.DEFAULT_ADMIN_PASSWORD,
      });
      console.log(
        "Default admin created →",
        process.env.DEFAULT_ADMIN_USERNAME,
      );
    }

    // Auto-seed default portfolio content if DB is empty
    const contentCount = await SiteContent.countDocuments();
    if (contentCount === 0) {
      await SiteContent.insertMany(defaultContent);
      console.log("Default portfolio content seeded into MongoDB");
    }

    app.listen(process.env.PORT || 5000, () => {
      console.log("Server running on port 5000");
    });
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
};

startServer();
