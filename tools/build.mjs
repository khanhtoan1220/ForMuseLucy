import { readFileSync, writeFileSync, renameSync, existsSync } from "node:fs";
import { createHash, createPrivateKey, sign, createPublicKey, verify } from "node:crypto";
const MAN = process.argv[2] || "v31/manifest.stable.json";
const KEY = process.argv[3] || "private.pem";
const man = JSON.parse(readFileSync(MAN, "utf8"));
for (const [id, b] of Object.entries(man.bundles)) {
  const cur = b.file;
  if (!existsSync(cur)) continue;
  const buf = readFileSync(cur);
  const sha = createHash("sha256").update(buf).digest("hex");
  const next = cur.replace(/\.[0-9a-f]{8}\.bundle\.js$/, `.${sha.slice(0, 8)}.bundle.js`);
  if (next !== cur) renameSync(cur, next);
  b.file = next; b.sha256 = sha; b.bytes = buf.length;
  if (id !== "mvu-zod") delete b.mirrors;
}
const canon = (v) => v === null || typeof v !== "object" ? JSON.stringify(v)
  : Array.isArray(v) ? `[${v.map(canon)}]`
  : `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${canon(v[k])}`)}}`;
const { sig: _old, ...rest } = man;
const key = createPrivateKey(readFileSync(KEY));
man.sig = sign("sha256", Buffer.from(canon(rest)), { key, dsaEncoding: "ieee-p1363" }).toString("base64");
const ok = verify("sha256", Buffer.from(canon(rest)), { key: createPublicKey(key), dsaEncoding: "ieee-p1363" }, Buffer.from(man.sig, "base64"));
if (!ok) throw new Error("sig verify failed");
writeFileSync(MAN, JSON.stringify(man, null, 2));
console.log("OK", MAN, man.bundles["panel-core"]?.file, man.bundles["boot"]?.file, man.bundles["phone-ui"]?.file);
