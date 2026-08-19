import { env } from "cloudflare:workers";

export async function GET(_request:Request,{params}:{params:Promise<{id:string}>}){
  const {id}=await params;const row=await env.DB.prepare("SELECT storage_key storageKey FROM focus_media WHERE id=?").bind(Number(id)).first<{storageKey:string}>();if(!row?.storageKey)return new Response("Not found",{status:404});const object=await env.MEDIA.get(row.storageKey);if(!object)return new Response("Not found",{status:404});const headers=new Headers();object.writeHttpMetadata(headers);headers.set("Cache-Control","private, max-age=3600");return new Response(object.body,{headers});
}
