# Planejador de Economia Pessoal

Aplicação web leve e responsiva para acompanhar depósitos de poupança e comparar o total guardado com uma meta de economia. Os depósitos podem ser editados direto na página, e todos os resultados são recalculados na hora.

# Funcionalidades
Lista de depósitos gerada pelo TypeScript a partir de um array, com um campo editável para cada valor.

## Tecnologias

HTML, Tailwind CSS, TypeScript, Nginx e Docker.

## Estrutura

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
├── package.json      # dependências (Tailwind e TypeScript)
└── tsconfig.json     # configuração do compilador TypeScript

## Como executar

Com o Docker Desktop aberto:

```bash
docker compose up --build
```

Acesse: http://localhost:8080

## Desenvolvimento

O código-fonte fica em `src/script.ts`. Depois de editar, compile para JavaScript:

```bash
npm run build
```

Para recompilar automaticamente a cada alteração, use `npm run watch:ts`.