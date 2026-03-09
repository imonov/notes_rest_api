import { fileURLToPath } from "node:url";
import { readData, writeData } from "../helpers/fs.js";
import { dirname, join } from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const filePath = join(__dirname, "../data", "notes.json");

// get all notes
export function getAllNotes(req, res) {
    const data = readData(filePath);
    res.send(data);
}

// get note by id
export function getNotesById(req, res) {
    const id = Number(req.params.id);

    const data = readData(filePath);

    const note = data.find((e) => Number(e.id) == id);
    if (!note) {
        res.statusCode = 404;
        res.send({
            message: "note not found",
        });
        return;
    }

    res.send({
        note: note,
    });
}

// create user: title, content, createdAt, updatedAt, userId
export function createNote(req, res) {
    const { title, content, userId } = req.body;
    const data = readData(filePath);

    const now = new Date();
    const newNote = {
        id: data.length === 0 ? 1 : data.at(-1).id + 1,
        title,
        content,
        createdAt: now,
        updatedAt: now,
        userId,
    };

    data.push(newNote);
    writeData(filePath, data);
    res.statusCode = 201;
    res.send({ message: "note created!" });
}

// delete note by id
export function deleteNoteById(req, res) {
    const id = Number(req.params.id);

    const data = readData(filePath);

    const note = data.findIndex((e) => Number(e.id) == id);
    if (note == -1) {
        res.statusCode = 404;
        res.send({
            message: "note not found",
        });
        return;
    }

    data.splice(note, 1);
    writeData(filePath, data);

    res.statusCode = 204;
    res.send({ message: "note deleted" });
}

// update note
export function updateNoteById(req, res) {
    const id = Number(req.params.id);
    const data = readData(filePath);

    const noteIndex = data.findIndex((e) => Number(e.id) == id);
    if (noteIndex == -1) {
        res.statusCode = 404;
        res.send({
            message: "note not found",
        });
        return;
    }

    const { title, content } = req.body;

    data[noteIndex].title = title ?? data[noteIndex].title;
    data[noteIndex].content = content ?? data[noteIndex].content;
    data[noteIndex].updatedAt = new Date();

    writeData(filePath, data);
    res.statusCode = 200;
    res.send({
        message: "note updated",
    });
}

// notes by user

export function getNotesByUser(req, res) {
    const id = Number(req.params.id);
    const userPath = join(__dirname, "../data", "users.json");
    const users = readData(userPath);
    console.log(id);
    const user = users.find((e) => Number(e.id) == id);
    if (!user) {
        res.statusCode = 404;
        res.send({
            message: "user not found",
        });
        return;
    }

    const notes = readData(filePath);
    const result = {
        author: user.name,
        posts: [],
    };

    notes.forEach((e) => {
        if (e.userId == id) {
            result.posts.push(e);
        }
    });

    res.send({ result });
}
