// PNG helpers used for capture validation and self-checks.
import { createHash } from "node:crypto";
import { CAPTURE_HEIGHT, CAPTURE_WIDTH, MIN_PNG_BYTES } from "./cli.mjs";

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

/**
 * Read width/height from a PNG IHDR chunk without decoding the image.
 * Returns null when the buffer is not a valid PNG header.
 */
export function parsePngSize(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 24) return null;
  if (!buffer.subarray(0, 8).equals(PNG_SIGNATURE)) return null;
  if (buffer.toString("ascii", 12, 16) !== "IHDR") return null;
  const width = buffer.readUInt32BE(16);
  const height = buffer.readUInt32BE(20);
  if (!width || !height) return null;
  return { width, height };
}

export function sha256(buffer) {
  return createHash("sha256").update(buffer).digest("hex");
}

/**
 * Validate a captured PNG: parseable, 1920×1080 and large enough to be a real
 * stage frame (blank/transparent captures compress far below MIN_PNG_BYTES).
 */
export function validateCapturePng(buffer) {
  const bytes = Buffer.isBuffer(buffer) ? buffer.length : 0;
  const size = parsePngSize(buffer);
  if (!size) return { ok: false, error: "不是有效 PNG（缺少 IHDR）", bytes, width: null, height: null };
  if (size.width !== CAPTURE_WIDTH || size.height !== CAPTURE_HEIGHT) {
    return { ok: false, error: `尺寸 ${size.width}×${size.height} 不是 ${CAPTURE_WIDTH}×${CAPTURE_HEIGHT}`, bytes, width: size.width, height: size.height };
  }
  if (bytes <= MIN_PNG_BYTES) {
    return { ok: false, error: `PNG 只有 ${bytes} 字节（需 > ${MIN_PNG_BYTES}）`, bytes, width: size.width, height: size.height };
  }
  return { ok: true, error: null, bytes, width: size.width, height: size.height };
}

export function isJpeg(buffer) {
  return Buffer.isBuffer(buffer) && buffer.length > 4 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[buffer.length - 2] === 0xff && buffer[buffer.length - 1] === 0xd9;
}
