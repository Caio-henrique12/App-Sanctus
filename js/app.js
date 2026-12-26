const app=document.getElementById('app');
const temaSalvo=localStorage.getItem('sanctus_tema');if(temaSalvo==='branco'||(!temaSalvo&&matchMedia('(prefers-color-scheme: light)').matches))document.body.classList.add('branco');
setTimeout(()=>document.getElementById('splash').classList.add('sai'),2100);
setTimeout(()=>document.getElementById('splash').remove(),2800);
function alternarTema(){const b=document.body.classList.toggle('branco');localStorage.setItem('sanctus_tema',b?'branco':'preto')}
const store={get(k,d){try{return JSON.parse(localStorage.getItem('sanctus_'+k))??d}catch(e){return d}},set(k,v){localStorage.setItem('sanctus_'+k,JSON.stringify(v))}};
const hoje=()=>new Date().toISOString().slice(0,10);
function santoDoDia(){const esc=store.get('santoEscolhido',null);if(esc){const s=SANTOS.find(x=>x.id===esc);if(s&&Math.random()<0.5)return s}return SANTOS[Math.floor(Math.random()*SANTOS.length)]}
function streak(){const dias=store.get('diasRezados',[]);let n=0;const d=new Date();if(!dias.includes(hoje()))d.setDate(d.getDate()-1);while(dias.includes(d.toISOString().slice(0,10))){n++;d.setDate(d.getDate()-1)}return n}
function rezouHoje(){return store.get('diasRezados',[]).includes(hoje())}
function marcarRezei(){const dias=store.get('diasRezados',[]);if(!dias.includes(hoje())){dias.push(hoje());store.set('diasRezados',dias)}render('inicio')}
const IC={
 sol:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
 lua:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
 chama:'<path d="M12 22c4 0 7-2.9 7-7 0-3-2-5.5-3.5-7C14 6.5 13 5 13 2c-3 2-5 5-5 8-1-.5-1.7-1.3-2-2.5C4.8 9 5 11 5 13c0 5 3 9 7 9z"/>',
 check:'<path d="M20 6 9 17l-5-5"/>',
 play:'<path d="M7 4.5v15l13-7.5z" fill="currentColor" stroke="none"/>',
 ajuda:'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2.6-3 4"/><path d="M12 17h.01"/>',
 estrela:'<path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9l-5.4 2.9 1.1-6.1L3.2 9.4l6.1-.8z"/>',
 coracao:'<path d="M12 21C7 16.5 3 13 3 8.8A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 9 2.8C21 13 17 16.5 12 21z"/>',
 embaralhar:'<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
 calendario:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 brilho:'<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/><circle cx="12" cy="12" r="3.2"/>',
 livro:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
 contas:'<circle cx="12" cy="12" r="8.5" stroke-dasharray="0.1 4.45" stroke-linecap="round" stroke-width="3"/><path d="M12 20.5v-3M10.5 19h3"/>'
};
function ic(n,cls){return `<svg class="ic ${cls||''}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}

function telaInicio(){
 const s=santoDoDia();const nome=store.get('nome','');
 const data=new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});
 app.innerHTML=`<div class="banner">
  <div class="banner-topo"><div class="banner-marca"><img class="banner-icone" src="assets/sanctus-icon.webp" alt="">Sanctus</div><button class="tema-btn" onclick="alternarTema()" title="Tema Preto/Branco">${ic('sol')}</button></div>
  <div><p class="banner-data">${data[0].toUpperCase()+data.slice(1)}</p>
  <h1>Bem-vindo de volta${nome?', '+esc(nome):''}</h1>
  <div class="santo-linha"><img src="${s.gif}" alt="${esc(s.nome)}" onclick="verSanto('${s.id}')">
  <div class="balao" onclick="render('inicio')"><div class="nome">${esc(s.nome)}${store.get('santoEscolhido')===s.id?'<span class="badge">seu santo</span>':''}</div>
  <p class="frase">“${esc(s.citacao)}”</p><p class="toque">Toque para outra mensagem</p></div></div></div></div>
 ${nome?'':`<div class="texto" style="margin-bottom:22px"><h3 class="display" style="margin-bottom:8px">Como podemos te chamar?</h3>
 <input id="nome" placeholder="Seu nome"><button class="botao" onclick="salvarNome()">Salvar</button></div>`}
 <h2>Seu Progresso</h2>
 <div class="stats">
  <div class="stat"><b>${ic('chama','ic-stat')} ${streak()}</b><span>dias de ofensiva</span></div>
  <div class="stat"><b>${store.get('diasRezados',[]).length}</b><span>dias de oração</span></div>
  <div class="stat"><b>${store.get('intencoes',[]).filter(i=>i.status==='rezando').length}</b><span>intenções ativas</span></div>
 </div>
 ${rezouHoje()?'<p class="sub ok-hoje">'+ic('check')+' Você já rezou hoje. Deus abençoe o seu dia!</p>':'<button class="botao" onclick="marcarRezei()">'+ic('brilho')+' Rezei hoje</button>'}
 <h2>Orações para hoje</h2><div class="lista">
 ${ORACOES.slice(0,3).map(o=>`<button class="linha" onclick="verOracao('${o.id}')"><div><h3>${esc(o.titulo)}</h3><p>${esc(o.texto.split('\n')[0])}…</p></div><span class="play">${ic('play')}</span></button>`).join('')}
 <button class="linha" onclick="verRosario()"><div><h3>Santo Rosário</h3><p>Os 20 mistérios</p></div><span class="play">${ic('play')}</span></button></div>
 <h2>Começando na fé</h2><div class="lista">
 <button class="linha" onclick="telaFaq()"><div><h3>${ic('ajuda','ic-titulo')} Perguntas frequentes</h3><p>Dúvidas de quem está conhecendo a fé católica, respondidas com calma e segundo o ensinamento da Igreja.</p></div><span class="play">${ic('play')}</span></button></div>
 <h2>Santos e Histórias</h2><div class="grade">${SANTOS.map(c=>`<div class="cartao" onclick="verSanto('${c.id}')"><img src="${c.img}" alt="${esc(c.nome)}"><h3>${esc(c.nome)}</h3><p>${esc(c.titulo)}</p></div>`).join('')}</div>`;
}
function salvarNome(){const n=document.getElementById('nome').value.trim();if(n){store.set('nome',n);render('inicio')}}
function telaDescobrir(){
 app.innerHTML=`<h1>Descobrir</h1><p class="sub">Orações, terços, novenas e caminhos para a sua vida de oração.</p>
 <h2>Começando na fé</h2><div class="lista">
 <button class="linha" onclick="telaFaq()"><div><h3>${ic('ajuda','ic-titulo')} Perguntas frequentes</h3><p>Por que rezar para os santos? O que é a Missa? E a confissão? Respostas simples, segundo a Igreja.</p></div><span class="play">${ic('play')}</span></button></div>
 <h2>Orações e terços</h2><div class="lista">
 ${ORACOES.map(o=>`<button class="linha" onclick="verOracao('${o.id}')"><div><h3>${esc(o.titulo)}</h3><p>${esc(o.texto.split('\n')[0])}…</p></div><span class="play">${ic('play')}</span></button>`).join('')}
 <button class="linha" onclick="verRosario()"><div><h3>Santo Rosário</h3><p>Os 20 mistérios: gozosos, luminosos, dolorosos e gloriosos.</p></div><span class="play">${ic('play')}</span></button></div>
 <h2>Novenas</h2><p class="sub">Nove dias de oração com o mesmo santo. Marque cada dia e não perca a sequência.</p>
 <div id="novenas-box"></div>`;
 const box=document.getElementById('novenas-box');const prog=store.get('novenas',{});
 box.innerHTML=NOVENAS.map(n=>{const f=prog[n.id]||[];return `<div class="item"><div><b class="display">${esc(n.titulo)}</b><small>${f.length===9?'Concluída':f.length?'Dia '+(f.length+1)+' de 9':'Não iniciada'} · ${f.length}/9 dias</small></div>
 <div class="dias">${[1,2,3,4,5,6,7,8,9].map(d=>`<button class="dia ${f.includes(d)?'feito':''}" onclick="marcarNovena('${n.id}',${d});telaDescobrir()">${d}</button>`).join('')}</div></div>
 <div class="texto" style="margin-bottom:22px">${esc(n.texto)}</div>`}).join('');
}
function telaIgreja(){
 app.innerHTML=`<h1>Igreja</h1><p class="sub">A liturgia de hoje, os santos e a oração de intercessão.</p>
 <button class="linha" onclick="telaLiturgia()"><div><p class="eyebrow">Liturgia do dia</p><h3>Ler a liturgia completa ›</h3></div><span class="play">${ic('play')}</span></button>
 <h2>Santos</h2><p class="sub">Companheiros de caminho: toque em um santo para conhecer sua história e suas dicas de vida santa.</p>
 <div class="lista">${SANTOS.map(c=>`<button class="linha" onclick="verSanto('${c.id}')"><img src="${c.gif}" alt=""><div><h3>${esc(c.nome)}</h3><p>${esc(c.titulo)}<br><span style="color:var(--accent)">Festa: ${esc(c.festa)}</span></p></div></button>`).join('')}</div>
 <h2>Minhas intenções de oração</h2><div id="int-box"></div>`;
 telaIntencoes(true);
}
function telaEscolha(){
 const escId=store.get('santoEscolhido',null);
 app.innerHTML=`<h1>Escolha seu Santo</h1>
 <p class="sub">Escolha o santo que vai te acompanhar de perto. Ele passa a aparecer com mais frequência no banner da tela inicial, sempre com uma frase dele para o seu dia.</p>
 <p class="sub">${escId?'Seu santo: <b>'+esc(SANTOS.find(s=>s.id===escId).nome)+'</b> — ele é o destaque do banner. Toque em outro santo para trocar.':'Nenhum santo escolhido: todos aparecem no banner por igual.'}</p>
 <div class="grade2">${SANTOS.map(c=>`<div class="cartao ${escId===c.id?'sel':''}" onclick="escolherSanto('${c.id}')"><img src="${c.gif}" alt="${esc(c.nome)}"><h3>${esc(c.nome)}${escId===c.id?' <span class="badge">✓ Seu santo</span>':''}</h3><p>${esc(c.titulo)}<br>Festa: ${esc(c.festa)}</p></div>`).join('')}
 <div class="cartao ${!escId?'sel':''}" onclick="escolherSanto(null)"><div style="height:150px;display:flex;align-items:center;justify-content:center;color:var(--dim)">${ic('embaralhar','ic-grande')}</div><h3>Todos por igual</h3><p>Sem santo fixo: os 13 se revezam no banner com a mesma frequência.</p></div></div>
 <p class="sub" style="text-align:center;margin-top:20px">A escolha fica salva e vale para as próximas visitas. Para conhecer a história de cada santo, abra a aba Igreja.</p>`;
}
function telaEu(){
 const nome=store.get('nome','');
 app.innerHTML=`<div style="display:flex;gap:16px;align-items:center"><div class="avatar">${nome?esc(nome[0].toUpperCase()):'?'}</div>
 <div><p class="eyebrow">Sanctus · seu perfil</p><h1 style="font-size:28px">${nome?esc(nome):'Visitante'}</h1>
 <p class="sub" style="margin:0">Que a sua vida de oração floresça, um dia de cada vez.</p></div></div>
 <h2>Tema do aplicativo</h2><div class="grade2">
 <div class="cartao" onclick="document.body.classList.remove('branco');localStorage.setItem('sanctus_tema','preto')"><h3>${ic('lua','ic-titulo')} Tema Preto</h3><p>Modo escuro, dourado e recolhido</p></div>
 <div class="cartao" onclick="document.body.classList.add('branco');localStorage.setItem('sanctus_tema','branco')"><h3>${ic('sol','ic-titulo')} Tema Branco</h3><p>Modo claro, leve e luminoso</p></div></div>
 <h2>Seu progresso</h2><div class="stats">
 <div class="stat"><b>${ic('chama','ic-stat')} ${streak()}</b><span>dias de ofensiva</span></div>
 <div class="stat"><b>${store.get('diasRezados',[]).length}</b><span>dias de oração no total</span></div>
 <div class="stat"><b>${store.get('intencoes',[]).filter(i=>i.status==='atendida').length}</b><span>intenções atendidas</span></div></div>
 <label>Seu nome</label><input id="nome" value="${esc(nome)}" placeholder="Seu nome">
 <button class="botao" onclick="salvarNome();render('eu')">Salvar</button>`;
}
function telaSantos(){
 app.innerHTML=`<h1>Santos</h1><p class="sub">Os 13 santos do Sanctus, com imagem, GIF, festa, padroado e citação.</p>
 <div class="grade">${SANTOS.map(c=>`<div class="cartao" onclick="verSanto('${c.id}')"><img src="${c.img}" alt="${esc(c.nome)}"><h3>${esc(c.nome)}</h3><p>${esc(c.titulo)}<br>${ic('calendario','ic-mini')} ${esc(c.festa)}</p></div>`).join('')}</div>`;
}
function verSanto(id){
 const s=SANTOS.find(x=>x.id===id);const escId=store.get('santoEscolhido',null);
 app.innerHTML=`<button class="botao sec" onclick="render('igreja')">← Todos os santos</button>
 <h1 style="margin-top:18px">${esc(s.nome)}</h1><p class="sub">${esc(s.titulo)}</p>
 <div class="detalhe"><img class="hero" src="${s.gif}" alt="${esc(s.nome)}"><div class="info">
 <p><b>Festa:</b> ${esc(s.festa)}</p><p><b>Padroado:</b> ${esc(s.padroado)}</p>
 <blockquote style="font-style:italic;margin:18px 0">“${esc(s.citacao)}”<br><small>— ${esc(s.citacaoFonte)}</small></blockquote>
 <button class="botao" onclick="escolherSanto('${s.id}')">${escId===s.id?'É o meu santo':'Escolha seu Santo'}</button>
 </div></div>
 ${s.historia?`<h2>História</h2><div class="texto">${esc(s.historia)}</div>`:''}
 ${s.dicas?`<h2>Dicas para uma vida santa</h2><div class="texto"><ol>${s.dicas.map(d=>`<li>${esc(d)}</li>`).join('')}</ol></div>`:''}
 ${s.oracao?`<h2>Oração</h2><div class="texto">${esc(s.oracao)}</div>`:''}`;
 window.scrollTo(0,0);
}
function escolherSanto(id){store.set('santoEscolhido',id);telaEscolha()}
function telaOracoes(){
 app.innerHTML=`<h1>Orações</h1><p class="sub">Orações principais da vida católica.</p>
 <div class="grade">${ORACOES.map(o=>`<div class="cartao" onclick="verOracao('${o.id}')"><h3>${ic('brilho','ic-titulo')} ${esc(o.titulo)}</h3><p>${esc(o.texto.split('\n')[0])}…</p></div>`).join('')}
 <div class="cartao" onclick="verRosario()"><h3>${ic('contas','ic-titulo')} Santo Rosário</h3><p>Os 20 mistérios: gozosos, luminosos, dolorosos e gloriosos.</p></div></div>`;
}
function verOracao(id){const o=ORACOES.find(x=>x.id===id);
 app.innerHTML=`<button class="botao sec" onclick="render('descobrir')">← Descobrir</button><h1 style="margin-top:18px">${esc(o.titulo)}</h1><div class="texto">${esc(o.texto)}</div>
 <p style="margin-top:18px"><button class="botao" onclick="marcarRezei()">${ic('brilho')} Rezei</button></p>`;window.scrollTo(0,0)}
function verRosario(){
 app.innerHTML=`<button class="botao sec" onclick="render('descobrir')">← Descobrir</button><h1 style="margin-top:18px">Santo Rosário</h1>
 <p class="sub">Oferecimento, Credo, Pai Nosso, 3 Ave Marias e Glória. Em cada mistério: Pai Nosso, 10 Ave Marias, Glória e a jaculatória “Ó meu Jesus, perdoai-nos…”.</p>
 ${Object.entries(MISTERIOS).map(([g,ms])=>`<h2>Mistérios ${esc(g)}</h2><div class="texto">${ms.map((m,i)=>`${i+1}º mistério — ${esc(m)}`).join('\n')}</div>`).join('')}
 <p style="margin-top:18px"><button class="botao" onclick="marcarRezei()">${ic('brilho')} Rezei o Rosário</button></p>`;window.scrollTo(0,0)}
function telaFaq(){
 app.innerHTML=`<button class="botao sec" onclick="render('descobrir')">← Descobrir</button>
 <h1 style="margin-top:18px">Perguntas frequentes</h1>
 <p class="sub">Para quem está conhecendo a fé católica — ou voltando a ela. Toque numa pergunta para ver a resposta, escrita em linguagem simples e fiel ao ensinamento da Igreja. As referências «CIC» indicam onde ler mais no Catecismo da Igreja Católica.</p>
 <div class="faq">${PERGUNTAS.map((p,i)=>`<div class="faq-item">
 <button class="faq-q" aria-expanded="false" onclick="alternarFaq(this)"><span>${esc(p.q)}</span><span class="faq-seta">›</span></button>
 <div class="faq-a"><p>${esc(p.a)}</p><p class="faq-cic">Para aprofundar: ${esc(p.cic)} (Catecismo da Igreja Católica)</p></div>
 </div>`).join('')}</div>
 <p class="sub" style="margin-top:22px">Não achou a sua dúvida? Converse com um padre na sua paróquia — perguntar faz parte do caminho da fé.</p>`;
 window.scrollTo(0,0);
}
function alternarFaq(btn){const item=btn.parentElement;const aberto=item.classList.toggle('aberto');btn.setAttribute('aria-expanded',aberto)}
function telaBiblia(){
 app.innerHTML=`<h1>Bíblia</h1><p class="sub">Os 73 livros da Bíblia católica (tradução Ave-Maria no aplicativo original). Nesta versão aberta, o texto completo ainda não está incluído por direitos da tradução — a estrutura dos livros está aqui e a leitura pode ser feita nos links indicados no README do projeto.</p>
 <h2>Antigo Testamento (${LIVROS_AT.length} livros)</h2><div class="livros">${LIVROS_AT.map((l,i)=>`<div class="livro">${esc(l)}<br><small>Livro ${i+1}</small></div>`).join('')}</div>
 <h2>Novo Testamento (${LIVROS_NT.length} livros)</h2><div class="livros">${LIVROS_NT.map((l,i)=>`<div class="livro">${esc(l)}<br><small>Livro ${LIVROS_AT.length+i+1}</small></div>`).join('')}</div>`;
}
async function telaLiturgia(){
 app.innerHTML=`<h1>Liturgia do dia</h1><p class="sub">Buscando as leituras de hoje…</p>`;
 try{
  const r=await fetch('https://liturgia.up.railway.app/v2/');if(!r.ok)throw 0;const d=await r.json();
  const leituras=d.leituras||{};
  const bloco=(t,v)=>{if(!v||(Array.isArray(v)&&!v.length))return'';const o=Array.isArray(v)?v[0]:v;
   return `<h2>${t}${o.referencia?' — '+esc(o.referencia):''}</h2><div class="texto">${o.titulo?esc(o.titulo)+'\n\n':''}${o.refrao?'Refrão: '+esc(o.refrao)+'\n\n':''}${esc(o.texto||'')}</div>`};
  app.innerHTML=`<h1>Liturgia do dia</h1><p class="sub">${esc(d.data||'')} · ${esc(d.liturgia||'')} ${d.cor?'· Cor litúrgica: '+esc(d.cor):''}</p>
  ${bloco('Primeira leitura',leituras.primeiraLeitura)}${bloco('Salmo',leituras.salmo)}${bloco('Segunda leitura',leituras.segundaLeitura)}${bloco('Evangelho',leituras.evangelho)}
  ${d.oracoes&&d.oracoes.coleta?`<h2>Oração do dia</h2><div class="texto">${esc(d.oracoes.coleta)}</div>`:''}
  <p class="sub" style="margin-top:16px">Fonte: API pública de liturgia diária. Confira sempre com a sua paróquia.</p>`;
 }catch(e){
  app.innerHTML=`<h1>Liturgia do dia</h1><p class="sub">Não consegui buscar a liturgia de hoje agora. Você pode ler em <a href="https://liturgiadiaria.cnbb.org.br/" target="_blank" rel="noopener">liturgiadiaria.cnbb.org.br</a>.</p>`;
 }
}
function telaNovenas(){
 const prog=store.get('novenas',{});
 app.innerHTML=`<h1>Novenas</h1><p class="sub">Acompanhe os 9 dias de cada novena. O progresso fica salvo no seu navegador.</p>`+
 NOVENAS.map(n=>{const feitos=prog[n.id]||[];return `<div class="item"><div><b>${esc(n.titulo)}</b><small>${feitos.length}/9 dias</small></div>
 <div class="dias">${[1,2,3,4,5,6,7,8,9].map(d=>`<button class="dia ${feitos.includes(d)?'feito':''}" onclick="marcarNovena('${n.id}',${d})">${d}</button>`).join('')}</div></div>
 <div class="texto" style="margin-bottom:22px">${esc(n.texto)}</div>`}).join('');
}
function marcarNovena(id,d){const prog=store.get('novenas',{});prog[id]=prog[id]||[];const i=prog[id].indexOf(d);if(i>=0)prog[id].splice(i,1);else prog[id].push(d);store.set('novenas',prog);telaNovenas()}
function telaIntencoes(embutida){
 const lista=store.get('intencoes',[]);
 const alvo=embutida?document.getElementById('int-box'):app;
 alvo.innerHTML=`<p class="sub">Guarde por quem e pelo que você reza. Suas intenções ficam salvas só no seu navegador.</p>
 <label>Por quem / pelo quê você quer rezar?</label><input id="int-titulo" placeholder="Ex.: pela saúde da minha mãe">
 <label>Detalhes (opcional)</label><textarea id="int-detalhe" rows="2"></textarea>
 <button class="botao" onclick="addIntencao()">${ic('coracao')} Adicionar intenção</button>
 <h2>Minhas intenções</h2>
 ${lista.length?lista.map((it,i)=>`<div class="item"><div><b>${esc(it.titulo)}</b><small>${esc(it.detalhe||'')} ${it.status==='atendida'?'· atendida':'· rezando'}</small></div>
 <div><button class="botao sec" onclick="toggleIntencao(${i})">${it.status==='atendida'?'Reabrir':'Atendida'}</button>
 <button class="botao sec" onclick="delIntencao(${i})">Apagar</button></div></div>`).join(''):'<p class="sub">Nenhuma intenção ainda.</p>'}`;
}
function addIntencao(){const t=document.getElementById('int-titulo').value.trim();if(!t)return;const lista=store.get('intencoes',[]);lista.unshift({titulo:t,detalhe:document.getElementById('int-detalhe').value.trim(),status:'rezando',data:hoje()});store.set('intencoes',lista);telaIgreja()}
function toggleIntencao(i){const lista=store.get('intencoes',[]);lista[i].status=lista[i].status==='atendida'?'rezando':'atendida';store.set('intencoes',lista);telaIgreja()}
function delIntencao(i){const lista=store.get('intencoes',[]);lista.splice(i,1);store.set('intencoes',lista);telaIgreja()}
const TELAS={inicio:telaInicio,descobrir:telaDescobrir,biblia:telaBiblia,igreja:telaIgreja,escolha:telaEscolha,eu:telaEu};
function render(aba){document.querySelectorAll('#abas button').forEach(b=>b.classList.toggle('ativo',b.dataset.aba===aba));TELAS[aba]();window.scrollTo(0,0)}
document.querySelectorAll('#abas button').forEach(b=>b.onclick=()=>render(b.dataset.aba));
render('inicio');
