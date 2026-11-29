import fs from "node:fs";
import path from "node:path";
import type { Img } from "../Player";

/** JPEG · PNG · WebP 파일 머리에서 가로·세로 크기 읽기 (외부 라이브러리 없이) */
function imageSize(buf: Buffer): [number, number] | null {
  if (buf[0] === 0x89 && buf.toString("ascii", 1, 4) === "PNG") return [buf.readUInt32BE(16), buf.readUInt32BE(20)];
  if (buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") {
    const kind = buf.toString("ascii", 12, 16);
    if (kind === "VP8X") return [1 + buf.readUIntLE(24, 3), 1 + buf.readUIntLE(27, 3)];
    if (kind === "VP8 ") return [buf.readUInt16LE(26) & 0x3fff, buf.readUInt16LE(28) & 0x3fff];
    if (kind === "VP8L") {
      const b = buf.readUInt32LE(21);
      return [1 + (b & 0x3fff), 1 + ((b >> 14) & 0x3fff)];
    }
  }
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i < buf.length) {
      if (buf[i] !== 0xff) return null;
      const marker = buf[i + 1];
      const len = buf.readUInt16BE(i + 2);
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker))
        return [buf.readUInt16BE(i + 7), buf.readUInt16BE(i + 5)];
      i += 2 + len;
    }
  }
  return null;
}

let cache: Record<number, Img> | null = null;

/** public/works/ 안의 "번호 + 아무 이름.확장자" 파일을 작품 번호와 연결 (빌드 시점). 예: 14.jpg, 073-magritte.webp */
export function loadImages(): Record<number, Img> {
  if (cache && process.env.NODE_ENV === "production") return cache;
  const dir = path.join(process.cwd(), "public", "works");
  const map: Record<number, Img> = {};
  if (fs.existsSync(dir)) {
    for (const name of fs.readdirSync(dir).sort()) {
      const m = name.match(/^(\d{1,3})(?!\d)/);
      if (!m || !/\.(jpe?g|png|webp)$/i.test(name)) continue;
      const no = Number(m[1]);
      if (no < 1 || no > 85 || map[no]) continue;
      let size: [number, number] | null = null;
      try {
        size = imageSize(fs.readFileSync(path.join(dir, name)));
      } catch {}
      const thumb = fs.existsSync(path.join(process.cwd(), "public", "thumbs", `${no}.jpg`)) ? `/thumbs/${no}.jpg` : undefined;
      map[no] = { src: `/works/${encodeURIComponent(name)}`, thumb, w: size?.[0], h: size?.[1] };
    }
  }
  cache = map;
  return map;
}
