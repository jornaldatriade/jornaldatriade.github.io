{
const ZAP = '5514991426276';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/R\$ /g, 'R$$\u00a0').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const url = u => /^https?:\/\//.test(u || '') ? esc(u) : '#capa';
const plano = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const br = d => d.split('-').reverse().join('/');
const ico = n => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const guarda = {le: k => { try { return localStorage.getItem('jt-' + k) || ''; } catch { return ''; } }, poe: (k, v) => { try { localStorage.setItem('jt-' + k, v); } catch {} }};
const FUSO = 'America/Sao_Paulo', MESES = 'jan fev mar abr mai jun jul ago set out nov dez'.split(' ');
const UFS = {SP:'São Paulo', AM:'Amazonas', MG:'Minas Gerais', PR:'Paraná', RO:'Rondônia', RR:'Roraima'};
const IC = {empresario:'briefcase', mei:'store', funcionario:'id-card', pessoa:'user'};
const hoje = new Intl.DateTimeFormat('en-CA', {timeZone: FUSO}).format(new Date());
const dias = d => Math.round((Date.parse(d) - Date.parse(hoje)) / 864e5);
const FAIXAS = [.9, 1, 1.15, 1.3, 1.5];
let D, cidade = guarda.le('cidade'), perfil = '', perfilAg = '', zoom = Math.max(0, FAIXAS.indexOf(+guarda.le('letra') || 1)), aviso;

const nomeCat = id => D.categorias.find(c => c[0] === id)?.[1] || '';
const minutos = n => Math.max(1, Math.round([n.resumo, ...Object.values(n.emDezSegundos), ...n.entenda, ...n.jaVale, ...n.depende, ...n.oQueFazer].join(' ').split(/\s+/).length / 190));
const etiqueta = n => `<span class="eti c-${esc(n.categorias[0])}">${esc(nomeCat(n.categorias[0]))}</span>`;
const card = n => `<article class="nota">${window.ILUSTRACOES[n.id] || ''}<p class="meta">${etiqueta(n)}<span>${n.municipio || n.uf ? esc(n.municipio || UFS[n.uf]) + ', ' : ''}${br(n.publicado)}</span><span>${minutos(n)} min de leitura</span></p><h3><a href="#${esc(n.id)}">${esc(n.titulo)}</a></h3><p>${esc(n.resumo)}</p></article>`;
const lista = (ns, c = '') => `<div class="lista ${c}">${ns.map(card).join('')}</div>`;
const pagina = (t, h) => `<section class="larg bloco"><h1 class="titulo">${esc(t)}</h1>${h}</section>`;

const falta = a => { const i = dias(a.data), f = dias(a.ate || a.data), v = a.ate || a.inicio ? 'começa' : 'vence'; return i > 1 ? v + ` em ${i} dias` : i === 1 ? v + ' amanhã' : i === 0 && !a.ate ? v + ' hoje' : f > 0 ? `termina em ${f} dia${f > 1 ? 's' : ''}` : 'termina hoje'; };
const prazo = a => { const [, m, d] = a.data.split('-'); return `<li class="${dias(a.data) <= 7 ? 'perto' : ''}"><div class="dia">${+d}${a.ate ? ' a ' + +a.ate.split('-')[2] : ''} ${MESES[m - 1]}<span class="falta">${falta(a)}</span></div><div><b>${esc(a.titulo)}</b><p>${esc(a.texto)}</p><a href="${url(a.url)}" rel="noopener">${esc(a.esfera)}: ${esc(a.orgao)}</a></div></li>`; };
const vivos = () => D.agenda.itens.filter(a => dias(a.ate || a.data) >= 0);
const tempo = as => as.length ? `<ol class="tempo">${as.map(prazo).join('')}</ol>` : `<p class="aviso" style="margin-bottom:20px">Nenhum prazo confirmado para este perfil nas próximas semanas.</p>`;
const botoes = (sel, acao) => [['', 'Todos'], ...D.perfis].map(p => `<button type="button" data-${acao}="${esc(p[0])}" aria-pressed="${sel === p[0]}">${esc(p[1])}</button>`).join('');
const agenda = () => pagina('Agenda de prazos', `<div class="filtros" role="group" aria-label="Filtrar por perfil">${botoes(perfilAg, 'agenda')}</div>${tempo(vivos().filter(a => !perfilAg || a.perfis.includes(perfilAg)))}<p class="aviso">${esc(D.agenda.aviso)}</p>`);

