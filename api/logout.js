import {respond,postOnly} from '../lib/auth.js';
export default function handler(req,res){if(!postOnly(req,res))return;res.setHeader('Set-Cookie','session=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0');respond(res,200,true)}
