import { get, put } from '@vercel/blob';
const pathname=process.env.VERCEL_ENV==='production'?'exams.json':'exams-preview-v2.json';
export async function loadExams(){const f=await get(pathname,{access:'private',useCache:false});if(!f||f.statusCode!==200)return [];const data=JSON.parse(await new Response(f.stream).text());return Array.isArray(data)?data:[];}
export async function storeExams(data){await put(pathname,JSON.stringify(data),{access:'private',allowOverwrite:true,addRandomSuffix:false,contentType:'application/json',cacheControlMaxAge:0});}
