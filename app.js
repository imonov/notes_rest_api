import express from "express";
import cors from "cors";

import {
    createUser,
    deleteUserById,
    getAllUsers,
    getUserById,
    updateUserById,
} from "./controllers/user.controller.js";
import {
    createNote,
    deleteNoteById,
    getAllNotes,
    getNotesById,
    getNotesByUser,
    updateNoteById,
} from "./controllers/notes.controller.js";

const app = express();
app.use(express.json());
app.use(cors());
const PORT = 3000;

// user
app.get("/users", getAllUsers); // barcha userlar
app.get("/users/:id", getUserById); // id bo'yicha bitta user
app.post("/users", createUser); // yangi user yaratish
app.delete("/users/:id", deleteUserById); // id bo'yicha userni o'chirish
app.put("/users/:id", updateUserById); // id bo'yicha user ma'lumotlarini o'zgartirish

// // note
app.get("/notes", getAllNotes); // barcha noteslar
app.get("/notes/:id", getNotesById); // id bo'yicha bitta notes
app.get("/notes-by-user-id/:id", getNotesByUser);
app.post("/notes", createNote); // yangi notes yaratish
app.delete("/notes/:id", deleteNoteById); // id bo'yicha notesni o'chirish
app.put("/notes/:id", updateNoteById); // id bo'yicha notes ma'lumotlarini o'zgartirish

app.listen(PORT, () => {
    console.log(`Server running in: http://localhost:${PORT}`);
});
