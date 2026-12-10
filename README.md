# Planejador de Economia Pessoal

Aplicação web leve e responsiva para acompanhar depósitos de poupança e comparar o total guardado com uma meta de economia. O próprio usuário adiciona e exclui depósitos e define a meta, e todos os resultados são recalculados na hora.

## Funcionalidades

- Cadastro de depósitos com descrição e valor.
- Simulador: ao digitar o valor, a página mostra quanto faltará para a meta antes de confirmar o depósito.
- Cards numerados (Depósito 1, 2, 3...) com botão para excluir.
- Meta de economia editável pelo usuário.
- Cálculo de total guardado, média por depósito, depósitos que atingiram o mínimo, diferença para a meta, percentual e classificação (Iniciando, No caminho ou Meta atingida).
- Os dados ficam salvos no navegador, então não se perdem ao recarregar a página.

## Tecnologias

HTML, Tailwind CSS, TypeScript, Nginx e Docker.

## Estrutura

```text
Projeto01/
├── css/
│   ├── input.css     # entrada do Tailwind
│   ├── output.css    # CSS gerado pelo Tailwind
│   └── style.css     # estilos próprios
├── src/
│   ├── index.html    # estrutura da página
│   ├── script.ts     # lógica e cálculos (código-fonte em TypeScript)
│   └── script.js     # JavaScript gerado pelo compilador (não editar)
├── compose.yaml      # configuração do Docker Compose
├── Dockerfile        # build do TypeScript e do Tailwind e servidor Nginx
├── package.json      # dependências e scripts
└── tsconfig.json     # configuração do compilador TypeScript
```

## Como executar

Com o Docker Desktop aberto:

```bash
docker compose up --build
```

Acesse: http://localhost:8080

## Desenvolvimento

Instale as dependências uma vez:

```bash
npm install
```

O código-fonte fica em `src/script.ts`. Depois de editar, compile para JavaScript:

```bash
npm run build
```

Se alterar classes do Tailwind no HTML ou no TypeScript, gere o CSS de novo:

```bash
npm run build:css
```

Para recompilar automaticamente a cada alteração, use `npm run watch:ts` e `npm run watch:css`.