import { fileURLToPath } from "node:url";
import { readData, writeData } from "../helpers/fs.js";
import { dirname, join } from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const filePath = join(__dirname, "../data", "users.json");

// get all users
export function getAllUsers(req, res) {
    const data = readData(filePath);
    res.send(data);
}

// get user by id
export function getUserById(req, res) {
    const id = Number(req.params.id);

    const data = readData(filePath);

    const user = data.find((e) => Number(e.id) == id);
    if (!user) {
        res.statusCode = 404;
        res.send({
            message: "user not found",
        });
        return;
    }

    res.send({
        user,
    });
}

// create user: id, name, email,
export function createUser(req, res) {
    const { name, email } = req.body;
    const data = readData(filePath);

    const check = data.find((e) => e.email === email);
    if (check) {
        res.statusCode = 409;
        return res.send({
            message: "email already used",
        });
    }

    const newUser = {
        id: data.length === 0 ? 1 : data.at(-1).id + 1,
        name,
        email,
    };

    data.push(newUser);
    writeData(filePath, data);
    res.statusCode = 201;
    res.send({ message: "user created!" });
}

// delete user by id
export function deleteUserById(req, res) {
    const id = Number(req.params.id);

    const data = readData(filePath);

    const user = data.findIndex((e) => Number(e.id) == id);
    if (user == -1) {
        res.statusCode = 404;
        res.send({
            message: "user not found",
        });
        return;
    }

    data.splice(user, 1);
    writeData(filePath, data);
}
