const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = 5000;

const uploadsDirectory = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadsDirectory)) {
  fs.mkdirSync(uploadsDirectory);
}

const storage = multer.diskStorage({
  destination: function (request, file, callback) {
    callback(null, uploadsDirectory);
  },

  filename: function (request, file, callback) {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    callback(null, uniqueName);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 50 * 1024 * 1024,
  },
  fileFilter: function (request, file, callback) {
    if (file.mimetype === "application/pdf") {
      callback(null, true);
    } else {
      callback(new Error("Only PDF files are allowed."));
    }
  },
});

app.use(cors());
app.use(express.json());

app.get("/", function (request, response) {
  response.json({
    message: "PDF Size Reducer API is running.",
  });
});

app.post(
  "/api/upload",
  upload.single("pdf"),
  function (request, response) {
    if (!request.file) {
      return response.status(400).json({
        message: "Please upload a PDF file.",
      });
    }

    response.json({
      message: "PDF uploaded successfully.",
      file: {
        name: request.file.originalname,
        savedName: request.file.filename,
        size: request.file.size,
      },
    });
  }
);

app.use(function (error, request, response, next) {
  response.status(400).json({
    message: error.message,
  });
});

app.listen(PORT, function () {
  console.log(`Server running at http://localhost:${PORT}`);
});