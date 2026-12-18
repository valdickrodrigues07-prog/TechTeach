/* TechTeach OS: desenha os mapas do Caça-Cliques como um computador de verdade.
   O número em data-i é o índice da tarefa em script.js (M1 a M4). */
window.TTOS=(()=>{
const W=880,H=540,
svg=(b,v='0 0 48 48',c='')=>'<svg viewBox="'+v+'" aria-hidden="true"'+(c?' class="'+c+'"':'')+'>'+b+'</svg>',
line=(d,s=16)=>'<svg viewBox="0 0 16 16" aria-hidden="true" class="ln" style="width:'+s+'px;height:'+s+'px"><path d="'+d+'"/></svg>',
doc=(cor,txt)=>svg('<path d="M10 4h19l10 10v30H10z" fill="#fff" stroke="#9aa4b2" stroke-width="1.5"/><path d="M29 4v10h10" fill="#dde3ec" stroke="#9aa4b2" stroke-width="1.5"/>'+(txt?'<rect x="6" y="25" width="28" height="14" rx="2" fill="'+cor+'"/><text x="20" y="35.5" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">'+txt+'</text>':'<path d="M15 20h18M15 26h18M15 32h12" stroke="'+cor+'" stroke-width="2.5"/>')),
I={
 pasta:svg('<path d="M4 11a3 3 0 0 1 3-3h11l5 5h18a3 3 0 0 1 3 3v4H4z" fill="#C9932B"/><rect x="4" y="16" width="40" height="25" rx="3" fill="#F4C430"/><path d="M4 22h40" stroke="#fff" stroke-opacity=".45" stroke-width="2"/>'),
 web:svg('<circle cx="24" cy="24" r="20" fill="#0B7A69"/><path d="M4 24h40M24 4c-14 12-14 28 0 40M24 4c14 12 14 28 0 40" stroke="#bff0e6" stroke-width="2" fill="none"/><circle cx="36" cy="36" r="9" fill="#F4C430"/><path d="M32 36l3 3 5-6" stroke="#1D1B16" stroke-width="2.5" fill="none"/>'),
 txt:doc('#4a78c8'),pdf:doc('#d13b30','PDF'),xls:doc('#1e7d46','XLS'),word:doc('#2b63b8','DOC'),
 lixo:svg('<path d="M11 13h26l-3 30H14z" fill="#dfeaf2" fill-opacity=".92" stroke="#7f97aa" stroke-width="2"/><rect x="8" y="8" width="32" height="6" rx="2" fill="#b9ccda"/><path d="M18 19l1 18M30 19l-1 18M24 19v18" stroke="#7f97aa" stroke-width="2"/><circle cx="24" cy="29" r="6" fill="#0B7A69"/><path d="M21 29l2 2 4-4" stroke="#fff" stroke-width="1.6" fill="none"/>'),
 nota:svg('<rect x="4" y="4" width="40" height="40" rx="9" fill="#D9431B"/><path d="M19 33V14l15-3v19" stroke="#fff" stroke-width="3" fill="none"/><circle cx="15" cy="33" r="5" fill="#fff"/><circle cx="30" cy="30" r="5" fill="#fff"/>'),
 tt:svg('<rect x="3" y="3" width="42" height="42" rx="11" fill="#111113"/><text x="24" y="32" text-anchor="middle" font-size="22" font-weight="800" fill="#C9A24B">TT</text>')
},
praia=svg('<rect width="160" height="90" fill="#9fd4ee"/><circle cx="126" cy="24" r="13" fill="#F4C430"/><path d="M0 50q40-9 80 0t80 0v40H0z" fill="#1f8fb0"/><path d="M0 68q60-16 160 4v18H0z" fill="#efd9a3"/><path d="M36 74q4-26-4-40" stroke="#7a5230" stroke-width="4" fill="none"/><path d="M32 34q-18-6-24 6 14-4 24-2-4-18-20-18 16 2 22 14 4-16 22-14-14 2-20 14 12-4 22 6-14-6-26-6z" fill="#1e7d46"/>','0 0 160 90','foto'),
capa=svg('<rect width="160" height="90" fill="#111113"/><path d="M0 70q50-40 100-20t60-30" stroke="#C9A24B" stroke-width="3" fill="none"/><rect x="48" y="24" width="64" height="40" rx="4" fill="#F4ECDC"/><rect x="53" y="29" width="54" height="30" fill="#0B7A69"/><path d="M38 68h84l-6 7H44z" fill="#d8d0c0"/><text x="80" y="49" text-anchor="middle" font-size="13" font-weight="800" fill="#F4C430">TT</text>','0 0 160 90','foto'),
/* minimizar, maximizar, fechar; com número, o fechar vira alvo */
ctl=i=>'<span class="ctl"><span>'+line('M3 8h10')+'</span><span>'+line('M3.5 3.5h9v9h-9z')+'</span>'+(i==null?'<span class="x">'+line('M3 3l10 10M13 3L3 13')+'</span>':'<button type="button" class="oi x" data-i="'+i+'" aria-label="Fechar">'+line('M3 3l10 10M13 3L3 13')+'</button>')+'</span>',
bt=(i,c,h)=>'<button type="button" class="oi '+c+'" data-i="'+i+'">'+h+'</button>',
icone=(i,ic,n)=>bt(i,'ico',ic+'<span>'+n+'</span>'),
hora=()=>new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});

