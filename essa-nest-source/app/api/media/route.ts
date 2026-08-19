import { env } from "cloudflare:workers";

const create=`CREATE TABLE IF NOT EXISTS focus_media (id INTEGER PRIMARY KEY AUTOINCREMENT, type TEXT NOT NULL, content TEXT NOT NULL DEFAULT '', label TEXT NOT NULL DEFAULT '', storage_key TEXT, created_at TEXT NOT NULL)`;

export async function POST(request:Request){
  try{await env.DB.prepare(create).run();const form=await request.formData();const text=String(form.get("text")??"").trim();const file=form.get("file");
    if(file instanceof File&&file.size>0){if(file.size>25*1024*1024)return Response.json({error:"Keep uploads under 25 MB"},{status:400});const isImage=file.type.startsWith("image/"),isVideo=file.type.startsWith("video/");if(!isImage&&!isVideo)return Response.json({error:"Use an image or video"},{status:400});const key=`focus/${crypto.randomUUID()}`;await env.MEDIA.put(key,file.stream(),{httpMetadata:{contentType:file.type}});const result=await env.DB.prepare("INSERT INTO focus_media(type,content,label,storage_key,created_at) VALUES(?,?,?,?,?) RETURNING id,type,content,label").bind(isImage?"image":"video","",file.name,key,"Today").first();return Response.json(result,{status:201});}
    if(!text)return Response.json({error:"Add a cue or choose a file"},{status:400});const result=await env.DB.prepare("INSERT INTO focus_media(type,content,label,created_at) VALUES(?,?,?,?) RETURNING id,type,content,label").bind("text",text,"Personal cue","Today").first();return Response.json(result,{status:201});
  }catch{return Response.json({error:"Upload failed"},{status:500})}
}