const manchete = n => `<section class="manchete"><div class="larg"><div><p class="meta">${etiqueta(n)}<span>${br(n.publicado)}</span><span>${minutos(n)} min de leitura</span></p><h1><a href="#${esc(n.id)}">${esc(n.titulo)}</a></h1><p>${esc(n.resumo)}</p><a class="botao" href="#${esc(n.id)}">Entenda em 10 segundos</a></div>
${n.id === 'cbs-ibs-marco' ? `<div class="linha"><div class="trilho" aria-hidden="true"><i></i><i></i></div><div class="lados"><div>Até<strong>28 fev</strong><ul><li>PIS e Cofins</li><li>IPI</li><li>IOF-Seguros</li></ul></div><div>A partir de<strong>1º mar</strong><ul><li>CBS</li><li>Novas alíquotas do IBS</li><li>Imposto Seletivo</li></ul></div></div><p class="nota-stf">A data ainda depende do julgamento no Plenário do STF.</p></div>` : window.ILUSTRACOES[n.id] || ''}</div></section>`;
const noticiasCapa = () => { const m = D.manchete, ns = D.noticias.filter(n => perfil ? n.perfis.includes(perfil) : n.id !== m && (!n.municipio || n.id.startsWith('iptu')) && !['PR', 'MG'].includes(n.uf)); return `<h2 class="titulo">${perfil ? 'Para você: ' + esc(D.perfis.find(p => p[0] === perfil)[1]) : 'Últimas notícias'}</h2>${lista(ns, 'capa')}`; };
const capa = () => `${manchete(D.noticias.find(n => n.id === D.manchete) || D.noticias[0])}
<section class="perfil"><div class="larg"><h2 class="titulo">Para quem é você?</h2><div class="grupo" role="group" aria-label="Escolha o seu perfil">${D.perfis.map(p => `<button type="button" data-perfil="${esc(p[0])}" aria-pressed="${perfil === p[0]}">${ico(IC[p[0]])}${esc(p[1])}</button>`).join('')}</div></div></section>
<section class="larg bloco" id="lista-capa" aria-live="polite">${noticiasCapa()}</section>
<section class="larg bloco" style="padding-top:0"><h2 class="titulo">Próximos prazos</h2>${tempo(vivos().slice(0, 5))}<a class="link" href="#agenda">Ver a agenda completa</a></section>
<section class="obrigado"><div class="larg"><h2>Obrigado por caminhar com a gente</h2><p>Este jornal é dedicado a você, cliente da Tríade. Aqui, o que muda na sua empresa e na sua vida aparece em linguagem simples, com a fonte oficial ao lado.</p></div></section>
<section class="sobre"><div class="larg"><h2 class="titulo">Sobre a Tríade</h2><div><p>A Tríade Empresarial é um escritório de Marília, no interior de São Paulo. Atua nas áreas fiscal, contábil, trabalhista, previdenciária e de controladoria, com unidade jurídica para temas tributários e societários.</p><p>Transparência, comprometimento e excelência são os valores do escritório.</p></div><ul><li>Contabilidade Empresarial</li><li>Consultoria Trabalhista e Previdenciária</li><li>Planejamento Tributário</li><li>Implantação de Controladoria e Custos</li><li>BPO Financeiro</li><li>Implantação de Processos de RH</li></ul></div></section>`;

