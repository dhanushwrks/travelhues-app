#!/usr/bin/env node
/**
 * Puts the place drawings in the public "trip-art" bucket, as WebP, so the app
 * can use them as covers for trips people make. Safe to run again: it replaces
 * the same files.
 *
 * Make the files only (into .trip-art/, not committed):
 *   node scripts/upload-trip-art.mjs
 * Make and upload them, with the API's key file:
 *   node --env-file=../travelhues-api/.env scripts/upload-trip-art.mjs --upload
 *
 * Name places after --upload to send only those: --upload dubai istanbul
 *
 * Addresses: {SUPABASE_URL}/storage/v1/object/public/trip-art/{place}.webp
 * and {place}-wide.webp. "any.webp" suits a place without a drawing.
 */
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";

import sharp from "sharp";

const bucket = "trip-art";
const from = new URL("../public/explore/", import.meta.url);
const to = new URL("../.trip-art/", import.meta.url);

// The banner scene has no sky of its own: the page paints it.
const sky = (width, height) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="#ee9f80"/><stop offset=".8" stop-color="#fbe0bd"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#s)"/></svg>`);

const drawings = (await readdir(from)).filter((name) => name.endsWith(".svg") && !name.startsWith("face-") && !name.startsWith("hero-"));
await mkdir(to, { recursive: true });
const files = await Promise.all(
  drawings.map(async (name) => {
    const any = name === "hero.svg";
    const width = any || name.includes("-wide") ? 1600 : 1200;
    const drawing = await sharp(await readFile(new URL(name, from)), { density: 300 }).resize({ width }).png().toBuffer({ resolveWithObject: true });
    const picture = any ? sharp(sky(width, drawing.info.height)).composite([{ input: drawing.data }]) : sharp(drawing.data);
    const image = await picture.webp({ quality: 86 }).toBuffer();
    const file = `${any ? "any" : name.slice(0, -4)}.webp`;
    await writeFile(new URL(file, to), image);
    return { file, image };
  }),
);
console.log(`Made ${files.length} pictures, ${Math.round(files.reduce((sum, { image }) => sum + image.length, 0) / 1024)} KB, in .trip-art/`);

if (process.argv.includes("--upload")) {
  const { SUPABASE_URL: url, SUPABASE_SECRET_KEY: key } = process.env;
  if (!url || !key) throw new Error("Run with --env-file, so SUPABASE_URL and SUPABASE_SECRET_KEY are set.");
  const call = (path, init) => fetch(`${url}/storage/v1/${path}`, { ...init, headers: { apikey: key, Authorization: `Bearer ${key}`, ...init.headers } });

  const made = await call("bucket", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id: bucket, name: bucket, public: true, file_size_limit: 2 * 1024 * 1024, allowed_mime_types: ["image/webp"] }),
  });
  if (!made.ok) {
    const answer = await made.text();
    if (!/already exists|duplicate/i.test(answer)) throw new Error(`Could not make the bucket: ${answer}`);
  }
  const only = process.argv.slice(process.argv.indexOf("--upload") + 1);
  const chosen = files.filter(({ file }) => !only.length || only.includes(file.replace(/(-wide)?\.webp$/, "")));
  for (const { file, image } of chosen) {
    const sent = await call(`object/${bucket}/${file}`, { method: "POST", headers: { "Content-Type": "image/webp", "Cache-Control": "max-age=86400", "x-upsert": "true" }, body: image });
    if (!sent.ok) throw new Error(`${file} did not upload: ${await sent.text()}`);
  }
  const check = await fetch(`${url}/storage/v1/object/public/${bucket}/krabi.webp`);
  console.log(`Uploaded ${chosen.length} pictures. Public check: ${check.status} ${check.headers.get("content-type")}`);
}
