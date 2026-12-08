// Tipos
interface Deposito {
  id: number;
  descricao: string;
  valor: number;
  confirmado: boolean;
}

type StatusMeta = "meta-alcancada" | "em-andamento" | "inicio";

const textoStatus: Record<StatusMeta, string> = {
  "meta-alcancada": "Meta atingida",
  "em-andamento": "No caminho",
  "inicio": "Iniciando",
};

// Dados do projeto
const nomeProjeto = "Planejador de Economia Pessoal";
let depositos: Deposito[] = [
  { id: 1, descricao: "Economia inicial", valor: 180, confirmado: true },
  { id: 2, descricao: "Economia inicial", valor: 220, confirmado: true },
  { id: 3, descricao: "Economia inicial", valor: 150, confirmado: true },
  { id: 4, descricao: "Economia inicial", valor: 390, confirmado: true },
  { id: 5, descricao: "Economia inicial", valor: 260, confirmado: true },
  { id: 6, descricao: "Economia inicial", valor: 200, confirmado: true },
];
const valorMinimo = 150;
const meta = 1400;

// Funções de cálculo
function formatarReais(valor: number): string {
  return `R$ ${valor.toFixed(2).replace(".", ",")}`;
}

function calcularTotal(lista: Deposito[]): number {
  let total = 0;
  for (const deposito of lista) {
    if (deposito.confirmado) {
      total += deposito.valor;
    }
  }
  return total;
}

function contarDepositosNoMinimo(lista: Deposito[], minimo: number): number {
  let quantidade = 0;
  for (const deposito of lista) {
    if (deposito.confirmado && deposito.valor >= minimo) {
      quantidade++;
    }
  }
  return quantidade;
}

function classificarProgresso(percentual: number): StatusMeta {
  if (percentual >= 100) {
    return "meta-alcancada";
  } else if (percentual >= 50) {
    return "em-andamento";
  } else {
    return "inicio";
  }
}

// Funções da tela
function obterElemento(id: string): HTMLElement {
  const elemento = document.getElementById(id);
  if (elemento === null) {
    throw new Error(`Elemento com id "${id}" não encontrado no HTML.`);
  }
  return elemento;
}

function criarCardDeposito(deposito: Deposito, posicao: number): HTMLLIElement {
  const card = document.createElement("li");
  card.className =
    "flex flex-col gap-3 rounded-xl border px-5 py-4 shadow-sm transition-all hover:shadow-md";

  const topo = document.createElement("div");
  topo.className = "flex items-start justify-between gap-3";

  const numero = document.createElement("div");
  numero.className = "text-xs font-bold uppercase tracking-wider text-secundaria";
  numero.textContent = `Depósito ${posicao}`;

  const botaoExcluir = document.createElement("button");
  botaoExcluir.type = "button";
  botaoExcluir.className =
    "rounded-lg px-2 py-1 text-xs font-semibold text-red-600 transition-all hover:bg-red-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400";
  botaoExcluir.textContent = "Excluir";
  botaoExcluir.setAttribute("aria-label", `Excluir depósito ${posicao}`);
  botaoExcluir.addEventListener("click", () => excluirDeposito(deposito.id));

  topo.append(numero, botaoExcluir);

  const descricao = document.createElement("div");
  descricao.className = "break-words text-sm text-slate-500";
  descricao.textContent = deposito.descricao;

  const valor = document.createElement("strong");
  valor.className = "text-lg font-bold";
  valor.textContent = formatarReais(deposito.valor);

  card.append(topo, descricao, valor);
  return card;
}

function renderizarLista(): void {
  const lista = obterElemento("lista-depositos");
  lista.replaceChildren();

  depositos.forEach((deposito, indice) => {
    lista.appendChild(criarCardDeposito(deposito, indice + 1));
  });

  obterElemento("lista-vazia").classList.toggle("hidden", depositos.length > 0);
}

function excluirDeposito(id: number): void {
  depositos = depositos.filter((deposito) => deposito.id !== id);
  atualizarTela();
}

function atualizarTela(): void {
  // Cálculos
  const total = calcularTotal(depositos);
  const confirmados = depositos.filter((d) => d.confirmado);
  const media = confirmados.length > 0 ? total / confirmados.length : 0;
  const quantidadeNoMinimo = contarDepositosNoMinimo(depositos, valorMinimo);
  const diferenca = meta - total;
  const percentual = (total / meta) * 100;
  const metaAtingida = total >= meta;
  const classificacao = classificarProgresso(percentual);

  // Console
  console.log(`Projeto: ${nomeProjeto}`);
  console.log(`Total guardado: ${formatarReais(total)}`);
  console.log(`Média por depósito: ${formatarReais(media)}`);
  console.log(`Depósitos com pelo menos ${formatarReais(valorMinimo)}: ${quantidadeNoMinimo} de ${depositos.length}`);
  console.log(`Diferença até a meta: ${formatarReais(Math.abs(diferenca))}`);
  console.log(`Meta atingida? ${metaAtingida}`);
  console.log(`Classificação: ${textoStatus[classificacao]} (${percentual.toFixed(1)}%)`);

  // Interface
  obterElemento("meta-texto").textContent = formatarReais(meta);
  obterElemento("minimo-texto").textContent = formatarReais(valorMinimo);

  renderizarLista();

  obterElemento("resultado-total").textContent = formatarReais(total);
  obterElemento("resultado-media").textContent = formatarReais(media);
  obterElemento("resultado-minimo").textContent = `${quantidadeNoMinimo} de ${depositos.length}`;
  obterElemento("rotulo-diferenca").textContent = metaAtingida ? "Acima da meta" : "Falta para a meta";
  obterElemento("resultado-diferenca").textContent = formatarReais(Math.abs(diferenca));
  obterElemento("resultado-percentual").textContent = `${percentual.toFixed(1).replace(".", ",")}%`;
  obterElemento("resultado-classificacao").textContent = textoStatus[classificacao];
}

// Início
atualizarTela();