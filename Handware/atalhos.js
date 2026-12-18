/* Aba 4: Atalhos. Cartões, busca, filtros, destaque animado e detector de atalhos.
   Os dados ficam em atalhos-dados.js. */
(function(){
var CATS=window.ATALHOS||[],
 q=function(s){return document.querySelector(s)},
 ld=function(k){try{return localStorage.getItem(k)}catch(e){return null}},
 sv=function(k,v){try{localStorage.setItem(k,v)}catch(e){}},
 calmo=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches,
 ehMac=/Mac|iPhone|iPad|iPod/.test(navigator.platform||navigator.userAgent||''),
 st={
  sis:ld('tt-at-sis')||(ehMac?'m':'w'),
  lang:ld('tt-at-lang')||'pt',
  ess:ld('tt-at-ess')==='1',
  view:ld('tt-at-vista')||'l',
  cat:ld('tt-at-cat')||(ehMac?'mac':'win'),
  q:'',det:false,combo:null
 },
 elQ=q('#aq'),elCat=q('#acat'),elList=q('#alist'),elBan=q('#aban'),elN=q('#an'),
 elSis=q('#asis'),elLang=q('#alang'),elLangW=q('#alangw'),elView=q('#aview'),
 elEss=q('#aess'),elDet=q('#adet'),elDetTxt=q('#adett');
if(!elList||!CATS.length)return;
if(!CATS.some(function(c){return c.id===st.cat}))st.cat=CATS[0].id;

/* Ícone e cor de cada categoria */
var ICONE={win:'⊞',mac:'⌘',txt:'Aa',nav:'www',word:'W',excel:'X',ppt:'P',outlook:'@',gdocs:'G',vscode:'</>',linux:'$_',simb:'Ç'},
 COR={win:'r',mac:'ink',txt:'hi',nav:'l',word:'r',excel:'hi',ppt:'l',outlook:'r',gdocs:'hi',vscode:'ink',linux:'l',simb:'hi'};
function corDe(c){return 'var(--'+(COR[c.id]||'l')+')'}

/* Lista única com todos os atalhos */
var ITENS=[];
CATS.forEach(function(c){c.grupos.forEach(function(g){g[1].forEach(function(e){ITENS.push({c:c,g:g[0],e:e})})})});
var chip=q('#atotal');if(chip)chip.textContent=Math.floor(ITENS.length/50)*50+'+';

function semAcento(s){s=String(s).toLowerCase();return s.normalize?s.normalize('NFD').replace(/[\u0300-\u036f]/g,''):s}
function esc(s){return String(s).replace(/[&<>"]/g,function(ch){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]})}

/* Teclas a mostrar, conforme o sistema e o idioma do Office */
function teclas(it){
 var c=it.c,e=it.e;
 if(c.sis!=='wm')return {k:e[0],mac:c.sis==='m',d:e[1],ess:e[2]};
 var k=st.sis==='m'?e[1]:((c.office&&st.lang==='pt'&&e[4])?e[4]:e[0]);
 return {k:k,mac:st.sis==='m',d:e[2],ess:e[3]};
}
/* Título curto do cartão: o começo da explicação */
function titulo(d){
 var m=/^(.{6,}?)(?::\s| \(|\. |, |\.$| — )/.exec(d),t=m?m[1]:d.replace(/\.$/,'');
 return t.length>64?t.slice(0,61).replace(/\s+\S*$/,'')+'…':t;
}
function visivel(it){var k=teclas(it);return k.k&&k.k!=='-'}

/* Teclas desenhadas como teclinhas 3D. --i dá a ordem da animação de apertar. */
var NOMES={Mais:'+',Menos:'−',Igual:'=',Vírgula:',',Ponto:'.','Ponto e vírgula':';',Setas:'← ↑ → ↓',Win:'⊞ Win',Super:'❖ Super',Espaço:'Espaço'},
 NOMES_MAC={Cmd:'⌘ cmd',Opt:'⌥ option',Ctrl:'⌃ control',Shift:'⇧ shift',Delete:'⌫ delete',Return:'↩ return',Esc:'esc',Tab:'⇥ tab'};
function desenha(k,mac){
 var i=0;
 return k.split(' / ').map(function(alt){
  return '<span class="aalt">'+alt.split(', ').map(function(passo){
   return passo.split('+').map(function(t){
    if(/^[a-zà-ú]/.test(t)&&t.length>1)return '<span class="amo">'+esc(t)+'</span>';
    var n=(mac&&NOMES_MAC[t])||NOMES[t]||(t.length===1?t.toUpperCase():t),
     largo=n.length>3?' w':'';
    return '<kbd class="'+(mac?'m':'')+largo+'" style="--i:'+(i++)+'">'+esc(n)+'</kbd>';
   }).join('<i class="amais">+</i>');
  }).join('<i class="adep">depois</i>')+'</span>';
 }).join('<span class="aou">ou</span>');
}

/* Marca no texto as palavras buscadas, ignorando acentos */
function marca(txt,busca){
 if(!busca.length)return esc(txt);
 var norm='',i,ini=[],marcado=new Array(txt.length);
 for(i=0;i<txt.length;i++)norm+=semAcento(txt[i]).charAt(0)||' ';
 busca.forEach(function(w){
  if(w.length<2)return;
  [w,w.length>=5?w.slice(0,-2):null].forEach(function(x){
   if(!x)return;var p=norm.indexOf(x);
   while(p>=0){for(var j=p;j<p+x.length;j++)marcado[j]=1;p=norm.indexOf(x,p+x.length)}
  });
 });
 var out='',dentro=false;
 for(i=0;i<txt.length;i++){
  if(marcado[i]&&!dentro){out+='<mark>';dentro=true}
  if(!marcado[i]&&dentro){out+='</mark>';dentro=false}
  out+=esc(txt[i]);
 }
 return out+(dentro?'</mark>':'');
}

/* ---------- Detector: aperte um atalho e veja o que ele faz ---------- */
var ORDEM=['Ctrl','Alt','Opt','Shift','Win','Cmd'],
 SETAS={ArrowLeft:'←',ArrowRight:'→',ArrowUp:'↑',ArrowDown:'↓'},
 PONT={',':'Vírgula','.':'Ponto',';':'Ponto e vírgula','=':'Igual','+':'Mais','-':'Menos'};
function lerEvento(e,mac){
 if(mac===undefined)mac=st.sis==='m';
 var mods=[];
 if(e.ctrlKey)mods.push('Ctrl');
 if(e.altKey)mods.push(mac?'Opt':'Alt');
 if(e.shiftKey)mods.push('Shift');
 if(e.metaKey)mods.push(mac?'Cmd':'Win');
 var c=e.code||'',k=e.key||'',cand=[];
 if(/^(Control|Alt|Shift|Meta|OS|AltGraph)/.test(k))return {mods:mods,cand:[],so:true};
 if(/^Key[A-Z]$/.test(c))cand.push(c.slice(3));
 else if(/^Digit\d$/.test(c))cand.push(c.slice(5));
 else if(/^Numpad\d$/.test(c))cand.push(c.slice(6));
 if(SETAS[k])cand.push(SETAS[k]);
 var map={' ':'Espaço',Enter:mac?'Return':'Enter',Escape:'Esc',Backspace:mac?'Delete':'Backspace',Delete:'Delete',Tab:'Tab',Home:'Home',End:'End',PageUp:'PgUp',PageDown:'PgDn',Insert:'Insert',PrintScreen:'PrtScn',Pause:'Pause'};
 if(map[k])cand.push(map[k]);
 if(/^F\d{1,2}$/.test(k))cand.push(k);
 if(c==='Equal'||c==='NumpadAdd')cand.push('Mais','Igual');
 if(c==='Minus'||c==='NumpadSubtract')cand.push('Menos');
 if(k.length===1){cand.push(k.toUpperCase());if(PONT[k])cand.push(PONT[k])}
 return {mods:mods,cand:cand,so:false};
}
function casa(k,combo){
 if(!k||k==='-')return false;
 return k.split(' / ').some(function(alt){
  if(alt.indexOf(', ')>=0)return false;
  var ts=alt.split('+'),tecla=ts.pop(),mods=ts.map(function(t){return t==='Super'?'Win':t});
  if(mods.length!==combo.mods.length||!mods.every(function(m){return combo.mods.indexOf(m)>=0}))return false;
  var T=tecla.toUpperCase();
  return combo.cand.some(function(x){
   x=x.toUpperCase();
   if(x===T)return true;
   if(T==='SETAS')return /^[←→↑↓]$/.test(x);
   var r=/^(\d)…(\d)$/.exec(tecla);
   return !!r&&/^\d$/.test(x)&&+x>=+r[1]&&+x<=+r[2];
  });
 });
}
function rotulo(combo,parcial){
 var ks=combo.mods.slice().sort(function(a,b){return ORDEM.indexOf(a)-ORDEM.indexOf(b)});
 if(combo.cand.length)ks.push(combo.cand[0]);
 return (ks.length?desenha(ks.join('+'),st.sis==='m'):'')+(parcial?'<i class="amais">+</i><span class="aesp">…</span>':'');
}
function ligarDetector(on){
 st.det=on;st.combo=null;
 elDet.classList.toggle('on',on);elDet.setAttribute('aria-pressed',on?'true':'false');
 elDetTxt.innerHTML=on?'<span class="aesp">Aperte uma combinação de teclas…</span>':'';
 elDetTxt.hidden=!on;
 if(on){elQ.value='';st.q='';elDet.focus()}
 render(true);
}
elDet.addEventListener('click',function(){ligarDetector(!st.det)});
document.addEventListener('keydown',function(e){
 if(!st.det||!mod.hidden)return;
 if(e.key==='Escape'&&!e.ctrlKey&&!e.altKey&&!e.shiftKey&&!e.metaKey&&st.combo&&st.combo.cand[0]==='Esc'){ligarDetector(false);return}
 e.preventDefault();e.stopPropagation();
 var combo=lerEvento(e);
 if(combo.so){elDetTxt.innerHTML='<span class="alive">'+rotulo(combo,true)+'</span>';return}
 st.combo=combo;
 elDetTxt.innerHTML='<span class="alive pop">'+rotulo(combo)+'</span><small>Aperte outro, ou Esc duas vezes para sair</small>';
 render(true);
},true);
document.addEventListener('pointerdown',function(e){if(st.det&&!e.target.closest('#adet,#asis,#alist,.amod'))ligarDetector(false)});

/* ---------- Botões ---------- */
CATS.forEach(function(c){
 var n=ITENS.filter(function(it){return it.c===c}).length,
  b=document.createElement('button');
 b.type='button';b.dataset.id=c.id;b.className='acb';b.style.setProperty('--cc',corDe(c));
 b.innerHTML='<span class="aico">'+esc(ICONE[c.id]||'•')+'</span>'+esc(c.nome)+'<small>'+n+'</small>';
 b.addEventListener('click',function(){st.cat=c.id;sv('tt-at-cat',c.id);elQ.value='';st.q='';if(st.det)ligarDetector(false);else render(true)});
 elCat.appendChild(b);
});
function seg(box,chave,salvar){
 [].forEach.call(box.querySelectorAll('button'),function(b){
  b.addEventListener('click',function(){st[chave]=b.dataset.v;sv(salvar,b.dataset.v);if(st.det)st.combo=null;render(true)});
 });
}
seg(elSis,'sis','tt-at-sis');seg(elLang,'lang','tt-at-lang');seg(elView,'view','tt-at-vista');
elEss.checked=st.ess;
elEss.addEventListener('change',function(){st.ess=elEss.checked;sv('tt-at-ess',st.ess?'1':'0');render(true)});
var tb=0;
elQ.addEventListener('input',function(){clearTimeout(tb);tb=setTimeout(function(){st.q=elQ.value.trim();if(st.det)ligarDetector(false);else render(true)},140)});

/* Tocar num cartão demonstra o atalho apertando as teclas */
elList.addEventListener('click',function(e){
 var c=e.target.closest('.ac');if(c)abreDetalhe(+c.dataset.n);
});
elList.addEventListener('keydown',function(e){
 var c=e.target.closest('.ac');if(c&&(e.key==='Enter'||e.key===' ')){e.preventDefault();abreDetalhe(+c.dataset.n)}
});

/* ---------- Destaque: um atalho essencial da categoria, que se aperta sozinho ---------- */
var spot={lista:[],i:0,timer:0};
function mostraSpot(){
 var box=q('#aspot');if(!box||!spot.lista.length)return;
 var k=teclas(spot.lista[spot.i%spot.lista.length]);
 box.querySelector('.asx').innerHTML='<div class="ak demo">'+desenha(k.k,k.mac)+'</div><p>'+esc(k.d)+'</p>';
}
function proxSpot(){spot.i++;mostraSpot()}
function iniciaSpot(lista){
 clearInterval(spot.timer);
 spot.lista=lista.filter(function(it){return teclas(it).ess&&teclas(it).k.indexOf('clique')<0});
 if(!spot.lista.length)spot.lista=lista.slice();
 spot.i=Math.floor(Math.random()*spot.lista.length);
 mostraSpot();
 if(!calmo&&spot.lista.length>1)spot.timer=setInterval(function(){if(!document.hidden)proxSpot()},5200);
}

/* ---------- Detalhe: clicou no atalho, abre a explicação completa ---------- */
var vistos=[],det={i:-1,testando:false,ultimo:null},
 mod=document.createElement('div');
mod.className='amod';mod.hidden=true;
mod.innerHTML='<div class="amcx" role="dialog" aria-modal="true" aria-labelledby="amt" tabindex="-1"></div>';
document.body.appendChild(mod);
var cx=mod.firstChild;
function nomeTecla(t,mac){
 if(t==='Setas')return 'uma das setas';
 var n=(mac&&NOMES_MAC[t])||NOMES[t]||(t.length===1?t.toUpperCase():t);
 return n.replace(/^[^\w\dÀ-ú]+ /,'');
}
function passos(k,mac){
 var alt=k.split(' / ')[0],seq=alt.split(', '),out=[];
 seq.forEach(function(p,ix){
  var ts=p.split('+'),fim=ts.pop(),pre=seq.length>1?(ix?'Depois, ':'Primeiro, '):'';
  var acao=/^clique|clique$/.test(fim)?(fim==='clique'?'clique com o mouse':'dê um '+fim):/^roda/.test(fim)?'gire a '+fim:/arrastar/.test(fim)?'clique e arraste com o mouse':(fim==='Setas'?'aperte uma das setas <kbd>←</kbd><kbd>↑</kbd><kbd>→</kbd><kbd>↓</kbd>':'aperte <kbd>'+esc(nomeTecla(fim,mac))+'</kbd>');
  if(!ts.length){out.push(pre+acao+(seq.length>1?' e solte.':'.'));return}
  var seg=ts.map(function(t){return '<kbd>'+esc(nomeTecla(t,mac))+'</kbd>'}).join(' e ');
  out.push(pre+'segure '+seg+(ts.length>1?' (juntas)':'')+'.');
  out.push('Sem soltar, '+acao+'.');
  out.push('Solte tudo. Pronto!');
 });
 return out.map(function(t){return t.charAt(0).toUpperCase()+t.slice(1)});
}
function outros(it){
 var c=it.c,e=it.e,lin=[];
 if(c.sis!=='wm')return '';
 var w=e[0],m=e[1],p=e[4];
 if(c.office){
  if(p&&p!==w){
   if(p!=='-')lin.push(['⊞ Windows · Office em português',desenha(p,false)]);
   lin.push(['⊞ Windows · Office em inglês',w==='-'?'<span class="anone">sem atalho padrão</span>':desenha(w,false)]);
  }else lin.push(['⊞ Windows',w==='-'?'<span class="anone">sem atalho padrão</span>':desenha(w,false)]);
 }else lin.push(['⊞ Windows',w==='-'?'<span class="anone">sem atalho padrão</span>':desenha(w,false)]);
 lin.push(['⌘ Mac',m==='-'?'<span class="anone">sem atalho padrão</span>':desenha(m,true)]);
 return '<div class="amsec"><h5>Em cada sistema</h5><ul class="amos">'+lin.map(function(l){return '<li><span>'+l[0]+'</span><div class="ak">'+l[1]+'</div></li>'}).join('')+'</ul></div>';
}
function abreDetalhe(i){
 if(i<0||i>=vistos.length)return;
 det.i=i;det.testando=false;det.ultimo=document.activeElement&&document.activeElement.closest&&document.activeElement.closest('.ac')?document.activeElement:det.ultimo;
 var it=vistos[i],k=teclas(it),c=it.c,
  testavel=k.k.split(' / ').some(function(a){return a.indexOf(', ')<0&&!/^(Win|Super)\b/.test(a)&&a.split('+').every(function(t){return !(/^[a-zà-ú]/.test(t)&&t.length>1)})});
 cx.style.setProperty('--cc',corDe(c));
 cx.innerHTML=
  '<div class="amh"><span class="aico">'+esc(ICONE[c.id]||'•')+'</span><span class="amcat">'+esc(c.nome)+' · '+esc(it.g)+'</span>'+
   '<button type="button" class="amx" aria-label="Fechar">✕</button></div>'+
  '<div class="amk"><div class="ak demo grande">'+desenha(k.k,k.mac)+'</div></div>'+
  (k.ess?'<p class="ames">★ Essencial: vale a pena decorar</p>':'')+
  '<h3 id="amt">'+esc(titulo(k.d))+'</h3>'+
  '<p class="amd">'+esc(k.d)+'</p>'+
  '<div class="amsec"><h5>Como fazer</h5><ol class="ampas">'+passos(k.k,k.mac).map(function(p){return '<li>'+p+'</li>'}).join('')+'</ol>'+
   (k.k.indexOf(' / ')>=0?'<p class="amobs">Os outros jeitos que aparecem em cima, separados por “ou”, fazem a mesma coisa.</p>':'')+'</div>'+
  outros(it)+
  (testavel?'<div class="amtest" id="amtest"><button type="button" class="go amtb">▶ Testar agora</button><p class="amtr" aria-live="polite">Clique em Testar e aperte o atalho no teclado.</p></div>':'')+
  '<div class="amnav"><button type="button" class="amp" '+(i?'':'disabled')+'>‹ Anterior</button><span>'+(i+1)+' de '+vistos.length+'</span><button type="button" class="amn" '+(i<vistos.length-1?'':'disabled')+'>Próximo ›</button></div>';
 cx.querySelector('.amx').onclick=fechaDetalhe;
 cx.querySelector('.amp').onclick=function(){abreDetalhe(det.i-1)};
 cx.querySelector('.amn').onclick=function(){abreDetalhe(det.i+1)};
 var tb=cx.querySelector('.amtb');
 if(tb)tb.onclick=function(){
  det.testando=true;
  cx.querySelector('#amtest').className='amtest on';
  cx.querySelector('.amtr').innerHTML='Valendo! Aperte <b>'+esc(titulo(k.d).toLowerCase())+'</b> agora…';
 };
 if(mod.hidden){
  mod.hidden=false;document.documentElement.classList.add('amopen');
  if(!calmo){mod.classList.remove('in');void mod.offsetWidth;mod.classList.add('in')}
 }else if(!calmo){cx.classList.remove('troca');void cx.offsetWidth;cx.classList.add('troca')}
 cx.focus();
}
function fechaDetalhe(){
 if(mod.hidden)return;
 mod.hidden=true;det.testando=false;document.documentElement.classList.remove('amopen');
 var alvo=elList.querySelector('.ac[data-n="'+det.i+'"]');if(alvo)alvo.focus();
}
mod.addEventListener('click',function(e){if(e.target===mod)fechaDetalhe()});
document.addEventListener('keydown',function(e){
 if(mod.hidden)return;
 if(det.testando){
  var it=vistos[det.i],k=teclas(it),mac=it.c.sis==='m'||(it.c.sis==='wm'&&st.sis==='m'),
   combo=lerEvento(e,mac);
  if(combo.so)return;
  e.preventDefault();e.stopPropagation();
  var r=cx.querySelector('.amtr'),box=cx.querySelector('#amtest');
  if(casa(k.k,combo)){
   det.testando=false;box.className='amtest ok';
   r.innerHTML='✓ Acertou! Você apertou '+rotuloCom(combo,mac)+'.';
  }else{
   box.className='amtest on bad';void box.offsetWidth;box.className='amtest on erro';
   r.innerHTML='Você apertou '+rotuloCom(combo,mac)+'. Não é esse; tente de novo!';
  }
  return;
 }
 if(e.key==='Escape'){e.preventDefault();fechaDetalhe()}
 else if(e.key==='ArrowRight'){e.preventDefault();abreDetalhe(det.i+1)}
 else if(e.key==='ArrowLeft'){e.preventDefault();abreDetalhe(det.i-1)}
 else if(e.key==='Tab'){
  var f=[].filter.call(cx.querySelectorAll('button'),function(b){return !b.disabled});
  if(!f.length)return;
  if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f[f.length-1].focus()}
  else if(!e.shiftKey&&document.activeElement===f[f.length-1]){e.preventDefault();f[0].focus()}
 }
},true);
function rotuloCom(combo,mac){
 var ks=combo.mods.slice().sort(function(a,b){return ORDEM.indexOf(a)-ORDEM.indexOf(b)});
 if(combo.cand.length)ks.push(combo.cand[0]);
 return '<span class="ak inl">'+desenha(ks.join('+'),mac)+'</span>';
}

/* ---------- Desenhar ---------- */
function render(animar){
 var cat=CATS.filter(function(c){return c.id===st.cat})[0],
  busca=semAcento(st.q).split(/\s+/).filter(Boolean),
  global=busca.length>0||st.det;
 [].forEach.call(elCat.children,function(b){var on=!global&&b.dataset.id===st.cat;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false');if(on&&animar&&b.scrollIntoView&&elCat.scrollWidth>elCat.clientWidth)elCat.scrollLeft=b.offsetLeft-elCat.clientWidth/2+b.offsetWidth/2});
 [[elSis,'sis'],[elLang,'lang'],[elView,'view']].forEach(function(p){
  [].forEach.call(p[0].querySelectorAll('button'),function(b){var on=b.dataset.v===st[p[1]];b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false')});
 });
 elSis.parentNode.hidden=!global&&cat.sis!=='wm';
 elLangW.hidden=st.sis==='m'||!(global||cat.office);
 elList.className='alist'+(st.view==='l'?' lista':'');

 var lista=ITENS.filter(function(it){
  if(!global&&it.c!==cat)return false;
  if(st.det&&it.c.sis!=='wm'&&it.c.sis!=='l'&&it.c.sis!==st.sis)return false;
  if(!visivel(it))return false;
  var k=teclas(it);
  if(st.ess&&!k.ess)return false;
  if(st.det)return !!st.combo&&casa(k.k,st.combo);
  if(busca.length){
   var palheiro=semAcento([k.k,k.d,it.g,it.c.nome].join(' '));
   /* "imprimir" também acha "imprime"; "copiar" acha "copia" */
   return busca.every(function(w){return palheiro.indexOf(w)>=0||(w.length>=5&&!/[+\d]/.test(w)&&palheiro.indexOf(w.slice(0,-2))>=0)});
  }
  return true;
 });

 /* Painel do topo */
 clearInterval(spot.timer);
 if(global){
  var tit=st.det?'Detector de atalhos':'Resultados da busca',
   sub=st.det?'Atalhos do próprio sistema, como '+(st.sis==='m'?'Cmd+Tab e Cmd+Espaço':'Win+L e Alt+Tab')+', são tratados antes de chegar ao navegador, e o detector não consegue vê-los. Para esses, use a busca.':'Procurando em todas as categorias por “'+st.q+'”.';
  elBan.style.setProperty('--cc',st.det?'var(--l)':'var(--r)');
  elBan.innerHTML='<div class="abi">'+(st.det?'⌨':'⌕')+'</div><div class="abt"><h3>'+esc(tit)+'</h3><p class="anum">'+(st.det&&!st.combo?'esperando uma tecla…':lista.length+(lista.length===1?' atalho encontrado':' atalhos encontrados'))+'</p><p class="anota">'+esc(sub)+'</p></div>';
 }else{
  var todos=ITENS.filter(function(it){return it.c===cat&&visivel(it)}),
   nEss=todos.filter(function(it){return teclas(it).ess}).length,
   nota=cat.nota||'';
  if(cat.office&&st.sis==='w')nota=(nota?nota+' ':'')+'Não sabe o idioma do seu Office? Olhe o botão de Negrito: se mostra N, é português; se mostra B, é inglês. Passe o mouse sobre um botão do Office para ver o atalho dele.';
  elBan.style.setProperty('--cc',corDe(cat));
  elBan.innerHTML='<div class="abi">'+esc(ICONE[cat.id]||'•')+'</div><div class="abt"><h3>'+esc(cat.nome)+'</h3><p class="anum"><b>'+todos.length+'</b> atalhos · <b>'+nEss+'</b> essenciais ★</p>'+(nota?'<p class="anota">'+esc(nota)+'</p>':'')+'</div>'+
   '<div class="aspot" id="aspot"><div class="ash"><span>Experimente</span><button type="button" class="anx" aria-label="Mostrar outro atalho">→</button></div><div class="asx" aria-live="polite"></div></div>';
  elBan.querySelector('.anx').addEventListener('click',function(){clearInterval(spot.timer);proxSpot()});
  iniciaSpot(todos);
 }
 if(animar&&!calmo){elBan.classList.remove('in');void elBan.offsetWidth;elBan.classList.add('in')}

 elN.textContent=st.det&&!st.combo?'':lista.length+(lista.length===1?' atalho':' atalhos');
 if(st.det&&!st.combo){elList.innerHTML='<p class="avazio"><span class="abig">⌨</span>Aperte uma combinação, como <kbd>Ctrl</kbd> <i class="amais">+</i> <kbd>Z</kbd> ou <kbd>F2</kbd>, e veja aqui o que ela faz.</p>';return}
 if(!lista.length){
  elList.innerHTML='<p class="avazio"><span class="abig">'+(st.det?'?':'⌕')+'</span>'+(st.det?'Esse atalho não está na lista. Talvez ele não exista neste sistema, ou seja de um programa que não está aqui.':'Nenhum atalho encontrado. Tente outra palavra, como “copiar”, “print” ou “negrito”'+(st.ess?', ou desligue “Só os essenciais”':'')+'.')+'</p>';
  return;
 }

 /* Agrupa e desenha os cartões */
 var grupos=[],atual=null;
 lista.forEach(function(it){
  var nome=(global?it.c.nome+' · ':'')+it.g;
  if(!atual||atual.nome!==nome){atual={nome:nome,c:it.c,itens:[]};grupos.push(atual)}
  atual.itens.push(it);
 });
 var html='',n=0;vistos=[];
 grupos.forEach(function(g){
  html+='<section class="agp" style="--cc:'+corDe(g.c)+'"><h4 class="agr"><span>'+esc(g.nome)+'</span><em>'+g.itens.length+'</em></h4><ul class="al">'+(st.view==='l'?'<li class="ahd" aria-hidden="true"><span>Teclas</span><span>O que faz</span></li>':'');
  g.itens.forEach(function(it){
   vistos.push(it);
   var k=teclas(it),d=animar&&!calmo?Math.min(n++,24)*28:0;
   var tt=titulo(k.d);
   html+='<li class="ac'+(k.ess?' es':'')+(animar&&!calmo?' ent':'')+'" style="--d:'+d+'ms" tabindex="0" role="button" data-n="'+(vistos.length-1)+'" aria-label="'+esc(tt)+': ver detalhes">'+
    '<div class="ak">'+desenha(k.k,k.mac)+'</div><div class="atx"><p class="ad">'+marca(tt,busca)+'</p>'+(semAcento(k.d).replace(/\.$/,'')!==semAcento(tt)?'<p class="adf">'+marca(k.d,busca)+'</p>':'')+'</div><span class="amais-info" aria-hidden="true">ver detalhes ›</span>'+
    (k.ess?'<span class="aes" title="Essencial: vale decorar">★</span>':'')+'</li>';
  });
  html+='</ul></section>';
 });
 elList.innerHTML=html;
}
render(false);
})();
