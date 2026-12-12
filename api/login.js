import {respond,postOnly,passwordMatches,issueCookie} from '../lib/auth.js';
export default function handler(req,res){if(!postOnly(req,res))return;if(!passwordMatches(req.body?.password))return respond(res,403,{error:'Sai mật khẩu'});issueCookie(res);respond(res,200,true)}
