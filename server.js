require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const itemsRouter = require("./routes/items");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/api/items", itemsRouter);

async function startServer() {
  if (!process.env.MONGODB_URI) {
    console.error("❌ MONGODB_URI belum diatur. Salin .env.example menjadi .env.");
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ MongoDB terhubung");
    app.listen(PORT, () => console.log(`🚀 Server: http://localhost:${PORT}`));
  } catch (err) {
    console.error("❌ Gagal koneksi MongoDB:", err.message);
    process.exit(1);
  }
}

startServer();
