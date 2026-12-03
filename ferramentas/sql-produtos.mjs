// Gera o SQL que grava no banco (Supabase) os produtos de catalogo-extra.js.
// Uso: node ferramentas/sql-produtos.mjs [ordem-inicial] [ids,separados,por,virgula] > painel/produtos-AAAA-MM-DD.sql
// Com a lista de ids, gera só esses produtos (os outros ficam como estão no banco).
// Novos produtos entram no fim da lista; produtos já existentes têm só os dados trocados (ordem e link continuam iguais).
import {produtosNovos, produtosAtualizados} from '../catalogo-extra.js';

const site = 'conceicao';
let ordem = Number(process.argv[2] ?? 208);
const json = p => {
  // Acentos viram \uXXXX: o arquivo fica só com caracteres simples e não se estraga ao copiar e colar.
  const s = JSON.stringify(p).replace(/[\u007f-￿]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
  if (s.includes('$dados$')) throw new Error('texto proibido em ' + p.id);
  return '$dados$' + s + '$dados$::jsonb';
};
const linhas = ['-- Cole no Supabase (SQL Editor) e clique em Run. Pode rodar de novo sem duplicar nada.', 'begin;'];
const so = process.argv[3] ? new Set(process.argv[3].split(',')) : null;
const quer = p => !so || so.has(p.id);
for (const p of produtosNovos.filter(quer))
  linhas.push(`insert into public.produtos (site, id, ordem, dados) values ('${site}', '${p.id}', ${ordem++}, ${json(p)})\n  on conflict (site, id) do update set dados = excluded.dados;`);
for (const p of produtosAtualizados.filter(quer))
  linhas.push(`update public.produtos set dados = ${json(p)} where site = '${site}' and id = '${p.id}';`);
linhas.push('commit;', `select count(*) as produtos_no_site from public.produtos where site = '${site}';`);
console.log(linhas.join('\n'));
