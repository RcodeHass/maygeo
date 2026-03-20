const express = require("express");
const { Pool } = require("pg");
const cors = require("cors");
const multer = require("multer");
const path = require("path");

const app = express();
app.use(cors());

/* ======================
DATABASE
====================== */

const pool = new Pool({
user: "siguser",
host: "postgres",
database: "sigdb",
password: "sigpassword",
port: 5432
});

/* ======================
MULTER CONFIG
====================== */

const storage = multer.diskStorage({
destination: "./uploads/",
filename: (req, file, cb) => {
    const uniqueName = Date.now() + path.extname(file.originalname);
    cb(null, uniqueName);
}
});

const upload = multer({ storage });

/* ======================
ROUTES
====================== */

// test API
app.get("/api/test", async (req, res) => {
const result = await pool.query("SELECT NOW()");
res.json(result.rows);
});

// upload fichier
app.post("/api/upload", upload.single("file"), async (req, res) => {

try {

    const file = req.file;

    const filePath = "/uploads/" + file.filename;

    await pool.query(
    "INSERT INTO fichiers (nom, chemin, type) VALUES ($1,$2,$3)",
    [file.originalname, filePath, file.mimetype]
    );

    res.json({
    message: "upload réussi",
    file: filePath
    });

} catch (err) {

    console.error(err);
    res.status(500).send("upload error");

}

});

