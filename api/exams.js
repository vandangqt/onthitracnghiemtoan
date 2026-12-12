import {respond} from '../lib/auth.js';import {loadExams} from '../lib/store.js';
export default async function handler(req,res){if(req.method!=='GET')return respond(res,405,{error:'Method not allowed'});try{respond(res,200,await loadExams())}catch(e){console.error('Read exams failed',e);respond(res,503,{error:'Không đọc được kho đề'})}}
