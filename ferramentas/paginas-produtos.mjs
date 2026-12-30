// Gera uma página leve por produto (p/<id>.html) e o sitemap.xml.
// Para que serve: o link compartilhado no WhatsApp/Instagram mostra a FOTO e o NOME da peça,
// e o Google consegue encontrar cada produto. Pessoas são levadas na hora para a página completa do site.
// Uso: node ferramentas/paginas-produtos.mjs   (rode de novo sempre que entrar produto novo)
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const {products, categories} = await import(path.join(raiz, 'catalogo.js'));
const {produtosLoja} = await import(path.join(raiz, 'catalogo-loja.js'));
const {loja} = await import(path.join(raiz, 'config.js'));
const {paginaDaVariante} = await import(path.join(raiz, 'loja/regras.js'));
const base = loja.canonico; // termina com "/"
const idsLoja = new Set(produtosLoja.map(p => p.id));
const vitrine = products.filter(p => (p.vitrine ?? idsLoja.has(p.id)) && !p.demo && /^[\w-]{1,80}$/.test(p.id));
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const cat = id => categories.find(c => c.id === id)?.name || '';
const resumo = t => { const s = String(t || '').replace(/\s+/g, ' ').trim(); return s.length > 155 ? s.slice(0, 152).replace(/\s+\S*$/, '') + '…' : s; };
const whats = loja.whatsapp;

const pasta = path.join(raiz, 'p');
fs.rmSync(pasta, {recursive: true, force: true});
fs.mkdirSync(pasta);

let extras = 0;
for (const p of vitrine) for (const v of p.variants) {
  // Uma página por produto e mais uma para cada opção com foto diferente (o link do pedido mostra a foto escolhida).
  const arquivo = paginaDaVariante(p, v), principal = v === p.variants[0];
  if (!principal && arquivo === p.id + '.html') continue;
  if (!principal) extras++;
  const foto = base + v.image;
  const url = base + 'p/' + p.id + '.html';
  const destino = '../#/produto/' + encodeURIComponent(p.id) + (principal ? '' : '?cor=' + encodeURIComponent(v.id));
  const desc = resumo(p.description) || p.name + ' na ' + loja.nome + ', em Lagoa do Ouro – PE.';
  const titulo = p.name + ' | ' + loja.nome;
  const msg = 'Olá! Tenho interesse no produto ' + p.name + ' (' + p.ref + '). Pode me passar o preço e a disponibilidade? ' + url;
  const ld = {'@context': 'https://schema.org', '@type': 'Product', name: p.name, description: p.description, image: p.variants.map(x => base + x.image),
    sku: p.ref, category: cat(p.category), ...(p.fabricante ? {brand: {'@type': 'Brand', name: p.fabricante}} : {}), url};
  const html = `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(url)}">
<meta property="og:type" content="product">
<meta property="og:site_name" content="${esc(loja.nome)}">
<meta property="og:title" content="${esc(p.name + (principal ? '' : ' · ' + v.name))}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${esc(foto)}">
<meta property="og:url" content="${esc(base + 'p/' + arquivo)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../assets/simbolo.jpg">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<script>if(!/bot|crawl|spider|slurp|facebookexternalhit|whatsapp|telegram|preview/i.test(navigator.userAgent)){const c=new URLSearchParams(location.search).get('cor');location.replace(${JSON.stringify('../#/produto/' + encodeURIComponent(p.id))}+(c?'?cor='+encodeURIComponent(c):${JSON.stringify(principal ? '' : '?cor=' + encodeURIComponent(v.id))}));}</script>
<style>body{margin:0;font-family:system-ui,sans-serif;background:#f6f4f0;color:#2b241f}main{max-width:720px;margin:auto;padding:24px}img{width:100%;border-radius:14px;background:#fff}a.b{display:inline-block;margin:8px 8px 0 0;padding:12px 18px;border-radius:999px;background:#2b241f;color:#fff;text-decoration:none;font-weight:700}a.z{background:#1f7a4a}</style>
</head><body><main>
<p><a href="../">${esc(loja.nome)}</a> · ${esc(cat(p.category))}</p>
<h1>${esc(p.name)}</h1>
<img src="${esc(foto)}" alt="${esc(p.name)}">
<p>${esc(p.description)}</p>
<ul>${p.details.map(d => '<li>' + esc(d) + '</li>').join('')}</ul>
<p>Opções: ${esc(p.variants.map(x => x.name).join(' · '))}</p>
<p><a class="b" href="${esc(destino)}">Ver fotos, cores e medidas</a><a class="b z" href="${esc(whats + '?text=' + encodeURIComponent(msg))}">Consultar preço no WhatsApp</a></p>
</main></body></html>
`;
  fs.writeFileSync(path.join(pasta, arquivo), html);
}

const hoje = new Date().toISOString().slice(0, 10);
const urls = [base, ...vitrine.map(p => base + 'p/' + p.id + '.html')];
fs.writeFileSync(path.join(raiz, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map(u => '<url><loc>' + esc(u) + '</loc><lastmod>' + hoje + '</lastmod></url>').join('\n') + '\n</urlset>\n');
fs.writeFileSync(path.join(pasta, 'ids.json'), JSON.stringify(vitrine.map(p => p.id)));
console.log('Páginas geradas:', vitrine.length, '· opções com foto própria:', extras, '· sitemap com', urls.length, 'endereços');
