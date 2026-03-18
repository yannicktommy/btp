import fs from "fs/promises";

export async function moveFile(source, destination) {
    let bool = false
    try {
        await fs.rename(source, destination);
        bool = true
    } catch (err) {
    }

    return bool
}