const $ = seletor => document.querySelector(seletor);
const sacola = $('dialog');
const valor = new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});
let qtd = 0;
function atualizar(n, concluido=false) {
  qtd = Math.max(0,Math.min(99,n));
  $('#contador').textContent = $('output').textContent = qtd;
  $('#mais').disabled = qtd === 99;
  $('.total strong').textContent = valor.format(qtd*8.90);
  $('.itens').hidden = !qtd;
  $('.vazia').hidden = !!qtd;
  $('#titulo').textContent = concluido?'Simulação concluída':'Sua sacola';
  $('.vazia p').textContent = concluido?'Tudo certo! Seu pedido foi apenas um teste. Nenhum pagamento foi feito.':'A sacola está vazia. Que tal uma Cocobá gelada?';
  if(!qtd && sacola.open) $('#continuar').focus();
}
$('[data-abrir]').onclick=()=>{atualizar(qtd); sacola.showModal()};
document.querySelectorAll('[data-comprar]').forEach(botao=>{
  botao.onclick=()=>{atualizar(qtd+1); sacola.showModal()};
});
$('#fechar').onclick=$('#continuar').onclick=()=>sacola.close();
$('#mais').onclick=()=>atualizar(qtd+1);
$('#menos').onclick=()=>atualizar(qtd-1);
$('#finalizar').onclick=()=>atualizar(0,true);
sacola.onclick=e=>{if(e.clientX<sacola.getBoundingClientRect().left)sacola.close()};
let d='';
for(let i=0;i<240;i++){
  const a=Math.PI*i/120,r=67+2.2*Math.cos(a*20);
  d+=(i?'L':'M')+(70+Math.cos(a)*r)+' '+(70+Math.sin(a)*r);
}
$('#contorno').setAttribute('d',d+'Z');
