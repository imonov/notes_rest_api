import { readFileSync, writeFileSync } from "node:fs";

export function getData(filePath) {
    try {
        const data = readFileSync(filePath, "utf-8");
        return data;
    } catch (error) {}
}

export function writeData(filePath, data) {
    try {
        writeFileSync(filePath, JSON.stringify(data, null, 4));
        console.log("data writed");
    } catch (error) {
        console.log("error: data not writed");
        console.log(error);
    }
}
