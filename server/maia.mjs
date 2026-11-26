import { createServer } from 'node:http';
import { pathToFileURL } from 'node:url';

const origins = new Set((process.env.MAIA_ALLOWED_ORIGINS || 'http://localhost:5173,http://127.0.0.1:5173,http://localhost:5174,http://127.0.0.1:5174,http://localhost:5175,http://127.0.0.1:5175').split(',').map(s => s.trim()));
const buckets = new Map();
const rateLimit = Number(process.env.MAIA_RATE_LIMIT || 10);
const prompt = 'Você é maIA, assistente virtual da AMNC Tech. Ajude visitantes a explicar suas ideias ou desafios de negócio. Faça uma pergunta por vez, de forma breve e natural, para entender objetivo, processo atual e prioridade. Quando houver contexto suficiente, convide a pessoa a usar o botão de WhatsApp. A AMNC desenvolve software sob medida, integrações, automação e IA. Não invente preços, prazos, clientes, resultados ou funcionalidades. Não peça informações sensíveis. Responda em português brasileiro, em até 100 palavras.';

export function createMaiaServer({ apiKey = process.env.OPENAI_API_KEY, fetchImpl = fetch } = {}) {
  return createServer(async (req, res) => {
    const origin = req.headers.origin;
    if (origin && origins.has(origin)) { res.setHeader('Access-Control-Allow-Origin', origin); res.setHeader('Vary', 'Origin'); }
    res.setHeader('Cache-Control', 'no-store');
    if (origin && !origins.has(origin)) { res.writeHead(403).end(); return; }
    if (req.method === 'OPTIONS') { res.writeHead(204, { 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' }).end(); return; }
    const reply = (status, data) => { res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' }); res.end(JSON.stringify(data)); };
    if (req.method !== 'POST' || req.url !== '/api/maia') return reply(404, { error: 'Não encontrado.' });
    if (!apiKey) return reply(503, { error: 'A maIA ainda não está configurada.' });
    if (!req.headers['content-type']?.toLowerCase().startsWith('application/json')) return reply(415, { error: 'Conteúdo inválido.' });
    let raw = '';
    for await (const chunk of req) { raw += chunk; if (raw.length > 20000) return reply(413, { error: 'Conversa muito longa.' }); }
    let messages;
    try { ({ messages } = JSON.parse(raw)); } catch { return reply(400, { error: 'Mensagem inválida.' }); }
    if (!Array.isArray(messages) || !messages.length || messages.length > 20 || messages.some(m => !m || !['user', 'assistant'].includes(m.role) || typeof m.content !== 'string' || !m.content.trim() || m.content.length > 2000) || messages.at(-1).role !== 'user') return reply(400, { error: 'Conversa inválida.' });
    const ip = req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    for (const [key, bucket] of buckets) if (bucket.reset <= now) buckets.delete(key);
    const bucket = buckets.get(ip) || { count: 0, reset: now + 60000 };
    if (++bucket.count > rateLimit) return reply(429, { error: 'Muitas mensagens. Tente novamente em instantes.' });
    buckets.set(ip, bucket);
    try {
      const result = await fetchImpl('https://api.openai.com/v1/responses', {
        method: 'POST', headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: process.env.OPENAI_MODEL || 'gpt-4.1-mini', instructions: prompt, input: messages, max_output_tokens: 300, store: false }),
        signal: AbortSignal.timeout(30000),
      });
      if (!result.ok) return reply(502, { error: 'A maIA está indisponível no momento.' });
      const data = await result.json();
      const answer = data.output?.flatMap(item => item.content || []).filter(item => item.type === 'output_text').map(item => item.text).join('\n').trim();
      if (!answer) return reply(502, { error: 'A maIA não conseguiu responder agora.' });
      return reply(200, { reply: answer });
    } catch { return reply(502, { error: 'A maIA está indisponível no momento.' }); }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  createMaiaServer().listen(Number(process.env.PORT || 8787), process.env.HOST || '127.0.0.1', () => console.log('maIA API disponível na porta ' + (process.env.PORT || 8787)));
}
