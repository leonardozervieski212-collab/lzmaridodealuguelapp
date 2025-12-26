let ordens = JSON.parse(localStorage.getItem("ordens")) || [];
let clientes = JSON.parse(localStorage.getItem("clientes")) || [];
let estoque = JSON.parse(localStorage.getItem("estoque")) || [];
let servicos = JSON.parse(localStorage.getItem("servicos")) || [];
let orcamentos = JSON.parse(localStorage.getItem("orcamentos")) || [];

function abrirTela(id) {
  document.querySelectorAll(".tela").forEach(t => t.classList.remove("ativa"));
  document.getElementById(id).classList.add("ativa");
  atualizarTudo();
}

function voltar() {
  abrirTela("dashboard");
}

/* ORDENS */
function novaOrdem() {
  abrirTela("novaOrdem");
}

function salvarOrdem() {
  ordens.push({
    cliente: ordCliente.value,
    servico: ordServico.value,
    inicio: ordInicio.value,
    fim: ordFim.value,
    obs: ordObs.value,
    data: new Date().toISOString()
  });
  localStorage.setItem("ordens", JSON.stringify(ordens));
  voltar();
}

/* CLIENTES */
function addCliente() {
  clientes.push(clienteNome.value);
  localStorage.setItem("clientes", JSON.stringify(clientes));
  clienteNome.value = "";
  atualizarTudo();
}

/* ESTOQUE */
function addMaterial() {
  estoque.push({
    nome: matNome.value,
    qtd: matQtd.value,
    preco: matPreco.value
  });
  localStorage.setItem("estoque", JSON.stringify(estoque));
  atualizarTudo();
}

/* SERVIÇOS */
function addServico() {
  servicos.push({
    nome: servNome.value,
    preco: servPreco.value
  });
  localStorage.setItem("servicos", JSON.stringify(servicos));
  atualizarTudo();
}

/* ORÇAMENTOS */
function salvarOrcamento() {
  orcamentos.push({
    cliente: orcCliente.value,
    servico: orcServico.value,
    valor: orcValor.value
  });
  localStorage.setItem("orcamentos", JSON.stringify(orcamentos));
  atualizarTudo();
}

/* ATUALIZAÇÕES */
function atualizarTudo() {
  listaOrdens.innerHTML = ordens.map(o =>
    `<div>${o.cliente} - ${o.servico}</div>`
  ).join("");

  listaClientes.innerHTML = clientes.map(c => `<div>${c}</div>`).join("");

  listaEstoque.innerHTML = estoque.map(e =>
    `<div>${e.nome} (${e.qtd})</div>`
  ).join("");

  listaServicos.innerHTML = servicos.map(s =>
    `<div>${s.nome} - R$ ${s.preco}</div>`
  ).join("");

  listaOrcamentos.innerHTML = orcamentos.map(o =>
    `<div>${o.cliente} - R$ ${o.valor}</div>`
  ).join("");

  let total = orcamentos.reduce((s,o)=>s+Number(o.valor),0);
  financeiroDados.innerHTML = `<h3>Total: R$ ${total.toFixed(2)}</h3>`;
}

abrirTela("dashboard");
