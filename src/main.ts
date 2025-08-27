import { qrGen } from "./utils/gen.ts";
import { readFile } from "fs/promises";
import { progressBar } from "./utils/progress.ts";

const jsonString = await readFile("./input.json", "utf8");
const data: String[][] = JSON.parse(jsonString);

const taskLength = data.length;
const percent = 100 / taskLength;
let task = 0;
progressBar.start(100, task, { msg: "init..." });

data.forEach((elm, index) => {
    progressBar.update(task, {
        msg: `generando QR ${index}/${taskLength}`,
    });
    qrGen(String(elm[0]), String(elm[1]));
    task = task + percent;
});
progressBar.update(task, { msg: "Completado" });
progressBar.stop();
