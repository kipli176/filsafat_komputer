import fs from "node:fs";
import path from "node:path";

const [directory, expectedText] = process.argv.slice(2);
const expected = Number(expectedText);

if (!directory || !Number.isInteger(expected) || expected < 1) {
  console.error("Usage: node validate-audio.mjs <audio-directory> <expected-count>");
  process.exit(2);
}

const failures = [];
for (let index = 1; index <= expected; index += 1) {
  const name = `slide-${String(index).padStart(2, "0")}.wav`;
  const file = path.join(directory, name);
  if (!fs.existsSync(file)) {
    failures.push(`${name}: missing`);
    continue;
  }

  const bytes = fs.readFileSync(file);
  const validHeader = bytes.length >= 44
    && bytes.toString("ascii", 0, 4) === "RIFF"
    && bytes.toString("ascii", 8, 12) === "WAVE";
  if (!validHeader) {
    failures.push(`${name}: invalid WAV header`);
    continue;
  }

  const byteRate = bytes.readUInt32LE(28);
  const dataOffset = bytes.indexOf(Buffer.from("data"));
  if (!byteRate || dataOffset < 0 || dataOffset + 8 > bytes.length) {
    failures.push(`${name}: incomplete WAV metadata`);
    continue;
  }

  const dataSize = bytes.readUInt32LE(dataOffset + 4);
  const duration = dataSize / byteRate;
  if (duration < 1 || duration > 600) failures.push(`${name}: implausible duration ${duration.toFixed(2)}s`);
  else console.log(`${name}: valid WAV, ${duration.toFixed(2)}s`);
}

const canonical = new Set(Array.from({ length: expected }, (_, i) => `slide-${String(i + 1).padStart(2, "0")}.wav`));
for (const name of fs.readdirSync(directory).filter((item) => /^slide-\d+\.wav$/i.test(item))) {
  if (!canonical.has(name)) failures.push(`${name}: unexpected or noncanonical filename`);
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log(`Audio set complete: ${expected} files.`);
