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
const depositos: Deposito[] = [
  { id: 1, descricao: "Depósito 1", valor: 180, confirmado: true },
  { id: 2, descricao: "Depósito 2", valor: 220, confirmado: true },
  { id: 3, descricao: "Depósito 3", valor: 150, confirmado: true },
  { id: 4, descricao: "Depósito 4", valor: 390, confirmado: true },
  { id: 5, descricao: "Depósito 5", valor: 260, confirmado: true },
  { id: 6, descricao: "Depósito 6", valor: 200, confirmado: true },
];   
const valorMinimo = 150;                               
const meta = 1400;                                     

// Funções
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
  function obterElemento(id: string): HTMLElement {
  const elemento = document.getElementById(id);
  if (elemento === null) {
    throw new Error(`Elemento com id "${id}" não encontrado no HTML.`);
  }
  return elemento;
}
// Cálculos 

const total = calcularTotal(depositos);
const confirmados = depositos.filter(d => d.confirmado);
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

for (let i = 0; i < depositos.length; i++) {
  obterElemento(`valor-${i + 1}`).textContent = formatarReais(depositos[i].valor);
}

obterElemento("resultado-total").textContent = formatarReais(total);
obterElemento("resultado-media").textContent = formatarReais(media);
obterElemento("resultado-minimo").textContent = `${quantidadeNoMinimo} de ${depositos.length}`;
obterElemento("rotulo-diferenca").textContent = metaAtingida ? "Acima da meta" : "Falta para a meta";
obterElemento("resultado-diferenca").textContent = formatarReais(Math.abs(diferenca));
obterElemento("resultado-percentual").textContent = `${percentual.toFixed(1).replace(".", ",")}%`;
obterElemento("resultado-classificacao").textContent = textoStatus[classificacao];