function barra(mp){
 const ap=(h,on,n)=>'<span class="ap'+(on?' on':'')+'" title="'+n+'">'+h+'</span>';
 const ini=mp==1?bt(8,'ap ini','<span class="tile">TT</span><span class="lbl">Iniciar</span>'):'<span class="ap ini"><span class="tile">TT</span></span>';
 return '<div class="tbarra" data-n><div class="clima"><i class="sol"></i><span>24°C<small>São Paulo</small></span></div><div class="meio">'+ini
 +'<span class="busca">'+line('M7 2.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zM10.5 10.5l3.5 3.5',14)+'Pesquisar</span>'
 +ap(I.pasta,mp==3,'Arquivos')+ap(I.web,mp==2,'Navegador')+ap(I.word,mp==4,'Editor')+ap('<img src="../Menu/Teco.svg" alt="">',0,'Teco')
 +'</div><div class="bandeja">'+line('M2 6q6-5 12 0M4.5 9q3.5-3 7 0M8 12v.5')+line('M2 6h3l3-3v10l-3-3H2zM11 6q2 2 0 4')+line('M2 5h11v6H2zM14.5 7v2M4 7h6v2H4z')
 +'<span class="hora"><b class="h">'+hora()+'</b><br>'+new Date().toLocaleDateString('pt-BR')+'</span></div></div>';
}
const janela=(cls,titulo,ic,corpo,x)=>'<div class="jan '+cls+'" data-n><div class="tit">'+ic+'<span>'+titulo+'</span>'+ctl(x)+'</div>'+corpo+'</div>';

