# AGENCY ADS BRASIL

Site institucional da AGENCY ADS BRASIL, agência de marketing digital e tráfego pago para empresas de diferentes segmentos.

## Stack

React, TypeScript e Vite. A experiência do site é estática; o formulário é demonstrativo e os links de contato abrem diretamente o WhatsApp comercial.

## Desenvolvimento e build

Requer Node.js 24 e pnpm 10.18.0.

```bash
pnpm install --frozen-lockfile
pnpm dev:static
```

Para validar os tipos e gerar os arquivos estáticos:

```bash
pnpm check
pnpm build:static
```

Os arquivos finais são gerados em `dist/public`. A Vercel está configurada para usar a raiz do repositório, instalar as dependências com o lockfile e publicar essa pasta.

## Contato

O botão do WhatsApp abre uma conversa com o contato comercial já utilizado no site anterior da agência.
