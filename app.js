import express from "express";
import cors from "cors";

import {} from "./controllers/user.controller.js";
import {} from "./controllers/notes.controller.js";

const app = express();
app.use(express.json());
app.use(cors());
const PORT = 3000;

// user
app.get("/users"); // barcha userlar
app.get("/users/:id"); // id bo'yicha bitta user
app.post("/users"); // yangi user yaratish
app.delete("/users/:id"); // id bo'yicha userni o'chirish
app.put("/users/:id"); // id bo'yicha user ma'lumotlarini o'zgartirish

// note
app.get("/notes"); // barcha noteslar
app.get("/notes/:id"); // id bo'yicha bitta notes
app.post("/notes"); // yangi notes yaratish
app.delete("/notes/:id"); // id bo'yicha notesni o'chirish
app.put("/notes/:id"); // id bo'yicha notes ma'lumotlarini o'zgartirish

app.listen(PORT, () => {
    console.log(`Server running in: http://localhost:${PORT}`);
});
