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

let depositos: Deposito[] = [
  { id: 1, descricao: "Economia inicial", valor: 180, confirmado: true },
  { id: 2, descricao: "Economia inicial", valor: 220, confirmado: true },
  { id: 3, descricao: "Economia inicial", valor: 150, confirmado: true },
  { id: 4, descricao: "Economia inicial", valor: 390, confirmado: true },
  { id: 5, descricao: "Economia inicial", valor: 260, confirmado: true },
  { id: 6, descricao: "Economia inicial", valor: 200, confirmado: true },
];
const valorMinimo = 150;
let meta = 1400;

// Armazenamento no navegador
const CHAVE_DEPOSITOS = "projeto01:depositos";
const CHAVE_META = "projeto01:meta";

function ehDeposito(item: unknown): item is Deposito {
  if (typeof item !== "object" || item === null) {
    return false;
  }
  const d = item as Record<string, unknown>;
  return (
    typeof d.id === "number" &&
    typeof d.descricao === "string" &&
    typeof d.valor === "number" &&
    typeof d.confirmado === "boolean"
  );
}

function salvarDados(): void {
  try {
    localStorage.setItem(CHAVE_DEPOSITOS, JSON.stringify(depositos));
    localStorage.setItem(CHAVE_META, String(meta));
  } catch {
    // Se o navegador bloquear o armazenamento, o site continua funcionando sem salvar.
  }
}

function carregarDados(): void {
  try {
    const textoDepositos = localStorage.getItem(CHAVE_DEPOSITOS);
    if (textoDepositos !== null) {
      const lido: unknown = JSON.parse(textoDepositos);
      if (Array.isArray(lido)) {
        depositos = lido.filter(ehDeposito);
      }
    }

    const textoMeta = localStorage.getItem(CHAVE_META);
    if (textoMeta !== null) {
      const metaLida = Number(textoMeta);
      if (Number.isFinite(metaLida) && metaLida > 0) {
        meta = metaLida;
      }
    }
  } catch {
    // Dados corrompidos: mantém os valores de exemplo.
  }
}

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

// Funções de acesso ao HTML
function obterElemento(id: string): HTMLElement {
  const elemento = document.getElementById(id);
  if (elemento === null) {
    throw new Error(`Elemento com id "${id}" não encontrado no HTML.`);
  }
  return elemento;
}

function obterInput(id: string): HTMLInputElement {
  const elemento = obterElemento(id);
  if (!(elemento instanceof HTMLInputElement)) {
    throw new Error(`O elemento "${id}" não é um campo <input>.`);
  }
  return elemento;
}

function mostrarMensagem(id: string, texto: string, erro: boolean): void {
  const mensagem = obterElemento(id);
  mensagem.textContent = texto;
  mensagem.classList.toggle("text-red-600", erro);
  mensagem.classList.toggle("text-emerald-700", !erro);
}

// Funções da lista

// Cria lista de depósitos no HTML sem inserir na tela. A inserção é feita em renderizarLista().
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

// Renderiza a lista de depósitos na tela, apagando o conteúdo anterior para alterar.
function renderizarLista(): void {
  const lista = obterElemento("lista-depositos");
  lista.replaceChildren();

  depositos.forEach((deposito, indice) => {
    lista.appendChild(criarCardDeposito(deposito, indice + 1));
  });

  obterElemento("lista-vazia").classList.toggle("hidden", depositos.length > 0);
}

// Ações do usuário
function excluirDeposito(id: number): void {
  depositos = depositos.filter((deposito) => deposito.id !== id);
  salvarDados();
  atualizarTela();
}

function adicionarDeposito(): void {
  const campoDescricao = obterInput("deposito-descricao");
  const campoValor = obterInput("deposito-valor");

  const valor = Math.round(campoValor.valueAsNumber * 100) / 100;
  if (!Number.isFinite(valor) || valor <= 0) {
    mostrarMensagem("deposito-mensagem", "Informe um valor maior que zero.", true);
    campoValor.focus();
    return;
  }

  const descricao = campoDescricao.value.trim() || "Sem descrição";
  const novoId = depositos.reduce((maior, d) => Math.max(maior, d.id), 0) + 1;

  depositos.push({ id: novoId, descricao, valor, confirmado: true });

  campoDescricao.value = "";
  campoValor.value = "";
  campoDescricao.focus();
  mostrarMensagem("deposito-mensagem", `Depósito de ${formatarReais(valor)} adicionado.`, false);
  salvarDados();
  atualizarTela();
}

