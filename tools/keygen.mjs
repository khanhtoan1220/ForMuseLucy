import { generateKeyPairSync } from "node:crypto";
import { writeFileSync } from "node:fs";
const { publicKey, privateKey } = generateKeyPairSync("ec", { namedCurve: "P-256" });
writeFileSync(process.argv[2] || "private.pem", privateKey.export({ type: "pkcs8", format: "pem" }));
console.log(publicKey.export({ type: "spki", format: "der" }).toString("base64"));