const achaCidade = () => { const [uf, m] = cidade.split('|'); const c = D.municipios[uf]?.find(x => x.nome === m); return c && {...c, uf}; };
const opcoes = q => { const t = plano(q); const h = Object.entries(D.municipios).map(([uf, ms]) => { const r = ms.filter(m => plano(m.nome).includes(t)); return r.length ? `<p>${UFS[uf]}</p>` + r.map(m => `<button type="button" role="option" tabindex="-1" data-cidade="${esc(uf + '|' + m.nome)}">${esc(m.nome)}</button>`).join('') : ''; }).join(''); return h || '<p>Nenhum município atendido com esse nome.</p>'; };
const resCidade = () => {
  const c = achaCidade();
  if (!c) return `<h2 class="sub" style="margin-top:0">Notícias das cidades e dos estados</h2>${lista(D.noticias.filter(n => n.uf))}`;
  const mun = D.noticias.filter(n => n.uf === c.uf && n.municipio === c.nome), est = D.noticias.filter(n => n.uf === c.uf && !n.municipio);
  const ag = vivos().filter(a => a.uf === c.uf && (!a.municipio || a.municipio === c.nome));
  return `<div class="oficial"><div><h3>${mun.length ? esc(c.nome) : 'Tudo tranquilo em ' + esc(c.nome)}</h3><p>${mun.length ? 'Para alvará, taxas e segunda via, use também o site oficial da Prefeitura.' : 'Não há aviso novo da Prefeitura nesta edição. Para alvará, taxas, nota de serviço e segunda via, use o site oficial.'}</p></div><a class="botao" href="${url(c.site)}" rel="noopener">Site da Prefeitura</a></div>${mun.length ? lista(mun) : ''}${ag.length ? `<h2 class="sub">Prazos na sua região</h2>${tempo(ag)}` : ''}${est.length ? `<h2 class="sub">Do estado: ${UFS[c.uf]}</h2>${lista(est)}` : ''}`;
};
const telaCidade = () => pagina('Minha Cidade', `<div class="combo"><label for="municipio">Digite ou escolha o município</label><input class="campoi" id="municipio" type="text" role="combobox" aria-expanded="false" aria-controls="opcoes" aria-autocomplete="list" autocomplete="off" placeholder="Ex.: Marília" value="${esc(achaCidade()?.nome || '')}"><div class="opcoes" id="opcoes" role="listbox" hidden></div></div><div id="res-cidade" aria-live="polite">${resCidade()}</div>`);

const busca = q => { const t = plano(q).split(/\s+/).filter(Boolean); return D.noticias.filter(n => { const s = plano([n.titulo, n.resumo, Object.values(n.emDezSegundos), n.entenda, n.oQueFazer, n.municipio, UFS[n.uf], n.categorias.map(nomeCat), n.baseLegal.map(b => b.texto)].flat().join(' ')); return t.every(x => s.includes(x)); }); };
const achados = q => { if (!q.trim()) return '<p class="aviso">Digite um assunto, como MEI, IPTU, salário ou FGTS.</p>'; const r = busca(q); return `<h2 class="sub" style="margin-top:0">${r.length ? r.length + (r.length > 1 ? ' notícias encontradas' : ' notícia encontrada') : 'Nenhuma notícia encontrada'}</h2>${r.length ? lista(r) : '<p>Tente outra palavra, como folha, IPVA ou nota.</p>'}`; };
const telaBusca = () => pagina('Buscar', `<div class="campo" style="max-width:560px;margin-bottom:32px"><label for="busca">O que você procura?</label><input class="campoi" id="busca" type="search" autocomplete="off" placeholder="Ex.: MEI, IPTU, salário"></div><div id="achados" aria-live="polite">${achados('')}</div>`);

