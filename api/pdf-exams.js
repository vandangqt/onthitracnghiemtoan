import { createHash } from 'node:crypto';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { get, list, put } from '@vercel/blob';
import { isTeacher, postOnly, respond } from '../lib/auth.js';

export const config = { api: { bodyParser: false } };

const prefix = process.env.VERCEL_ENV === 'production' ? 'graduation-pdfs/' : 'graduation-pdfs-preview/';
const maxBytes = 4_200_000;
const pdfName = /^([0-9a-f]{64})-([A-Za-z0-9_-]{1,300})\.pdf$/;

function entry(pathname) {
  const name = pathname.slice(prefix.length);
  const match = pdfName.exec(name);
  if (!match) return null;
  return {
    id: 'pdf-' + match[1],
    title: Buffer.from(match[2], 'base64url').toString('utf8'),
    grade: 12,
    category: 'Tốt nghiệp',
    pdfUrl: '/api/pdf-exams?file=' + name
  };
}

async function upload(req, res) {
  if (!postOnly(req, res)) return;
  if (!isTeacher(req)) return respond(res, 403, { error: 'Giáo viên cần đăng nhập' });

  const title = typeof req.query?.title === 'string' && req.query.title.normalize('NFC').trim();
  if (!title || /[\p{Cc}\p{Cf}]/u.test(title) || Buffer.byteLength(title) > 225) {
    return respond(res, 400, { error: 'Tên đề PDF không hợp lệ hoặc quá dài' });
  }
  if (req.headers['content-type'] !== 'application/pdf') {
    return respond(res, 415, { error: 'Vui lòng chọn tệp PDF' });
  }
  if (Number(req.headers['content-length']) > maxBytes) {
    return respond(res, 413, { error: 'Tệp PDF vượt quá 4,2 MB' });
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > maxBytes) return respond(res, 413, { error: 'Tệp PDF vượt quá 4,2 MB' });
    chunks.push(chunk);
  }
  const pdf = Buffer.concat(chunks, size);
  if (pdf.subarray(0, 5).toString('ascii') !== '%PDF-') {
    return respond(res, 400, { error: 'Tệp không có định dạng PDF hợp lệ' });
  }

  const hash = createHash('sha256').update(pdf).digest('hex');
  const existing = await list({ prefix: prefix + hash + '-', limit: 1 });
  if (existing.blobs.length) return respond(res, 200, { exam: entry(existing.blobs[0].pathname), duplicate: true });

  const pathname = prefix + hash + '-' + Buffer.from(title).toString('base64url') + '.pdf';
  await put(pathname, pdf, {
    access: 'private',
    contentType: 'application/pdf',
    addRandomSuffix: false,
    allowOverwrite: true
  });
  respond(res, 201, { exam: entry(pathname), duplicate: false });
}

export default async function handler(req, res) {
  try {
    if (req.method === 'POST') return await upload(req, res);
    if (req.method !== 'GET') return respond(res, 405, { error: 'Method not allowed' });
    const file = req.query?.file;
    if (file !== undefined) {
      if (typeof file !== 'string' || !pdfName.test(file)) return respond(res, 404, { error: 'Không tìm thấy đề PDF' });
      const pdf = await get(prefix + file, { access: 'private', useCache: false });
      if (!pdf || pdf.statusCode !== 200) return respond(res, 404, { error: 'Không tìm thấy đề PDF' });
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', 'inline');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      await pipeline(Readable.fromWeb(pdf.stream), res);
      return;
    }

    const exams = new Map();
    let cursor;
    do {
      const page = await list({ prefix, cursor, limit: 1000 });
      for (const blob of page.blobs) {
        const exam = entry(blob.pathname);
        if (exam && !exams.has(exam.id)) exams.set(exam.id, exam);
      }
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
    respond(res, 200, [...exams.values()].sort((a, b) => a.title.localeCompare(b.title, 'vi', { numeric: true })));
  } catch (failure) {
    console.error('Graduation PDF operation failed', failure);
    if (!res.headersSent) respond(res, 503, { error: 'Kho đề PDF tạm thời chưa sẵn sàng' });
  }
}
