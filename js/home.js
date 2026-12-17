(function(){
  /* ===== logo embutida (convertida em URL curta pra não pesar o DOM) ===== */
  var PX='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
  /* favicon agora é servido por <link rel="icon"> estático no <head> */

  var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var deskQ=window.matchMedia('(min-width:941px)');
  function desktop(){return deskQ.matches;}

  var sceneHome=document.getElementById('scene-home');
  var sceneWa=document.getElementById('scene-wa');
  var sceneCta=document.getElementById('scene-cta');

  function sb(){return '<div class="statusbar"><span>09:41</span><span>▲ ● ▮</span></div>';}
  function wave(){var h=[6,10,14,9,16,12,7,13,17,10,6,12,15,8,11,14,7],s='';for(var i=0;i<h.length;i++)s+='<i style="height:'+h[i]+'px"></i>';return '<div class="wave">'+s+'</div>';}

  var HOME_HTML=(function(){
    var apps=['📷 Câmera','🎵 Música','🗺 Mapas','📧 Email','🏦 Banco','📅 Agenda','⚙️ Ajustes'],g='';
    for(var i=0;i<3;i++){var p=apps[i].split(' ');g+='<div class="app"><div class="app-icon">'+p[0]+'</div>'+p[1]+'</div>';}
    g+='<div class="app app-wa"><div class="app-icon">💬</div>WhatsApp<span class="badge-n">1</span></div>';
    for(var j=3;j<apps.length;j++){var q=apps[j].split(' ');g+='<div class="app"><div class="app-icon">'+q[0]+'</div>'+q[1]+'</div>';}
    return sb()+'<div class="home"><div class="home-clock">09:41</div><div class="home-date">sábado, 18 de julho</div><div class="app-grid">'+g+'</div><div class="home-hint">1 mensagem nova do Amplia Finanças</div></div>';
  })();
  sceneHome.innerHTML=HOME_HTML;
  sceneCta.innerHTML=sb()+'<div class="scene-cta"><img class="logo" src="'+PX+'" alt="Logo Amplia Finanças"><b>Pronto pra conversar com seu dinheiro?</b><p>Uma mensagem e o primeiro registro já acontece.</p></div>';

  /* ===== conversa ===== */
  function card(t,tag,body){return '<div class="msg msg-bot msg-card"><div class="mc-top"><b>'+t+'</b>'+(tag?'<span class="tag">'+tag+'</span>':'')+'</div><div class="mc-body">'+body+'</div></div>';}
  function row(c,l,v){return '<div class="row"><span class="lbl"><span class="dot" style="background:'+c+'"></span>'+l+'</span><span class="val">'+v+'</span></div>';}
  function bar(l,p,v,w){return '<div class="bar"><div class="bt"><span>'+l+'</span><em>'+v+'</em></div><div class="track"><div class="fill'+(w?' warn':'')+'" style="width:'+p+'%"></div></div></div>';}

  var CONVO=[
    {id:'intro',m:[
      '<div class="msg msg-sys">Hoje, 09:41</div>',
      '<div class="contact-card"><img class="logo" src="'+PX+'" alt="Logo Amplia Finanças"><b>Amplia Finanças</b><span>MVP em testes · assistente financeiro</span></div>',
      '<div class="msg msg-bot">Oi! Eu sou o <b>Amplia</b>. Manda um gasto, uma entrada, um áudio ou um comprovante — eu organizo.</div>',
      '<div class="msg msg-bot">E quando quiser entender alguma coisa, é só perguntar em português mesmo.</div>'
    ]},
    {id:'registro',m:[
      '<div class="msg msg-sys">Registrar é uma frase</div>',
      '<div class="msg msg-user">gastei 25 no iFood</div>',
      '<div class="msg msg-bot">Registrado: <span class="money">R$ 25,00</span> no iFood. Categoria: alimentação.</div>',
      '<div class="msg msg-bot">Mais um jantar patrocinado pela preguiça.</div>',
      '<div class="msg msg-user">recebi 300 de freela</div>',
      '<div class="msg msg-bot">Entrada registrada: <span class="money">R$ 300,00</span> de freela. Hoje o caixa veio trabalhar, não só sofrer.</div>'
    ]},
    {id:'midia',m:[
      '<div class="msg msg-sys">Áudio, Pix e arquivo</div>',
      '<div class="msg msg-user msg-audio"><span class="play">▶</span>'+wave()+'<span style="font-family:var(--mono);font-size:.67rem;color:rgba(7,17,13,.5)">0:07</span></div>',
      '<div class="msg msg-user msg-doc"><span class="doc-ic">📄</span><span>isso foi material pro cliente João<small>comprovante-pix.pdf · 1 página</small></span></div>',
      '<div class="msg msg-bot">Áudio e comprovante lidos. Registrei <span class="money">R$ 286,50</span> em material para o cliente João.</div>',
      '<div class="msg msg-bot">Nem todo Pix precisa virar arqueologia no extrato.</div>'
    ]},
    {id:'panorama',m:[
      '<div class="msg msg-sys">Panorama de contas</div>',
      '<div class="msg msg-user">quanto eu tenho no total?</div>',
      card('Panorama de hoje','4 contas',
        row('#ff7a2f','Inter','R$ 620,40')+
        row('#8b5cf6','Nubank','R$ 158,20')+
        row('#2f7bff','Caixa · salário','R$ 1.240,00')+
        row('#3de394','Carteira','R$ 80,00')+
        '<div class="mc-total"><span>Disponível agora</span><b>R$ 2.098,60</b></div>'+
        '<div class="row" style="margin-top:4px"><span class="lbl" style="color:rgba(7,17,13,.5)">Reserva (fora da folga)</span><span class="val" style="color:rgba(7,17,13,.5)">R$ 1.500,00</span></div>'),
      '<div class="msg msg-bot">Espalhado em quatro lugares, seu dinheiro parecia menos do que é — e o da reserva parecia gastável.</div>'
    ]},
    {id:'paraonde',m:[
      '<div class="msg msg-sys">Para onde o dinheiro foi</div>',
      '<div class="msg msg-user">para onde meu dinheiro foi esse mês?</div>',
      card('Julho · por categoria','R$ 3.486',
        bar('Alimentação e delivery',38,'R$ 1.324')+
        bar('Cartão parcelado',21,'R$ 732')+
        bar('Transporte',17,'R$ 593')+
        bar('Assinaturas',12,'R$ 418')+
        bar('Outros',12,'R$ 419')),
      '<div class="msg msg-bot">Delivery subiu <span class="money">31%</span> contra junho. E tem <span class="money">R$ 39,90</span> de uma assinatura que você não usa desde março.</div>',
      '<div class="msg msg-bot">Seu mês não caiu por azar. Caiu por repetição com carisma.</div>'
    ]},
    {id:'cartao',m:[
      '<div class="msg msg-sys">Cartões e faturas</div>',
      '<div class="msg msg-user">como está meu cartão?</div>',
      card('Nubank','fecha em 7 dias',
        '<div class="row"><span class="lbl">Limite total</span><span class="val">R$ 3.000,00</span></div>'+
        '<div class="row"><span class="lbl">Fatura aberta</span><span class="val">R$ 812,40</span></div>'+
        '<div class="row"><span class="lbl">Parcelas futuras</span><span class="val">R$ 246,00</span></div>'+
        bar('Limite usado',27,'R$ 812 de R$ 3.000')+
        '<div class="row" style="color:rgba(7,17,13,.5)"><span class="lbl" style="color:rgba(7,17,13,.5)">Fecha dia 25 · Vence dia 10</span></div>'),
      '<div class="msg msg-bot">O roxinho ainda está comportado. O problema mora no parcelado que já está reservado pro mês que vem.</div>'
    ]},
    {id:'metas',m:[
      '<div class="msg msg-sys">Metas protegidas</div>',
      '<div class="msg msg-user">quero gastar até 500 no Amex</div>',
      '<div class="msg msg-bot">Missão criada: teto de <span class="money">R$ 500,00</span>/mês no Amex. Vou avisar antes de estourar, não depois.</div>',
      card('Meta · Amex','12 dias restantes',
        bar('Usado até agora',56,'R$ 281 de R$ 500')+
        '<div class="row"><span class="lbl">Ritmo atual projeta</span><span class="val" style="color:#b7791a">R$ 604 no mês</span></div>'),
      '<div class="msg msg-bot">No ritmo de hoje, você estoura em <span class="money">R$ 104</span>. Ainda dá tempo de segurar.</div>'
    ]},
    {id:'simulacao',m:[
      '<div class="msg msg-sys">Simulação de compra</div>',
      '<div class="msg msg-user">posso comprar um tênis de 280?</div>',
      card('Simulação · R$ 280','à vista',
        '<div class="row"><span class="lbl">Folga do mês</span><span class="delta"><s>R$ 423</s> → <b>R$ 143</b></span></div>'+
        '<div class="row"><span class="lbl">Meta do Amex</span><span class="delta"><s>56%</s> → <b>82%</b></span></div>'+
        '<div class="row"><span class="lbl">Fatura que fecha dia 25</span><span class="val">R$ 1.092,40</span></div>'+
        '<div class="verdict">⚠️ Dá, mas aperta os últimos 12 dias.</div>'),
      '<div class="msg msg-user">e se eu parcelar em 4x?</div>',
      card('Simulação · 4x de R$ 70','parcelado',
        '<div class="row"><span class="lbl">Folga deste mês</span><span class="delta"><s>R$ 423</s> → <b>R$ 353</b></span></div>'+
        '<div class="row"><span class="lbl">Compromete até nov</span><span class="val">R$ 70/mês</span></div>'+
        '<div class="row"><span class="lbl">Parcelado já reservado</span><span class="val">R$ 316/mês</span></div>'+
        '<div class="verdict ok">✓ Cabe agora — mas soma ao seu parcelado fixo.</div>'),
      '<div class="msg msg-bot">Traduzindo: à vista dói hoje, parcelado dói baixinho até novembro. Compra se quiser, mas agora é decisão, não impulso.</div>'
    ]},
    {id:'projecao',m:[
      '<div class="msg msg-sys">Projeção do mês</div>',
      '<div class="msg msg-user">como fecha meu mês?</div>',
      card('Fechamento projetado · julho','estimativa',
        '<div class="row"><span class="lbl">Ainda entra</span><span class="val" style="color:#0d8f4f">+ R$ 1.200,00</span></div>'+
        '<div class="row"><span class="lbl">Fixas a vencer</span><span class="val">− R$ 1.418,00</span></div>'+
        '<div class="row"><span class="lbl">Fatura Nubank</span><span class="val">− R$ 812,40</span></div>'+
        '<div class="mc-total"><span>Sobra projetada</span><b>R$ 143,00</b></div>'),
      '<div class="msg msg-bot">Dia 12 dá pra corrigir a rota. Dia 30 só dá pra explicar o que aconteceu.</div>'
    ]},
    {id:'personas',m:[
      '<div class="msg msg-sys">Persona: Sério</div>',
      '<div class="msg msg-user">me dá a real</div>',
      '<div class="msg msg-bot">Entrou <span class="money">R$ 3.210,00</span> e saiu <span class="money">R$ 3.486,00</span>. Focos: delivery, impulso pequeno e cartão parcelado.</div>',
      '<div class="msg msg-sys">Persona: Julius</div>',
      '<div class="msg msg-user">me dá a real</div>',
      '<div class="msg msg-bot">Entrou <span class="money">R$ 3.210</span>, saiu <span class="money">R$ 3.486</span>. Gastando mais do que ganha!</div>',
      '<div class="msg msg-bot">Delivery de novo? Na minha época a gente cozinhava.</div>',
      '<div class="msg msg-sys">Persona: Debochado</div>',
      '<div class="msg msg-user">me dá a real</div>',
      '<div class="msg msg-bot">Faltaram <span class="money">R$ 276,00</span> pro mês fechar em pé. Os vazamentos você já conhece de nome.</div>',
      '<div class="msg msg-bot">Seu mês não caiu por azar. Caiu por repetição com carisma.</div>'
    ]}
  ];

  /* celular do desktop: conversa contínua */
  var chatHTML='';
  CONVO.forEach(function(b){chatHTML+='<div class="convo" data-block="'+b.id+'">'+b.m.join('')+'</div>';});
  sceneWa.innerHTML=sb()+
    '<div class="wa-head"><span class="wa-back">‹</span><img class="logo" src="'+PX+'" alt="Amplia Finanças">'+
    '<div class="wa-head-txt"><b>Amplia Finanças</b><div class="status">online · organizando seu mês</div></div></div>'+
    '<div class="chat" id="tourChat">'+chatHTML+'</div>'+
    '<div class="wa-input"><div class="field">Mensagem</div><div class="send">➤</div></div>';
  var tourChat=document.getElementById('tourChat');

  /* mobile: cada ponto recebe seu próprio trecho da conversa */
  var byId={};CONVO.forEach(function(b){byId[b.id]=b;});
  document.querySelectorAll('.step').forEach(function(step){
    var slot=step.querySelector('.step-media');
    if(!slot) return;
    if(step.dataset.scene==='home'){
      slot.innerHTML='<div class="mini-phone"><div class="notch"></div><div class="screen"><div class="scene show">'+HOME_HTML+'</div></div></div>';
      return;
    }
    var b=byId[step.dataset.block];
    if(!b) return;
    var msgs=b.m.filter(function(h){
      return b.id==='personas' ? true : h.indexOf('msg-sys')===-1;
    });
    slot.innerHTML='<div class="mini">'+
      '<div class="mini-head"><img class="logo" src="'+PX+'" alt="Amplia Finanças">'+
      '<div><b>Amplia Finanças</b><div class="status">online</div></div></div>'+
      '<div class="mini-body">'+msgs.join('')+'</div></div>';
  });

  /* ===== sincronia scroll ⇄ conversa (só desktop) ===== */
  var steps=Array.prototype.slice.call(document.querySelectorAll('.step'));
  var chatSteps=steps.filter(function(s){return s.dataset.block;});
  var anchors=[],bounds=[],maxScroll=0;

  function measure(){
    if(!desktop()) return;
    var ct=tourChat.getBoundingClientRect().top,st=tourChat.scrollTop;
    anchors=chatSteps.map(function(s){
      var bl=tourChat.querySelector('.convo[data-block="'+s.dataset.block+'"]');
      return bl?Math.max(0,bl.getBoundingClientRect().top-ct+st-12):0;
    });
    bounds=chatSteps.map(function(s){
      var r=s.getBoundingClientRect();
      return {top:window.scrollY+r.top,h:Math.max(1,r.height)};
    });
    maxScroll=Math.max(0,tourChat.scrollHeight-tourChat.clientHeight);
  }
  function clamp(v,a,b){return v<a?a:(v>b?b:v);}
  function target(probe,scene){
    if(scene==='home')return 0;
    if(scene==='cta')return maxScroll;
    if(!bounds.length)return 0;
    if(probe<=bounds[0].top)return anchors[0];
    for(var i=0;i<bounds.length;i++){
      var b=bounds[i];
      if(probe<b.top+b.h){
        var p=clamp((probe-b.top)/b.h,0,1);
        var nx=(i+1<anchors.length)?anchors[i+1]:maxScroll;
        return anchors[i]+p*(nx-anchors[i]);
      }
    }
    return maxScroll;
  }
  var cur=0,mode='';
  function setMode(m){
    if(m===mode)return;mode=m;
    sceneHome.classList.toggle('show',m==='home');
    sceneWa.classList.toggle('show',m==='wa');
    sceneCta.classList.toggle('show',m==='cta');
  }
  function frame(){
    if(desktop()){
      var probe=window.scrollY+window.innerHeight*0.5;
      var act=steps[0];
      for(var i=0;i<steps.length;i++){
        var r=steps[i].getBoundingClientRect();
        if(probe>=window.scrollY+r.top)act=steps[i];
      }
      for(var j=0;j<steps.length;j++)steps[j].classList.toggle('on',steps[j]===act);
      var sc=act.dataset.scene;
      setMode(sc==='home'?'home':(sc==='cta'?'cta':'wa'));
      var t=clamp(target(probe,sc),0,maxScroll);
      if(reduced||Math.abs(t-cur)>320)cur=t;else cur+=(t-cur)*0.18;
      tourChat.scrollTop=cur;
    }
    requestAnimationFrame(frame);
  }
  measure();
  window.addEventListener('resize',measure);
  window.addEventListener('load',measure);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(measure);
  setTimeout(measure,600);
  if(deskQ.addEventListener)deskQ.addEventListener('change',measure);
  setMode('home');
  requestAnimationFrame(frame);

  /* ===== demo interativo ===== */
  var demoChat=document.getElementById('demoChat');
  var chipsBox=document.getElementById('demoChips');
  var pBtns=document.querySelectorAll('.persona-btn');
  var persona='debochado',busy=false;
  var GREET={
    serio:['Olá. Pode registrar um gasto, uma entrada ou fazer uma consulta.'],
    julius:['Fala. Cada centavo aqui vai ser vigiado. Manda.'],
    debochado:['Oi. Manda um gasto aí que eu organizo — e comento, claro.']
  };
  var SCRIPT=[
    {label:'gastei 25 no iFood',r:{
      serio:['Registrado: <span class="money">R$ 25,00</span> no iFood.','Categoria: alimentação.'],
      julius:['<span class="money">R$ 25</span> no iFood? Anotado.','Sabe quantas marmitas dava com isso? Anotado com dor.'],
      debochado:['Registrado: <span class="money">R$ 25</span> no iFood. Categoria: alimentação.','Mais um jantar patrocinado pela preguiça.']}},
    {label:'recebi 300 de freela',r:{
      serio:['Entrada registrada: <span class="money">R$ 300,00</span> de freela.'],
      julius:['<span class="money">R$ 300</span> de freela. Isso sim é notícia boa.','Agora não some com esse dinheiro até sexta.'],
      debochado:['Entrada registrada: <span class="money">R$ 300,00</span> de freela.','Hoje o caixa veio trabalhar, não só sofrer.']}},
    {label:'quanto tenho no total?',r:{
      serio:['Disponível agora: <span class="money">R$ 2.098,60</span> em 4 contas.','Reserva de <span class="money">R$ 1.500,00</span> contabilizada à parte.'],
      julius:['<span class="money">R$ 2.098,60</span> disponível. E a reserva é reserva — não é dinheiro de passeio.'],
      debochado:['Disponível agora: <span class="money">R$ 2.098,60</span>, espalhado em 4 contas.','Parecia menos, né? É que ninguém soma.']}},
    {label:'me dá a real',r:{
      serio:['Entrou <span class="money">R$ 3.210,00</span> e saiu <span class="money">R$ 3.486,00</span>.','Maiores focos: delivery, compras por impulso e cartão parcelado.'],
      julius:['Entrou <span class="money">R$ 3.210</span>, saiu <span class="money">R$ 3.486</span>. Gastando mais do que ganha!','Delivery de novo? Na minha época a gente cozinhava.'],
      debochado:['Entrou <span class="money">R$ 3.210,00</span> e saiu <span class="money">R$ 3.486,00</span>.','Os vazamentos: delivery, impulso pequeno e cartão parcelado.','Seu mês não caiu por azar. Caiu por repetição com carisma.']}},
    {label:'como está meu cartão?',r:{
      serio:['Nubank · Limite: <span class="money">R$ 3.000,00</span>.','Fatura aberta: <span class="money">R$ 812,40</span> · Fecha dia 25 · Vence dia 10.'],
      julius:['Nubank: fatura aberta de <span class="money">R$ 812,40</span>. Fecha dia 25.','Cartão é empréstimo com sorriso. Vigia esse limite.'],
      debochado:['Nubank · Limite <span class="money">R$ 3.000,00</span>, fatura aberta <span class="money">R$ 812,40</span>.','Fecha dia 25. O roxinho já está querendo palco demais.']}}
  ];
  function dEl(c,h){var d=document.createElement('div');d.className=c;d.innerHTML=h;return d;}
  function dScroll(){demoChat.scrollTop=demoChat.scrollHeight;}
  function wait(ms){return new Promise(function(r){setTimeout(r,reduced?10:ms);});}
  async function says(lines){
    for(var i=0;i<lines.length;i++){
      var t=dEl('typing','<i></i><i></i><i></i>');
      demoChat.appendChild(t);dScroll();
      await wait(400+Math.min(lines[i].length*8,650));
      t.remove();
      demoChat.appendChild(dEl('msg msg-bot',lines[i]));dScroll();
      await wait(230);
    }
  }
  function setChips(d){chipsBox.querySelectorAll('.chip').forEach(function(c){c.disabled=d;});}
  async function run(item){
    if(busy)return;busy=true;setChips(true);
    demoChat.appendChild(dEl('msg msg-user',item.label));dScroll();
    await wait(340);
    await says(item.r[persona]);
    busy=false;setChips(false);
  }
  SCRIPT.forEach(function(item){
    var b=document.createElement('button');
    b.className='chip';b.type='button';b.textContent=item.label;
    b.addEventListener('click',function(){run(item);});
    chipsBox.appendChild(b);
  });
  pBtns.forEach(function(btn){
    btn.addEventListener('click',async function(){
      if(busy||btn.dataset.persona===persona)return;
      pBtns.forEach(function(b){b.classList.remove('active');});
      btn.classList.add('active');
      persona=btn.dataset.persona;
      var nice={serio:'Sério',julius:'Julius',debochado:'Debochado'};
      demoChat.appendChild(dEl('msg msg-sys','Persona: '+nice[persona]));dScroll();
      busy=true;setChips(true);
      await says(GREET[persona]);
      busy=false;setChips(false);
    });
  });
  says(GREET[persona]);
})();