function salvarMeta(): void {
  const campoMeta = obterInput("meta-valor");
  const novaMeta = Math.round(campoMeta.valueAsNumber * 100) / 100;

  if (!Number.isFinite(novaMeta) || novaMeta <= 0) {
    mostrarMensagem("meta-mensagem", "Informe uma meta maior que zero.", true);
    campoMeta.focus();
    return;
  }

  meta = novaMeta;
  mostrarMensagem("meta-mensagem", `Meta atualizada para ${formatarReais(meta)}.`, false);
  salvarDados();
  atualizarTela();
}

// Simulador de novo depósito
type EstadoPrevia = "normal" | "sucesso" | "erro";

const classesPrevia: Record<EstadoPrevia, string> = {
  normal: "border-slate-200 bg-slate-50 text-slate-700",
  sucesso: "border-emerald-200 bg-emerald-50 text-emerald-800",
  erro: "border-red-200 bg-red-50 text-red-700",
};

// Define classes e insere linhas de texto na prévia do simulador.
function mostrarPrevia(linhas: string[], estado: EstadoPrevia): void {
  const previa = obterElemento("deposito-previa");
  previa.className = `mt-4 rounded-xl border px-4 py-3 text-sm font-medium ${classesPrevia[estado]}`;
  previa.replaceChildren(
    ...linhas.map((texto) => {
      const paragrafo = document.createElement("p");
      paragrafo.textContent = texto;
      return paragrafo;
    }),
  );
}
//  Se não houver linhas, a prévia é escondida.
function esconderPrevia(): void {
  const previa = obterElemento("deposito-previa");
  previa.className = "hidden";
  previa.replaceChildren();
}

function simularDeposito(): void {
  const campoValor = obterInput("deposito-valor");

  if (campoValor.value.trim() === "") {
    esconderPrevia();
    return;
  }

  const valor = Math.round(campoValor.valueAsNumber * 100) / 100;
  if (!Number.isFinite(valor) || valor <= 0) {
    mostrarPrevia(["Informe um valor maior que zero para simular."], "erro");
    return;
  }

  // O rascunho nasce com confirmado: false, então ainda não entra em nenhum total.
  const descricao = obterInput("deposito-descricao").value.trim() || "Sem descrição";
  const rascunho: Deposito = { id: 0, descricao, valor, confirmado: false };

  const totalAtual = calcularTotal(depositos);
  const totalSimulado = calcularTotal([...depositos, { ...rascunho, confirmado: true }]);
  const faltaHoje = meta - totalAtual;
  const faltaDepois = meta - totalSimulado;
  const percentual = (totalSimulado / meta) * 100;
  const status = textoStatus[classificarProgresso(percentual)];

  let linhaHoje = `Hoje faltam ${formatarReais(faltaHoje)} para a meta.`;
  if (faltaHoje === 0) {
    linhaHoje = "A meta já foi atingida.";
  } else if (faltaHoje < 0) {
    linhaHoje = `A meta já foi atingida (${formatarReais(Math.abs(faltaHoje))} acima).`;
  }

  const sobra =
    faltaDepois === 0
      ? "a meta será atingida exatamente."
      : `a meta será atingida, ficando ${formatarReais(Math.abs(faltaDepois))} acima.`;

  if (faltaDepois > 0) {
    mostrarPrevia(
      [
        linhaHoje,
        `Com este depósito de ${formatarReais(valor)}, faltarão ${formatarReais(faltaDepois)} (${percentual.toFixed(1).replace(".", ",")}% da meta, ${status}).`,
      ],
      "normal",
    );
  } else {
    mostrarPrevia(
      [
        linhaHoje,
        `Com este depósito de ${formatarReais(valor)}, ${sobra}`,
      ],
      "sucesso",
    );
  }
}

// Atualização da tela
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

  // Mantém a prévia do simulador coerente com os novos totais
  simularDeposito();
}

// Eventos
function aoApertarEnter(idCampo: string, acao: () => void): void {
  obterInput(idCampo).addEventListener("keydown", (evento) => {
    if (evento.key === "Enter") {
      evento.preventDefault();
      acao();
    }
  });
}

obterElemento("deposito-adicionar").addEventListener("click", adicionarDeposito);
obterElemento("meta-salvar").addEventListener("click", salvarMeta);
obterInput("deposito-valor").addEventListener("input", simularDeposito);
aoApertarEnter("deposito-descricao", adicionarDeposito);
aoApertarEnter("deposito-valor", adicionarDeposito);
aoApertarEnter("meta-valor", salvarMeta);

// Início
carregarDados();
obterInput("meta-valor").value = String(meta);
atualizarTela();