const MAPA={
1:()=>'<div class="icones">'+icone(0,I.pasta,'Fotos')+icone(1,I.web,'Navegador')+icone(2,I.txt,'Carta.txt')+icone(3,I.lixo,'Lixeira')+'</div>'
 +'<div class="marca"><img src="../Menu/Teco.svg" alt=""><b>TechTeach <em>OS</em></b><small>Learn. Develop. Innovate.</small></div>'
 +janela('bemvindo','Bem-vindo · Tech Teach',I.tt,'<div class="corpo">'+bt(5,'quadro',praia+'<span>Foto da praia</span>')+'<div><h4>Olá, aluno!</h4><p>Este é o seu computador de treino. Siga a tarefa e escolha o botão certo.</p>'+bt(6,'link','Saiba mais')+'<div class="rod">'+bt(7,'btn pri','Salvar')+'</div></div></div>',4)
 +'<span class="dica">área vazia</span>',

2:()=>'<div class="jan cheia nav" data-n><div class="abas"><span class="aba">'+I.tt+'Portal Tech Teach '+line('M4 4l8 8M12 4l-8 8',11)+'</span>'+line('M8 3v10M3 8h10',13)+ctl()+'</div>'
 +'<div class="end">'+line('M10 3L5 8l5 5')+line('M6 3l5 5-5 5')+line('M13 8a5 5 0 1 1-2-4M11 1v3.5H7.5')+'<span class="url">'+line('M4 7h8v6H4zM5.5 7V5a2.5 2.5 0 0 1 5 0v2',12)+'www.techteach.com.br</span>'+line('M8 2l1.8 4 4.2.4-3.2 2.8 1 4.2L8 11.2 4.2 13.4l1-4.2L2 6.4 6.2 6z')+'</div>'
 +'<div class="pag" data-i="7"><div class="topo">'+I.tt+'<b>TechTeach</b>'+bt(0,'campo',line('M7 2.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zM10.5 10.5l3.5 3.5',14)+'Pesquisar…')+bt(1,'btn pri','Entrar')+'</div>'
 +'<div class="col"><div>'+bt(2,'link grande','Notícias do dia')+'<p>A Tech Teach abriu novas turmas de '+bt(8,'palavra','informática')+'.<br>Copie este '+bt(3,'sel','texto selecionado')+' para praticar.</p>'+bt(4,'quadro',capa+'<span>Foto da capa</span>')+'</div>'
 +'<div class="produto"><img src="../Menu/Teco.svg" alt=""><b>Apostila do Teco</b><span>R$ 19,90</span>'+bt(5,'btn ouro','Comprar')+'</div></div>'
 +'<div class="pe">© Tech Teach '+bt(6,'link','Contato')+'</div><span class="dica">espaço em branco</span></div></div>',

3:()=>janela('cheia exp','Documentos',I.pasta,'<div class="cmd">'+bt(1,'cbt','<b class="mais">+</b> Nova pasta')+'<i></i>'+line('M5 11a2 2 0 1 0 .1 0M11 11a2 2 0 1 0 .1 0M6 11l6-9M10 11L4 2')+line('M5 5h8v9H5zM3 11V2h8')+line('M4 3h8v11H4zM6 2h4v2H6z')+line('M3 4h10M5 4v10h6V4M6 2h4')+'<span>Classificar ▾</span><span>Exibir ▾</span></div>'
 +'<div class="end">'+bt(0,'cbt',line('M13 8H3M7 4L3 8l4 4')+'Voltar')+line('M3 8h10M9 4l4 4-4 4')+line('M8 13V3M4 7l4-4 4 4')+'<span class="url">'+I.pasta+'Este computador › <b>Documentos</b></span><span class="url curta">Pesquisar em Documentos</span></div>'
 +'<div class="meioexp"><aside><span>🏠 Início</span><span>🖥️ Área de trabalho</span><span>⬇️ Downloads</span><span class="on">📄 Documentos</span><span>🎬 Vídeos</span><span>💽 Este computador</span></aside>'
 +'<div class="arqs" data-i="9"><h5>Pastas</h5><div class="grade">'+icone(3,I.pasta,'Fotos')+icone(4,I.nota,'Músicas')+icone(5,I.pasta,'Trabalhos')+'</div><h5>Arquivos</h5><div class="grade">'+icone(6,I.pdf,'Receita.pdf')+icone(7,I.txt,'Lista.txt')+icone(8,I.xls,'Planilha.xlsx')+'</div><span class="dica">área vazia</span></div></div>'
 +'<div class="status">6 itens</div>',2),

4:()=>janela('cheia edi','Carta.docx',I.word,'<div class="rap">'+bt(0,'cbt',line('M3 2h8l3 3v9H3zM5 2v4h6V2M5 14V9h7v5')+'Salvar')+bt(2,'cbt',line('M6 3L2.5 6.5 6 10M3 6.5h7a3.5 3.5 0 0 1 0 7H7')+'Desfazer')+bt(3,'cbt',line('M4 6V2h8v4M4 12H2V6h12v6h-2M4 9h8v5H4z')+'Imprimir')+'</div>'
 +'<div class="guias"><span class="on">Página Inicial</span><span>Inserir</span><span>Layout</span><span>Revisão</span><span>Exibir</span></div>'
 +'<div class="faixa"><span class="caixa">Aptos ▾</span><span class="caixa">12 ▾</span>'+bt(1,'cbt','<b>N</b> Negrito')+'<span><i>I</i></span><span><u>S</u></span><i class="div"></i>'+line('M2 3h12M2 6.5h8M2 10h12M2 13.5h8')+line('M2 3h12M4 6.5h8M2 10h12M4 13.5h8')+line('M6 4h8M6 8h8M6 12h8M2.5 4h.5M2.5 8h.5M2.5 12h.5')+'</div>'
 +'<div class="mesa"><div class="folha">'+bt(8,'logo',I.tt+'<span>Logo da empresa</span>')+'<p>'+bt(5,'sel','Prezado cliente,')+'</p><p>Confirmamos o '+bt(6,'erro','recebimeto')+' do seu pedido de matrícula.<br>Em breve enviaremos o calendário das aulas.</p>'+bt(7,'vazio','<i class="cursor"></i>parágrafo em branco')+'<p>'+bt(9,'palavra','Atenciosamente')+',<br>Equipe Tech Teach</p></div></div>'
 +'<div class="status">Página 1 de 1 · Português (Brasil)<span>100%</span></div>',4)
};

