// Simulação de pedidos
let pedidos = [
  { id: 1, cliente: "João", data: "2025-09-01", total: 45.90 },
  { id: 2, cliente: "Maria", data: "2025-09-01", total: 75.20 },
  { id: 3, cliente: "Carlos", data: "2025-08-30", total: 120.00 },
];

// Mostrar pedidos
function mostrarPedidos(lista) {
  const container = document.getElementById("lista-pedidos");
  container.innerHTML = "";

  if (lista.length === 0) {
    container.innerHTML = "<p>Nenhum pedido encontrado.</p>";
    return;
  }

  lista.forEach(p => {
    const item = document.createElement("div");
    item.textContent = `#${p.id} - ${p.cliente} - ${p.data} - R$ ${p.total.toFixed(2)}`;
    container.appendChild(item);
  });
}

// Atualizar cards de resumo
function atualizarResumo() {
  let faturamento = pedidos.reduce((acc, p) => acc + p.total, 0);
  let lucro = faturamento * 0.65; // Exemplo: 65% de margem
  let totalPedidos = pedidos.length;
  let ticket = totalPedidos > 0 ? faturamento / totalPedidos : 0;

  document.getElementById("card-faturamento").textContent = `Faturamento: R$ ${faturamento.toFixed(2)}`;
  document.getElementById("card-lucro").textContent = `Lucro: R$ ${lucro.toFixed(2)}`;
  document.getElementById("card-pedidos").textContent = `Pedidos: ${totalPedidos}`;
  document.getElementById("card-ticket").textContent = `Ticket Médio: R$ ${ticket.toFixed(2)}`;
}

// Gráficos
function gerarGraficos() {
  // Pedidos por cliente
  const ctxClientes = document.getElementById("graficoClientes").getContext("2d");
  const clientes = [...new Set(pedidos.map(p => p.cliente))];
  const valoresClientes = clientes.map(c => pedidos.filter(p => p.cliente === c).reduce((acc, p) => acc + p.total, 0));

  new Chart(ctxClientes, {
    type: "pie",
    data: {
      labels: clientes,
      datasets: [{ data: valoresClientes }]
    }
  });

  // Produtos mais vendidos (simulação)
  const ctxProdutos = document.getElementById("graficoProdutos").getContext("2d");
  new Chart(ctxProdutos, {
    type: "bar",
    data: {
      labels: ["Pastel", "Coxinha", "Pizza"],
      datasets: [{ data: [12, 8, 15], label: "Qtd Vendida" }]
    }
  });

  // Pedidos por dia
  const ctxPedidos = document.getElementById("graficoPedidos").getContext("2d");
  const datas = [...new Set(pedidos.map(p => p.data))];
  const qtdPorData = datas.map(d => pedidos.filter(p => p.data === d).length);

  new Chart(ctxPedidos, {
    type: "line",
    data: {
      labels: datas,
      datasets: [{ data: qtdPorData, label: "Pedidos" }]
    }
  });
}

// Notificações
function adicionarNotificacao(texto) {
  const container = document.getElementById("lista-notificacoes");
  const notif = document.createElement("div");
  notif.textContent = `🔔 ${texto}`;
  container.prepend(notif);
}

// Filtros
document.getElementById("btn-filtrar").addEventListener("click", () => {
  const data = document.getElementById("filtro-data").value;
  const cliente = document.getElementById("filtro-cliente").value.toLowerCase();

  let filtrados = pedidos.filter(p => {
    return (
      (!data || p.data === data) &&
      (!cliente || p.cliente.toLowerCase().includes(cliente))
    );
  });

  mostrarPedidos(filtrados);
});

// Buscar pedidos
document.getElementById("btn-carregar-pedidos").addEventListener("click", () => {
  mostrarPedidos(pedidos);
  atualizarResumo();
  gerarGraficos();
  adicionarNotificacao("Novos pedidos foram carregados!");
});

// Inicial
mostrarPedidos(pedidos);
atualizarResumo();
gerarGraficos();
