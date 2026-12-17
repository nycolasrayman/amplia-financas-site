var CONFIG = {
  precos: {
    mensal: { tabela:"", valor:"24,90", periodo:"/mês", equivale:"" },
        anual:  { tabela:"R$ 298,80", valor:"249,90", periodo:"/ano", equivale:"Economize R$ 48,90 no ano (~16%)" },
  },
  links: {
    cartaoMensal: "https://buy.stripe.com/eVqbJ02Qb2mO7yg2XCgUM01",
    cartaoAnual:  "https://buy.stripe.com/28EeVc1M78Lc7ygdCggUM04",
    pixAnual:     ""
  },
  contador: { mostrar:false, total:50, restantes:50 }
};
(function(){
  var $ = function(s){ return document.querySelector(s); };
  var ciclo = "mensal";
  function pronto(l){ return typeof l === "string" && l.indexOf("COLE_AQUI") !== 0 && l.length > 8; }
  function render(){
    var p = CONFIG.precos[ciclo];
    var de = $("#p-de");
    de.hidden = !p.tabela;
    if (p.tabela) de.textContent = p.tabela;
    $("#p-por").innerHTML = '<span class="cifra">R$</span>' + p.valor;
    $("#p-per").textContent = p.periodo;
    var eq = $("#p-eq");
    eq.hidden = !p.equivale;
    if (p.equivale) eq.textContent = p.equivale;
    var linkCartao = ciclo === "anual" ? CONFIG.links.cartaoAnual : CONFIG.links.cartaoMensal;
    var okCartao = pronto(linkCartao);
    $("#btn-cartao").disabled = !okCartao;
    $("#btn-cartao").textContent = okCartao ? (ciclo === "mensal" ? "Começar meu teste grátis" : "Assinar anual por R$ 249,90") : "Cartão indisponível no momento";
    var pixOk = ciclo === "anual" && pronto(CONFIG.links.pixAnual);
    $("#btn-pix").hidden = true; $("#btn-pix").style.display = "none";
    $("#btn-pix").disabled = !pixOk;
    $("#aviso").textContent = ciclo === "anual" ? "Plano anual: R$ 249,90 na contratação, sem período grátis." : "Primeira cobrança de R$ 24,90 após o período grátis.";
    var c = CONFIG.contador;
    $("#vagas").hidden = !c.mostrar;
    if (c.mostrar){
      $("#vagas-txt").textContent = c.restantes + " de " + c.total + " vagas de fundador restantes";
      $("#vagas-barra").style.width = Math.round((c.total - c.restantes) / c.total * 100) + "%";
    }
  }
  document.querySelectorAll(".toggle button").forEach(function(b){
    b.addEventListener("click", function(){
      ciclo = b.dataset.ciclo;
      document.querySelectorAll(".toggle button").forEach(function(x){ x.setAttribute("aria-pressed", String(x === b)); });
      render();
    });
  });
  var campo = $("#whats");
  campo.addEventListener("input", function(){
    var d = campo.value.replace(/\D/g, "").slice(0, 11), v = d;
    if (d.length > 2) v = "(" + d.slice(0,2) + ") " + d.slice(2);
    if (d.length > 6) { var corte = d.length === 11 ? 7 : 6; v = "(" + d.slice(0,2) + ") " + d.slice(2, corte) + "-" + d.slice(corte); }
    campo.value = v; $("#erro").textContent = "";
  });
  function numero(){
    var d = campo.value.replace(/\D/g, "");
    if (d.length < 10 || d.length > 11){ $("#erro").textContent = "Falta o DDD ou algum dígito. Escreva os 11 números."; campo.focus(); return null; }
    return "55" + d;
  }
  function ir(link){ var wa = numero(); if (!wa) return; window.location.href = link + (link.indexOf("?") > -1 ? "&" : "?") + "client_reference_id=" + wa; }
  $("#btn-cartao").addEventListener("click", function(){ ir(ciclo === "anual" ? CONFIG.links.cartaoAnual : CONFIG.links.cartaoMensal); });
  $("#btn-pix").addEventListener("click", function(){ ir(CONFIG.links.pixAnual); });
  render();
})();
