// Dados do projeto 
const nomeProjeto = "Planejador de Economia Pessoal";
const depositos = [180, 220, 150, 390, 260, 200,];       
const valorMinimo = 150;                               
const meta = 1400;                                     

// Funções
function formatarReais(valor: number): string {
  return `R$ ${valor.toFixed(2).replace(".", ",")}`;
}

function calcularTotal(lista: number[]): number {
  let total = 0;
  for (const valor of lista) {
    total += valor;
  }
  return total;
}

function contarDepositosNoMinimo(lista: number[], minimo: number): number {
  let quantidade = 0;
  for (const valor of lista) {
    if (valor >= minimo) {
      quantidade++;
    }
  }
  return quantidade;
}

function classificarProgresso(percentual: number): "Meta atingida" | "No caminho" | "Iniciando" {
  if (percentual >= 100) {
    return "Meta atingida";
  } else if (percentual >= 50) {
    return "No caminho";
  } else {
    return "Iniciando";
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
const media = total / depositos.length;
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
console.log(`Classificação: ${classificacao} (${percentual.toFixed(1)}%)`);

// Interface 
obterElemento("meta-texto").textContent = formatarReais(meta);
obterElemento("minimo-texto").textContent = formatarReais(valorMinimo);

for (let i = 0; i < depositos.length; i++) {
  obterElemento(`valor-${i + 1}`).textContent = formatarReais(depositos[i]);
}

obterElemento("resultado-total").textContent = formatarReais(total);
obterElemento("resultado-media").textContent = formatarReais(media);
obterElemento("resultado-minimo").textContent = `${quantidadeNoMinimo} de ${depositos.length}`;
obterElemento("rotulo-diferenca").textContent = metaAtingida ? "Acima da meta" : "Falta para a meta";
obterElemento("resultado-diferenca").textContent = formatarReais(Math.abs(diferenca));
obterElemento("resultado-percentual").textContent = `${percentual.toFixed(1).replace(".", ",")}%`;
obterElemento("resultado-classificacao").textContent = classificacao;