const publico = () => /\.github\.io$/.test(location.hostname);
const endereco = n => publico() ? location.href.split('#')[0] + '#' + n.id : n.fonte.url;
const textoZap = n => { const d = n.emDezSegundos; return `*${n.titulo}*\n\n*O que mudou:* ${d.mudou}\n*Quem é afetado:* ${d.quem}\n*O que fazer:* ${d.fazer}\n*Prazo:* ${d.prazo}\n\n${publico() ? 'Leia no Tríade Notícias' : 'Fonte oficial'}: ${endereco(n)}\n\nTríade Empresarial. Conteúdo informativo.`; };
const links = bs => `<ul class="base">${bs.map(b => `<li><a href="${url(b.url)}" rel="noopener">${esc(b.texto)}</a>${b.detalhe ? `<span>${esc(b.detalhe)}</span>` : ''}</li>`).join('')}</ul>`;
const itens = xs => `<ul>${xs.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
const materia = n => { const d = n.emDezSegundos; return `<article class="materia" data-id="${esc(n.id)}"><a class="link" href="#${esc(n.categorias[0])}">Voltar para ${esc(nomeCat(n.categorias[0]))}</a>
<p class="meta">${etiqueta(n)}<span>Publicado em ${br(n.publicado)}</span><span>${minutos(n)} min de leitura</span></p><h1>${esc(n.titulo)}</h1><p class="resumo">${esc(n.resumo)}</p>
<div class="ferr"><a class="zap" href="https://wa.me/?text=${encodeURIComponent(textoZap(n))}" rel="noopener">${ico('send')}Enviar no WhatsApp</a><button type="button" data-copiar>${ico('link')}Copiar link</button><button type="button" class="letra" data-letra="-1" aria-label="Diminuir a letra">A−</button><button type="button" class="letra" data-letra="1" aria-label="Aumentar a letra">A+</button></div>
<section class="dez"><h2>Em 10 segundos</h2><dl><dt>O que mudou</dt><dd>${esc(d.mudou)}</dd><dt>Quem é afetado</dt><dd>${esc(d.quem)}</dd><dt>O que fazer</dt><dd>${esc(d.fazer)}</dd><dt>Prazo</dt><dd>${esc(d.prazo)}</dd></dl></section>
<div class="corpo">${n.jaVale.length ? `<div class="dois"><section><h2>O que já vale</h2>${itens(n.jaVale)}</section><section><h2>O que depende de decisão</h2>${itens(n.depende)}</section></div>` : ''}
<h2>Entenda</h2>${n.entenda.map(p => `<p>${esc(p)}</p>`).join('')}<h2>Passo a passo</h2>${itens(n.oQueFazer)}
<h2>Situação</h2><p><span class="sit">${esc(n.situacao)}</span>${esc(n.situacaoNota)}</p>
<h2>Base legal</h2>${n.baseLegal.length ? links(n.baseLegal) : ''}${n.baseNota ? `<p class="${n.baseLegal.length ? 'mini' : ''}">${esc(n.baseNota)}</p>` : ''}
<h2>Fonte oficial</h2>${links([{texto: n.fonte.orgao + ': ' + n.fonte.titulo, url: n.fonte.url, detalhe: 'Verificada em ' + br(n.verificado)}])}${n.apoio.length ? `<h2>Para saber mais</h2>${links(n.apoio)}` : ''}</div>
<div class="ferr"><a href="https://wa.me/${ZAP}?text=${encodeURIComponent(`Olá! Li no Tríade Notícias: "${n.titulo}". Gostaria de tirar uma dúvida.`)}" rel="noopener">${ico('message-circle')}Falar com a Tríade</a></div></article>`; };

const avisar = t => { const e = $('#toast'); e.textContent = t; e.hidden = false; clearTimeout(aviso); aviso = setTimeout(() => e.hidden = true, 3200); };
const copiar = async t => { try { await navigator.clipboard.writeText(t); return true; } catch { const a = Object.assign(document.createElement('textarea'), {value: t}); a.style.cssText = 'position:fixed;opacity:0'; document.body.append(a); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch {} a.remove(); return ok; } };
const letra = () => { document.documentElement.style.setProperty('--z', FAIXAS[zoom]); $$('[data-letra]').forEach(b => b.disabled = b.dataset.letra < 0 ? zoom === 0 : zoom === FAIXAS.length - 1); };

const TELAS = {capa, agenda, cidade: telaCidade, buscar: telaBusca};
const mostrar = rolar => {
  const h = location.hash.slice(1) || 'capa', n = D.noticias.find(x => x.id === h), cat = D.categorias.some(c => c[0] === h);
  const tela = n ? 'materia' : TELAS[h] ? h : cat ? 'editoria' : 'capa';
  $('#tela').innerHTML = n ? materia(n) : tela === 'editoria' ? pagina(nomeCat(h), lista(D.noticias.filter(x => x.categorias.includes(h)))) : TELAS[tela]();
  document.title = (n ? n.titulo + ' | ' : '') + 'Tríade Notícias';
  const m = n ? n.categorias[0] : tela === 'editoria' || h === 'cidade' ? h : tela;
  $$('#menu a,.barra a').forEach(a => { const at = a.hash.slice(1) === m; at ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); if (at && a.closest('#menu')) $('#menu').scrollLeft = a.offsetLeft - $('#menu').offsetLeft - 40; });
  letra();
  if (rolar) { scrollTo(0, 0); if (h === 'buscar') $('#busca').focus({preventScroll: true}); }
};
const abrir = v => { const o = $('#opcoes'); if (!o) return; o.hidden = !v; $('#municipio').setAttribute('aria-expanded', v); };
const escolher = v => { cidade = v; guarda.poe('cidade', v); $('#municipio').value = achaCidade()?.nome || ''; abrir(false); $('#res-cidade').innerHTML = resCidade(); };

document.addEventListener('click', async e => {
  const b = e.target.closest('button');
  if (!e.target.closest('.combo')) abrir(false);
  if (!b) return;
  const x = b.dataset;
  if ('perfil' in x) { perfil = perfil === x.perfil ? '' : x.perfil; $$('[data-perfil]').forEach(y => y.setAttribute('aria-pressed', y.dataset.perfil === perfil)); $('#lista-capa').innerHTML = noticiasCapa(); }
  else if ('agenda' in x) { perfilAg = x.agenda; mostrar(); $(`[data-agenda="${perfilAg}"]`).focus(); }
  else if ('cidade' in x) escolher(x.cidade);
  else if ('letra' in x) { zoom = Math.min(FAIXAS.length - 1, Math.max(0, zoom + +x.letra)); guarda.poe('letra', FAIXAS[zoom]); letra(); }
  else if ('copiar' in x) { const n = D.noticias.find(y => y.id === b.closest('article').dataset.id); avisar(await copiar(endereco(n)) ? (publico() ? 'Link copiado' : 'Link da fonte oficial copiado') : 'Não foi possível copiar'); }
});
document.addEventListener('focusin', e => { if (e.target.id === 'municipio') { e.target.select(); $('#opcoes').innerHTML = opcoes(''); abrir(true); } });
document.addEventListener('input', e => {
  if (e.target.id === 'busca') $('#achados').innerHTML = achados(e.target.value);
  if (e.target.id === 'municipio') { $('#opcoes').innerHTML = opcoes(e.target.value); abrir(true); if (!e.target.value && cidade) { cidade = ''; guarda.poe('cidade', ''); $('#res-cidade').innerHTML = resCidade(); } }
});
document.addEventListener('keydown', e => {
  if (e.target.id !== 'municipio') return;
  const o = $$('#opcoes button'), i = o.findIndex(b => b.classList.contains('foco'));
  if (e.key === 'Escape') abrir(false);
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if ($('#opcoes').hidden) abrir(true); o[i]?.classList.remove('foco'); const p = o[(i + (e.key === 'ArrowDown' ? 1 : -1) + o.length) % o.length]; p?.classList.add('foco'); p?.scrollIntoView({block: 'nearest'}); }
  if (e.key === 'Enter') { const p = o[i] || (o.length === 1 && o[0]); if (p) { e.preventDefault(); escolher(p.dataset.cidade); } }
});

$('#hoje').textContent = new Intl.DateTimeFormat('pt-BR', {dateStyle: 'full', timeZone: FUSO}).format(new Date()).replace(/^./, c => c.toUpperCase());
fetch('data/noticias.json', {cache: 'no-cache'}).then(r => { if (!r.ok) throw 0; return r.json(); }).then(d => {
  D = d;
  $('#atualizado').textContent = 'Atualizado em ' + new Intl.DateTimeFormat('pt-BR', {day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: FUSO}).format(new Date(d.atualizadoEm)).replace(', ', ' às ');
  $('#menu').innerHTML = [['capa', 'Capa'], ...d.categorias, ['agenda', 'Agenda']].map(c => `<a href="#${esc(c[0])}">${esc(c[1])}</a>`).join('');
  $('#fontes').innerHTML = [...new Map(d.noticias.map(n => [n.fonte.orgao, n.fonte.url]))].map(([o, u]) => `<li><a href="${url(u)}" rel="noopener">${esc(o)}</a></li>`).join('');
  mostrar();
  addEventListener('hashchange', () => location.hash === '#conteudo' || mostrar(true));
}).catch(() => { $('#tela').innerHTML = '<p class="larg vazio">Não foi possível carregar as notícias agora. Atualize a página em instantes.</p>'; });
}
