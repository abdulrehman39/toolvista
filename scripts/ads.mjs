import {writeFileSync,rmSync} from "node:fs";
import nextEnv from "@next/env";
nextEnv.loadEnvConfig(process.cwd());
const id = process.env.NEXT_PUBLIC_ADSENSE_ID;
const target = 'out/ads.txt';
rmSync(target,{force:true});
if(id && /^ca-pub-(?!0{16}$)\d{16}$/.test(id)) {
  writeFileSync(target, 'google.com, '+id.slice(3)+', DIRECT, f08c47fec0942fa0\n');
} else if(id || process.env.NEXT_PUBLIC_ADS_ENABLED==="true") {
  throw Error("Set NEXT_PUBLIC_ADSENSE_ID to your real ca-pub- ID.");
}
