import hk1 from './hk1-exams.js';
import graduation2026, { graduationBatches } from './graduation-exams.js';
import { get, put } from '@vercel/blob';
const pathname=process.env.VERCEL_ENV==='production'?'exams.json':'exams-preview-v2.json';
function refreshSolutions(list){return list.map(e=>{const fresh=hk1.find(x=>x.id===e.id);if(!fresh||!Array.isArray(e.questions))return e;return {...e,questions:e.questions.map(q=>{const f=fresh.questions.find(x=>x.id===q.id);if(!f)return q;const title=t=>String(t).replace("+0$","$").replace("−","-");if(title(q.title)!==title(f.title))return q;const numeric=v=>Number(String(v).replace(",","."));if(q.section===3&&numeric(q.correctShortAnswer)!==numeric(f.correctShortAnswer))return q;if(q.section===2&&JSON.stringify(q.statements)!==JSON.stringify(f.statements))return q;if(![12,15,19,20,21].includes(fresh.questions.indexOf(f)))return q;return {...q,title:f.title,explanation:f.explanation,...(q.section===3?{correctShortAnswer:f.correctShortAnswer}:{})}})}})}
const currentGraduationBatch = graduationBatches.length;

function addGraduationBatch(exams, appliedBatch) {
  const pending = graduationBatches.slice(appliedBatch).flat();
  if (!pending.length) return exams;
  const existing = new Set(exams.map(exam => exam.id));
  return [...exams, ...pending.filter(exam => !existing.has(exam.id))];
}

export async function loadExams() {
  const file = await get(pathname, { access: 'private', useCache: false });
  if (!file || file.statusCode !== 200) return [...hk1, ...graduation2026];

  const data = JSON.parse(await new Response(file.stream).text());
  if (data?.version === 2 && Array.isArray(data.exams)) {
    const exams = data.revision === 3 ? data.exams : refreshSolutions(data.exams);
    return addGraduationBatch(exams, data.graduationBatch ?? 0);
  }
  const legacy = Array.isArray(data) ? data.filter(exam => exam.id !== 'sample-tn-001') : [];
  const exams = refreshSolutions([...legacy, ...hk1.filter(exam => !legacy.some(old => old.id === exam.id))]);
  return addGraduationBatch(exams, 0);
}

export async function storeExams(exams) {
  await put(pathname, JSON.stringify({
    version: 2,
    revision: 3,
    graduationBatch: currentGraduationBatch,
    exams
  }), {
    access: 'private',
    allowOverwrite: true,
    addRandomSuffix: false,
    contentType: 'application/json'
  });
}
