import { Jimp } from "jimp";

export async function saveImg(buffer: Buffer, name: string) {
    const img = await Jimp.read(buffer);

    img.resize({ h: 900, w: 900 });

    img.write(`./export/${name}.png`);
}