/* O que o "computador" faz quando o clique está certo */
/* Menus do botão direito, com o atalho de teclado de cada opção (o mesmo da aba Atalhos) */
const OPC={arq:[['📂','Abrir','Enter'],['✂️','Recortar','Ctrl+X'],['📋','Copiar','Ctrl+C'],['✏️','Renomear','F2'],['🗑️','Excluir','Delete'],['ℹ️','Propriedades','Alt+Enter']],
 img:[['🔍','Abrir imagem em nova aba',''],['📋','Copiar imagem',''],['💾','Salvar imagem como…',''],['✂️','Tamanho e corte','']],
 vazio:[['👁️','Exibir','▸'],['↕️','Classificar por','▸'],['🔄','Atualizar','F5'],['📋','Colar','Ctrl+V'],['➕','Novo','▸']],
 pag:[['⬅️','Voltar','Alt+←'],['🔄','Recarregar','Ctrl+R'],['💾','Salvar como…','Ctrl+S'],['🖨️','Imprimir…','Ctrl+P']],
 sel:[['📋','Copiar','Ctrl+C'],['✂️','Recortar','Ctrl+X'],['📌','Colar','Ctrl+V'],['🔎','Pesquisar na web','']],
 erro:[['✅','recebimento',''],['🙈','Ignorar tudo',''],['📖','Adicionar ao dicionário','']],
 lixo:[['📂','Abrir',''],['🧹','Esvaziar Lixeira',''],['ℹ️','Propriedades','']]},
MENU={1:{2:'arq',3:'lixo',5:'img',9:'vazio'},2:{3:'sel',4:'img',7:'pag'},3:{6:'arq',7:'arq',8:'arq',9:'vazio'},4:{5:'sel',6:'erro',7:'sel',8:'img'}},
AVISO={1:{0:'📁 Pasta Fotos aberta',1:'🌐 Navegador aberto',4:'Janela fechada',6:'🔗 Abrindo o link…',7:'💾 Documento salvo'},2:{0:'🔎 Pronto para digitar',1:'👤 Entrando…',2:'📰 Abrindo a notícia…',5:'🛒 Adicionado ao carrinho',6:'✉️ Abrindo Contato…'},
 3:{0:'⬅️ Pasta anterior',1:'📁 Nova pasta criada',2:'Janela fechada',3:'📁 Abrindo Fotos…',4:'📁 Abrindo Músicas…',5:'📁 Abrindo Trabalhos…'},4:{0:'💾 Documento salvo',1:'Negrito ativado',2:'↩️ Ação desfeita',3:'🖨️ Enviando para a impressora…',4:'Documento fechado'}};
