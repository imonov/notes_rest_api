import { readFileSync, writeFileSync } from "node:fs";

export function readData(filePath) {
    try {
        return JSON.parse(readFileSync(filePath, "utf-8"));
    } catch {
        return [];
    }
}

export function writeData(filePath, data) {
    writeFileSync(filePath, JSON.stringify(data, null, 2));
}
