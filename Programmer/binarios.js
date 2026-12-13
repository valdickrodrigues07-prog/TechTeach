/* Trilha Binários: painel de bits, desafios e tradutor. Carregado por index.html, depois de script.js. */
(()=>{
const q=s=>document.querySelector(s),PESOS=[128,64,32,16,8,4,2,1];
const bin=n=>n.toString(2).padStart(8,'0');
const soma=v=>v?PESOS.filter((p,i)=>v&(128>>i)).join(' + '):'0';

/* Oito interruptores. "aoMudar" recebe o valor de 0 a 255. */
function painel(el,aoMudar){
let v=0;
const bts=PESOS.map(p=>{
const b=document.createElement('button');b.type='button';b.className='bit';
b.innerHTML='<small>'+p+'</small><b>0</b>';
b.onclick=()=>{v^=p;pintar()};
el.append(b);return b
});
function pintar(){
bts.forEach((b,i)=>{const on=!!(v&PESOS[i]);b.querySelector('b').textContent=on?1:0;b.setAttribute('aria-pressed',on);b.setAttribute('aria-label','Bit de valor '+PESOS[i]+(on?', ligado':', desligado'))});
aoMudar(v)
}
pintar();
return{get valor(){return v},zerar(){v=0;pintar()}}
}

/* Painel livre */
const livre=painel(q('#bx'),v=>{
const letra=v>32&&v<127?' · letra: '+String.fromCharCode(v):'';
q('#bxr').innerHTML='<b>'+v+'</b><span>'+bin(v)+' = '+soma(v)+letra+'</span>'
});
q('#bxz').onclick=livre.zerar;

/* Desafios. tipo "bits": ligar interruptores; "num": responder em decimal; "bin": responder em binário; "txt": responder com texto. */
const NV=[
{tipo:'bits',alvo:1,t:'Cada interruptor é um bit: desligado vale 0, ligado vale o número em cima dele. Forme o número 1.',d:'O bit mais à direita vale 1.'},
{tipo:'bits',alvo:5,t:'Agora forme o número 5 somando os valores dos bits ligados.',d:'5 = 4 + 1.'},
{tipo:'bits',alvo:10,t:'Forme o número 10.',d:'10 = 8 + 2.'},
{tipo:'num',per:'00000111',alvo:7,t:'Caminho inverso: que número decimal é este binário?',d:'Some 4, 2 e 1.'},
{tipo:'bits',alvo:42,t:'Forme o número 42.',d:'Comece pelo maior valor que cabe (32) e veja quanto falta.'},
{tipo:'num',per:'01100100',alvo:100,t:'Que número decimal é este binário?',d:'Os bits ligados valem 64, 32 e 4.'},
{tipo:'bin',per:'13',alvo:13,t:'Escreva este número em binário.',d:'13 = 8 + 4 + 1. Onde não usar o valor, escreva 0.'},
{tipo:'bits',alvo:255,t:'Qual é o maior número que cabe em 8 bits (1 byte)? Ele é o 255: forme esse número.',d:'Ligue tudo.'},
{tipo:'bin',per:'0101 + 0011',alvo:8,t:'Some em binário. Regra: 1 + 1 = 10, ou seja, escreve 0 e "vai 1".',d:'Some da direita para a esquerda, levando o "vai 1" para a próxima coluna.'},
{tipo:'bin',per:'1011 + 0110',alvo:17,t:'Mais uma soma. Atenção: o resultado ganha um bit a mais.',d:'O resultado tem 5 bits.'},
{tipo:'bits',alvo:65,t:'Computadores guardam letras como números. Na tabela ASCII, A é 65. Escreva a letra A em bits.',d:'65 = 64 + 1.'},
{tipo:'txt',per:'01010100 01010101 01011000',alvo:'TUX',t:'Decifre a mensagem. Cada grupo de 8 bits é uma letra maiúscula: A = 65, B = 66, C = 67 e assim por diante.',d:'Os grupos valem 84, 85 e 88. Conte a partir de A = 65.'},
{tipo:'bin',per:'Oi',alvo:'0100111101101001',t:'Desafio final: escreva a palavra em binário, com 8 bits por letra. O vale 79 e i vale 105.',d:'79 = 64 + 8 + 4 + 2 + 1 e 105 = 64 + 32 + 8 + 1. Pode separar os dois grupos com espaço.'}
];
const CHAVE='tt-bin';
let feitos=new Set(),cur=0;
try{feitos=new Set(JSON.parse(localStorage.getItem(CHAVE))||[])}catch(e){}

const st=(m,c)=>{const e=q('#bst');e.textContent=m;e.className=c||''};
const jogo=painel(q('#bj'),v=>{q('#bjv').textContent='Você formou: '+v});

function marcar(){
document.querySelectorAll('#bl button').forEach((b,i)=>{b.className=(i==cur?'on ':'')+(feitos.has(i)?'dn':'');b.setAttribute('aria-label','Nível '+(i+1)+(feitos.has(i)?', concluído':''))})
}
function carregar(i){
cur=i;const n=NV[i],bits=n.tipo=='bits';
q('#bt').textContent='Nível '+(i+1)+' de '+NV.length;
q('#btx').textContent=n.t;
q('#bper').textContent=bits?n.alvo:n.per;
q('#bj').hidden=q('#bjv').hidden=!bits;
q('#bresp').hidden=bits;
const r=q('#br');r.value='';r.inputMode=n.tipo=='txt'?'text':'numeric';
r.placeholder=n.tipo=='num'?'número decimal':n.tipo=='txt'?'palavra':'zeros e uns';
jogo.zerar();q('#bnx').hidden=true;st('');marcar()
}
function certo(n){
if(n.tipo=='bits')return jogo.valor===n.alvo;
const r=q('#br').value.trim();
if(n.tipo=='txt')return r.toUpperCase()===n.alvo;
if(n.tipo=='num')return /^\d+$/.test(r)&&+r===n.alvo;
const b=r.replace(/\s/g,'');
if(!/^[01]+$/.test(b))return false;
return typeof n.alvo=='string'?b===n.alvo:parseInt(b,2)===n.alvo
}
function conferir(){
const n=NV[cur];
if(n.tipo!='bits'&&!q('#br').value.trim())return st('Escreva sua resposta primeiro.','no');
if(!certo(n))return st(n.tipo=='bits'?(jogo.valor>n.alvo?'Passou do número. Desligue algum bit.':'Ainda falta. Ligue mais bits.'):'Ainda não. Confira os valores de cada posição.','no');
feitos.add(cur);
try{localStorage.setItem(CHAVE,JSON.stringify([...feitos]))}catch(e){}
const av=q('#bav');av.classList.remove('hop');void av.getBoundingClientRect();av.classList.add('hop');
st(feitos.size==NV.length?'Parabéns! Você concluiu todos os níveis de binários.':'Acertou!','ok');
q('#bnx').hidden=cur>=NV.length-1;marcar()
}
NV.forEach((_,i)=>{const b=document.createElement('button');b.type='button';b.textContent=i+1;b.onclick=()=>carregar(i);q('#bl').append(b)});
q('#bok').onclick=conferir;
q('#br').onkeydown=e=>{if(e.key=='Enter')conferir()};
q('#bdica').onclick=()=>st(NV[cur].d);
q('#blimpa').onclick=()=>{jogo.zerar();q('#br').value='';st('')};
q('#bnx').onclick=()=>carregar(cur+1);
const primeiro=NV.findIndex((_,i)=>!feitos.has(i));
carregar(primeiro<0?0:primeiro);

/* Tradutor nos dois sentidos, em UTF-8 */
const txt=q('#btxt'),cod=q('#bcod'),aviso=q('#btav');
txt.oninput=()=>{aviso.textContent='';cod.value=[...new TextEncoder().encode(txt.value)].map(bin).join(' ')};
cod.oninput=()=>{
const b=cod.value.replace(/\s/g,'');
if(/[^01]/.test(b)){aviso.textContent='Use apenas 0 e 1.';return}
aviso.textContent=b.length%8?'Faltam bits para completar o último grupo de 8.':'';
const bytes=(b.match(/[01]{8}/g)||[]).map(x=>parseInt(x,2));
txt.value=new TextDecoder().decode(new Uint8Array(bytes))
};
txt.value='Tux';txt.oninput();
})();