/* Clique duplo abre uma janelinha de verdade; arrastar mostra o resultado */
const ABRE={1:{0:['Fotos',I.pasta,'fotos'],1:['Navegador',I.web,'web']},3:{3:['Fotos',I.pasta,'fotos'],4:['Músicas',I.nota,'musica'],5:['Trabalhos',I.pasta,'docs']}},
PALAVRA={2:8,4:9},
ARRASTA={1:{10:['🗑️ Carta.txt foi para a Lixeira',3]},3:{10:['📁 Lista.txt agora está em Trabalhos',5],11:['📁 Planilha.xlsx agora está em Trabalhos',5]}};
function janelinha(a,x,y){
 const cor=['#F4C430','#0B7A69','#D9431B','#2b63b8','#9fd4ee','#C9A24B'];
 const corpo={
  fotos:'<div class="jfotos">'+cor.map((c,j)=>'<i style="background:linear-gradient('+(40+j*50)+'deg,'+c+','+cor[(j+2)%6]+')"></i>').join('')+'</div>',
  web:'<div class="jweb"><span class="url">www.techteach.com.br</span><b>Bem-vindo ao Portal Tech Teach</b><i></i><i></i><i class="c"></i></div>',
  musica:'<div class="jlista">'+['Abertura das aulas','Ritmo do teclado','Clique e som'].map((t,j)=>'<span>♪ '+t+'<small>3:0'+(j+2)+'</small></span>').join('')+'</div>',
  docs:'<div class="jdocs">'+[I.word,I.xls,I.pdf,I.txt].map(ic=>'<span>'+ic+'</span>').join('')+'</div>'
 }[a[2]];
 const el=document.createElement('div');el.className='pop janelinha';
 el.style.transformOrigin=(x-260)+'px '+(y-110)+'px';
 el.innerHTML='<div class="tit">'+a[1]+'<span>'+a[0]+'</span>'+ctl()+'</div>'+corpo;
 os.appendChild(el);
 setTimeout(()=>el.classList.add('sai'),1250);setTimeout(()=>el.remove(),1550);
}
/* Seleção, dica, cartão de tarefa e arrastar */
function selecionar(el){if(!os)return;os.querySelectorAll('.selec').forEach(e=>e.classList.remove('selec'));if(el)el.classList.add('selec')}
function dica(el){if(el)el.classList.add('brilho')}
function limpaDicas(){if(os)os.querySelectorAll('.brilho,.selec').forEach(e=>e.classList.remove('brilho','selec'))}
function tarefa(txt,n,T,need,mostra){
 if(!os)return;
 let c=os.querySelector('.tarefa');
 if(!txt){if(c)c.remove();return}
 if(!c){c=document.createElement('div');c.className='tarefa';c.setAttribute('data-n','');os.appendChild(c)}
 const ic={L:'<i class="mb L"></i>',R:'<i class="mb R"></i>',D:'<i class="mb L"></i><b>2×</b>',A:'<i class="mb L"></i><b>↔</b>'}[need];
 c.innerHTML='<span class="tn">'+n+'/'+T+'</span>'+(mostra?ic:'<i class="mb"></i>')+'<span class="tt">'+txt+'</span>';
 c.classList.remove('nova');void c.offsetWidth;c.classList.add('nova');
}
function arrastar(src,dst,ev,fim){
 if(!os)return;
 ev.preventDefault();
 const r=os.getBoundingClientRect(),q=src.getBoundingClientRect(),
  dx=(ev.clientX-q.left)/k,dy=(ev.clientY-q.top)/k,
  g=src.cloneNode(true),alvo=os.querySelector('[data-i="'+dst+'"]');
 g.removeAttribute('data-i');g.classList.add('fantasma');g.classList.remove('selec','brilho');g.style.width=q.width/k+'px';
 const pos=e=>{g.style.left=(e.clientX-r.left)/k-dx+'px';g.style.top=(e.clientY-r.top)/k-dy+'px'};
 pos(ev);os.appendChild(g);src.classList.add('arrastando');
 let moveu=false;const x0=ev.clientX,y0=ev.clientY;
 const sobre=e=>{const t=document.elementFromPoint(e.clientX,e.clientY);return !!(t&&alvo&&alvo.contains(t))};
 function mv(e){if(Math.abs(e.clientX-x0)+Math.abs(e.clientY-y0)>6)moveu=true;pos(e);if(alvo)alvo.classList.toggle('alvodrop',moveu&&sobre(e));e.preventDefault()}
 function up(e){
  removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);
  const ok=moveu&&sobre(e);g.remove();src.classList.remove('arrastando');if(alvo)alvo.classList.remove('alvodrop');
  fim(ok?'ok':moveu?'fora':'parado',e.clientX,e.clientY);
 }
 addEventListener('pointermove',mv,{passive:false});addEventListener('pointerup',up);addEventListener('pointercancel',up);
}
const st=document.querySelector('#ms'),sec=document.querySelector('#mouse'),fsb=document.querySelector('#mfs');
let os=null,k=1,mapa=0;
function fx(i,cx,cy){
 if(!os)return;
 const r=os.getBoundingClientRect(),x=(cx-r.left)/k,y=(cy-r.top)/k,m=MENU[mapa][i],el=document.createElement('div');
 os.querySelectorAll('.pop').forEach(e=>e.remove());
 if(mapa==1&&i==8){el.className='pop inicio';el.innerHTML='<span class="url">Pesquisar aplicativos e arquivos</span><b>Fixados</b><div>'+[[I.web,'Navegador'],[I.pasta,'Arquivos'],[I.word,'Editor'],[I.xls,'Planilhas'],[I.nota,'Músicas'],[I.lixo,'Lixeira'],[I.txt,'Notas'],[I.tt,'Aulas']].map(a=>'<span>'+a[0]+a[1]+'</span>').join('')+'</div><footer>👤 Aluno Tech Teach<span>⏻</span></footer>'}
 else if(ABRE[mapa]&&ABRE[mapa][i]){janelinha(ABRE[mapa][i],x,y);return}
 else if(PALAVRA[mapa]==i){const w=os.querySelector('[data-i="'+i+'"]');w.classList.add('marcada');setTimeout(()=>w.classList.remove('marcada'),1300);el.className='pop aviso';el.innerHTML=I.tt+'<span><b>TechTeach OS</b>🔤 Palavra selecionada</span>'}
 else if(ARRASTA[mapa]&&ARRASTA[mapa][i]){const a=ARRASTA[mapa][i],d=os.querySelector('[data-i="'+a[1]+'"]');if(d){d.classList.remove('pulo');void d.offsetWidth;d.classList.add('pulo')}el.className='pop aviso';el.innerHTML=I.tt+'<span><b>TechTeach OS</b>'+a[0]+'</span>'}
 else if(m){el.className='pop ctx';el.innerHTML=OPC[m].map((t,j)=>'<span'+(j?'':' class="on"')+'><i>'+t[0]+'</i>'+t[1]+'<kbd>'+t[2]+'</kbd></span>').join('');el.style.left=Math.max(4,Math.min(x,W-250))+'px';el.style.top=Math.max(4,Math.min(y,H-230))+'px'}
 else{el.className='pop aviso';el.innerHTML=I.tt+'<span><b>TechTeach OS</b>'+AVISO[mapa][i]+'</span>'}
 os.appendChild(el);setTimeout(()=>el.remove(),m?1700:1500);
}
function fit(){
 st.classList.toggle('pc',!!mapa);
 if(!os){st.style.height='';return}
 const largura=st.clientWidth;
 let z=largura/W;
 if(document.fullscreenElement==sec)z=Math.min(z,(innerHeight-(st.getBoundingClientRect().top-sec.getBoundingClientRect().top)-24)/H);
 k=Math.max(.55,z);
 const alt=Math.max(300,H*k);
 st.style.height=alt+4+'px';
 os.style.transform='scale('+k+')';
 os.style.left=Math.max(0,(largura-W*k)/2)+'px';os.style.top=(alt-H*k)/2+'px';
}
function montar(mp){
 mapa=mp;
 const w=document.createElement('div');w.className='mw';
 w.innerHTML='<div class="os m'+mp+'"'+(mp==1?' data-i="9"':'')+'>'+MAPA[mp]()+barra(mp)+'</div>';
 os=w.firstChild;return w;
}
function limpar(){mapa=0;os=null}

addEventListener('resize',fit);
document.addEventListener('fullscreenchange',()=>{fsb.textContent=document.fullscreenElement?'Sair da tela cheia':'⛶ Tela cheia';fit();setTimeout(fit,150)});
if(document.fullscreenEnabled){fsb.hidden=false;fsb.onclick=()=>document.fullscreenElement?document.exitFullscreen():sec.requestFullscreen()}
setInterval(()=>{if(os)os.querySelector('.hora .h').textContent=hora()},10000);
/* menus do jogo aparecem sempre com a tela alinhada à esquerda */
new MutationObserver(()=>{st.scrollLeft=0}).observe(document.querySelector('#mo'),{childList:true});
return {montar,limpar,fit,fx,selecionar,dica,limpaDicas,tarefa,arrastar};
})();
