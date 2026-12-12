import {respond,isTeacher} from '../lib/auth.js';
export default function handler(req,res){if(req.method!=='GET')return respond(res,405,{error:'Method not allowed'});respond(res,200,isTeacher(req))}
