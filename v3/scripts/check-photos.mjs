// Debug helper: shows what date info Cloudinary has for your photos. Run: node scripts/check-photos.mjs
import fs from "node:fs"
const env = Object.fromEntries(fs.readFileSync(".env.local","utf8").split("\n").filter(l=>l.includes("=")&&!l.startsWith("#")).map(l=>{const i=l.indexOf("=");return [l.slice(0,i).trim(), l.slice(i+1).trim().replace(/^"|"$/g,"")]}))
const cloud=env.CLOUDINARY_CLOUD_NAME, folder=env.CLOUDINARY_FOLDER||"qetsia-photos"
const auth=Buffer.from(`${env.CLOUDINARY_API_KEY}:${env.CLOUDINARY_API_SECRET}`).toString("base64")
const res=await fetch(`https://api.cloudinary.com/v1_1/${cloud}/resources/search`,{method:"POST",headers:{Authorization:`Basic ${auth}`,"Content-Type":"application/json"},body:JSON.stringify({expression:`(asset_folder="${folder}" OR folder="${folder}") AND resource_type:image`,max_results:5,with_field:["context","image_metadata"]})})
console.log("status",res.status)
const d=await res.json()
if(d.error) console.log(d.error)
for(const r of d.resources??[]) console.log(r.format, r.created_at, "meta keys:", r.image_metadata?Object.keys(r.image_metadata).slice(0,40).join(","):"NONE", "| date:", r.image_metadata?.DateTimeOriginal, r.image_metadata?.CreateDate, "| context:", JSON.stringify(r.context))
