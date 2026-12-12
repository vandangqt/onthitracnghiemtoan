import hk1 from './hk1-exams.js';
import { get, put } from '@vercel/blob';
const pathname=process.env.VERCEL_ENV==='production'?'exams.json':'exams-preview-v2.json';
export async function loadExams(){const f=await get(pathname,{access:'private',useCache:false});if(!f||f.statusCode!==200)return hk1;const data=JSON.parse(await new Response(f.stream).text());if(data?.version===2&&Array.isArray(data.exams))return data.exams;const old=Array.isArray(data)?data.filter(e=>e.id!=='sample-tn-001'):[];return [...old,...hk1.filter(e=>!old.some(x=>x.id===e.id))];}
export async function storeExams(data){await put(pathname,JSON.stringify({version:2,exams:data}),{access:'private',allowOverwrite:true,addRandomSuffix:false,contentType:'application/json'});}
