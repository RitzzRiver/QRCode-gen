import QRCode from "qrcode";
import { saveImg } from "./saveImage.ts";

export async function qrGen(link: string, fileName: string) {
    try {
        const bfr: Buffer = await QRCode.toBuffer(link, { type: "png" });
        await saveImg(bfr, fileName);
    } catch (err) {
        throw new Error(String(err));
    }
}
