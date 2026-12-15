/* Add DROP episodes to the `dropPage` document from a folder of files named
 * by number: drop5.jpg is drop 5's poster, drop5.mp4 its video. Either can be
 * missing (a poster alone, or a video whose frame stands in for the poster).
 *
 *   npm run seed:drops -- ~/Downloads/drop
 *   npm run seed:drops -- ~/Downloads/drop --dry
 *
 * Videos go to Mux (recorded as `mux.videoAsset`, like the shorts import) and
 * posters to Sanity. Resumable and additive: a drop that already has a video
 * or poster keeps it, so rerun it after adding files for more drops. Needs
 * MUX_TOKEN_ID, MUX_TOKEN_SECRET, SANITY_WRITE_TOKEN and
 * PUBLIC_SANITY_PROJECT_ID in .env. */
import { readFileSync, readdirSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";

import { createClient } from "@sanity/client";

const { MUX_TOKEN_ID, MUX_TOKEN_SECRET, SANITY_WRITE_TOKEN, PUBLIC_SANITY_PROJECT_ID } =
  process.env;
if (!MUX_TOKEN_ID || !MUX_TOKEN_SECRET || !SANITY_WRITE_TOKEN || !PUBLIC_SANITY_PROJECT_ID)
  throw new Error(
    "Set MUX_TOKEN_ID, MUX_TOKEN_SECRET, SANITY_WRITE_TOKEN and PUBLIC_SANITY_PROJECT_ID in .env",
  );

const dirArg = process.argv[2];
if (!dirArg || dirArg.startsWith("--")) throw new Error("Pass the drop folder as the first argument");
const DIR = resolve(dirArg.replace(/^~/, homedir()));
const DRY = process.argv.includes("--dry");
const VIDEO_QUALITY = process.env.MUX_VIDEO_QUALITY ?? "basic";

const sanity = createClient({
  projectId: PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2026-09-01",
  token: SANITY_WRITE_TOKEN,
  useCdn: false,
});

/* ---- Mux ------------------------------------------------------------------ */

const MUX_AUTH = "Basic " + Buffer.from(`${MUX_TOKEN_ID}:${MUX_TOKEN_SECRET}`).toString("base64");

async function mux<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`https://api.mux.com${path}`, {
    ...init,
    headers: { Authorization: MUX_AUTH, "Content-Type": "application/json", ...init.headers },
  });
  if (!res.ok)
    throw new Error(`Mux ${init.method ?? "GET"} ${path}: ${res.status} ${await res.text()}`);
  return ((await res.json()) as { data: T }).data;
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

interface MuxAsset {
  id: string;
  status: "preparing" | "ready" | "errored";
  playback_ids?: { id: string; policy: string }[];
  errors?: { messages?: string[] };
}

async function uploadToMux(file: string, passthrough: string) {
  const upload = await mux<{ id: string; url: string }>("/video/v1/uploads", {
    method: "POST",
    body: JSON.stringify({
      cors_origin: "*",
      new_asset_settings: {
        playback_policy: ["public"],
        video_quality: VIDEO_QUALITY,
        max_resolution_tier: "1080p",
        passthrough,
      },
    }),
  });
  const put = await fetch(upload.url, {
    method: "PUT",
    body: readFileSync(file),
    headers: { "Content-Type": "video/mp4" },
  });
  if (!put.ok) throw new Error(`Upload of ${file} failed: ${put.status}`);

  let assetId: string | undefined;
  for (let i = 0; !assetId; i++) {
    if (i > 60) throw new Error(`Mux never created an asset for ${file}`);
    await wait(2000);
    assetId = (await mux<{ asset_id?: string }>(`/video/v1/uploads/${upload.id}`)).asset_id;
  }
  for (let i = 0; ; i++) {
    const asset = await mux<MuxAsset>(`/video/v1/assets/${assetId}`);
    if (asset.status === "ready") return { asset, uploadId: upload.id };
    if (asset.status === "errored")
      throw new Error(`Mux couldn't process ${file}: ${asset.errors?.messages?.join("; ")}`);
    if (i > 150) throw new Error(`Mux is still processing ${file} after 10 minutes`);
    await wait(4000);
  }
}

/* ---- Run ------------------------------------------------------------------ */

const found = new Map<number, { jpg?: string; mp4?: string }>();
for (const f of readdirSync(DIR)) {
  const m = f.match(/^drop0*(\d+)\.(jpe?g|png|mp4)$/i);
  if (!m) continue;
  const n = Number(m[1]);
  const entry = found.get(n) ?? {};
  if (m[2].toLowerCase() === "mp4") entry.mp4 = join(DIR, f);
  else entry.jpg = join(DIR, f);
  found.set(n, entry);
}
if (!found.size) throw new Error(`No dropN.jpg / dropN.mp4 files in ${DIR}`);

interface DropItem {
  _key: string;
  _type: "drop";
  number: number;
  image?: unknown;
  video?: unknown;
}
const existing =
  (await sanity.fetch<DropItem[] | null>(`*[_id == "dropPage"][0].drops`)) ?? [];
const byNumber = new Map(existing.map((d) => [d.number, d]));

if (!DRY) await sanity.createIfNotExists({ _id: "dropPage", _type: "dropPage" });
if (!DRY)
  await sanity.createIfNotExists({
    _id: "secrets.mux",
    _type: "mux.apiKey",
    token: MUX_TOKEN_ID,
    secretKey: MUX_TOKEN_SECRET,
    enableSignedUrls: false,
    signingKeyId: "",
    signingKeyPrivate: "",
    drmConfigId: "",
  });

for (const [n, files] of [...found].sort((a, b) => b[0] - a[0])) {
  const drop: DropItem = byNumber.get(n) ?? { _key: `drop${n}`, _type: "drop", number: n };
  const todo = [
    files.jpg && !drop.image && "poster",
    files.mp4 && !drop.video && "video",
  ].filter(Boolean);
  if (!todo.length) {
    console.log(`  · DROP ${n}: up to date`);
    continue;
  }
  if (DRY) {
    console.log(`  would add DROP ${n}: ${todo.join(" + ")}`);
    continue;
  }

  if (files.jpg && !drop.image) {
    const asset = await sanity.assets.upload("image", readFileSync(files.jpg), {
      filename: `drop${n}.jpg`,
    });
    drop.image = {
      _type: "figure",
      asset: { _type: "reference", _ref: asset._id },
      alt: `DROP ${n}`,
    };
  }
  if (files.mp4 && !drop.video) {
    console.log(`  … DROP ${n}: uploading the video to Mux`);
    const assetDocId = `mux-drop-${n}`;
    const { asset, uploadId } = await uploadToMux(files.mp4, assetDocId);
    const playbackId = asset.playback_ids?.find((p) => p.policy === "public")?.id;
    if (!playbackId) throw new Error(`No public playback ID for DROP ${n}`);
    await sanity.createOrReplace({
      _id: assetDocId,
      _type: "mux.videoAsset",
      assetId: asset.id,
      playbackId,
      uploadId,
      status: asset.status,
      filename: `drop${n}.mp4`,
      data: asset,
    });
    drop.video = {
      _type: "mux.video",
      asset: { _type: "reference", _weak: true, _ref: assetDocId },
    };
  }

  // Saved after each drop, so a failure part-way keeps what's done.
  byNumber.set(n, drop);
  const drops = [...byNumber.values()].sort((a, b) => b.number - a.number);
  await sanity.patch("dropPage").set({ drops }).commit();
  console.log(`  ✓ DROP ${n}: ${todo.join(" + ")}`);
}
