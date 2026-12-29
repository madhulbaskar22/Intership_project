require("dotenv").config();
const express = require("express");
const cors = require("cors");
const multer = require("multer");
const { uploadDir } = require("./middleware/uploadMiddleware");
const uploadRoutes = require("./routes/uploadRoutes");

const app = express();
const PORT = process.env.PORT || 5003;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    status: "ok",
    service: "ImageVault Multer Backend",
    endpoints: {
      list: "GET /api/uploads",
      singleUpload: "POST /api/uploads/single (field: image)",
      multipleUpload: "POST /api/uploads/multiple (field: images)",
      deleteFile: "DELETE /api/uploads/:filename",
    },
  });
});

app.use("/uploads", express.static(uploadDir));
app.use("/api/uploads", uploadRoutes);

app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ message: err.message });
  }
  if (err) {
    return res.status(400).json({ message: err.message || "Upload failed." });
  }
  return res.status(500).json({ message: "Internal server error." });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
