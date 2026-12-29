const fs = require("fs");
const path = require("path");
const express = require("express");
const { upload, uploadDir } = require("../middleware/uploadMiddleware");

const router = express.Router();

function formatFileRecord(req, filename) {
  const fullPath = path.join(uploadDir, filename);
  const stats = fs.statSync(fullPath);
  const baseUrl = `${req.protocol}://${req.get("host")}`;
  return {
    filename,
    url: `${baseUrl}/uploads/${encodeURIComponent(filename)}`,
    sizeBytes: stats.size,
    uploadedAt: stats.mtime.toISOString(),
  };
}

router.get("/", (req, res, next) => {
  try {
    const entries = fs
      .readdirSync(uploadDir)
      .filter((name) => name !== ".gitkeep" && !name.startsWith("."));

    const files = entries
      .map((filename) => formatFileRecord(req, filename))
      .sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt));

    res.json({
      count: files.length,
      files,
    });
  } catch (err) {
    next(err);
  }
});

router.post("/single", upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "Please select an image file under field 'image'." });
  }
  return res.status(201).json({
    message: "Image uploaded successfully.",
    file: {
      ...formatFileRecord(req, req.file.filename),
      originalName: req.file.originalname,
      mimetype: req.file.mimetype,
    },
  });
});

router.post("/multiple", upload.array("images", 10), (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ message: "Please select at least one image under field 'images'." });
  }
  const uploaded = req.files.map((file) => ({
    ...formatFileRecord(req, file.filename),
    originalName: file.originalname,
    mimetype: file.mimetype,
  }));

  return res.status(201).json({
    message: `${uploaded.length} image(s) uploaded successfully.`,
    files: uploaded,
  });
});

router.delete("/:filename", (req, res, next) => {
  try {
    const safeName = path.basename(req.params.filename);
    if (safeName === ".gitkeep") {
      return res.status(400).json({ message: "Cannot delete .gitkeep" });
    }
    const targetPath = path.join(uploadDir, safeName);
    if (!fs.existsSync(targetPath)) {
      return res.status(404).json({ message: "File not found." });
    }
    fs.unlinkSync(targetPath);
    return res.json({ message: "Image deleted successfully.", filename: safeName });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
