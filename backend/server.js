import express from "express";
import multer from "multer";
import { spawn } from "child_process";
import path from "path";
import cors from "cors";
import fs from "fs";

const app = express();
app.use(cors());
app.use(express.json());

const uploadFolder = "uploads";
if (!fs.existsSync(uploadFolder)) fs.mkdirSync(uploadFolder);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadFolder),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

app.post("/upload-video", upload.single("video"), (req, res) => {
  const videoPath = path.resolve(req.file.path);
  console.log("📹 Video received:", videoPath);

  const python = spawn("python", ["model_predict.py", videoPath]);

  let output = "";
  let errorOutput = "";

  python.stdout.on("data", (data) => (output += data.toString()));
  python.stderr.on("data", (data) => (errorOutput += data.toString()));

  python.on("close", (code) => {
    console.log(`✅ Python finished with code ${code}`);
    if (code === 0 && output.trim() !== "") {
      try {
        const parsed = eval("(" + output.trim() + ")"); // Safe-ish for dict-like print
        res.json(parsed);
      } catch (e) {
        res.json({ result: output.trim() });
      }
    } else {
      res.status(500).json({ error: "Prediction failed", details: errorOutput });
    }
  });
});

app.listen(5000, () => console.log("🚀 Server running on port 5000"));
