# AMNC Tech - Portfólio Institucional

Site institucional da AMNC Tech, apresentando serviços de **SaaS**, **CRMs** e **Automações com IA**.

## Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS v4
- Lucide React (ícones)

## Desenvolvimento

```bash
npm install
npm run dev
```

O servidor de desenvolvimento estará disponível em `http://localhost:5173`.

## Build para produção

```bash
npm run build
```

Os arquivos de saída serão gerados na pasta `dist/`.

## Preview da build

```bash
npm run preview
```

## Estrutura do projeto

```
src/
├── components/
│   ├── layout/       → Header, Footer
│   └── sections/     → Hero, Services, About, Contact
├── App.tsx           → Composição principal
├── main.tsx          → Entry point
└── index.css         → Tailwind + tema customizado
```

## Assistente maIA

O GitHub Pages hospeda apenas o frontend. A API da maIA (`server/maia.mjs`) precisa rodar separadamente em Node 20+ com HTTPS em produção. A chave OpenAI deve ser configurada somente no servidor como `OPENAI_API_KEY`; nunca use prefixo `VITE_` para ela. A API usa Responses com `store: false`; a conversa é mantida apenas na página até o visitante fechar ou recarregar.

Para desenvolvimento, defina `OPENAI_API_KEY` no ambiente do servidor e inicie `npm run maia:server`. Crie `.env.local` com `VITE_MAIA_API_URL=http://127.0.0.1:8787/api/maia`, reinicie o Vite e abra o site. Sem URL configurada, o chat informa que está em configuração e oferece WhatsApp.

Em produção, configure `MAIA_ALLOWED_ORIGINS` como uma lista separada por vírgulas dos endereços públicos do site, defina `OPENAI_API_KEY` e opcionalmente `OPENAI_MODEL`, e configure `VITE_MAIA_API_URL` com a URL HTTPS da API antes do build do GitHub Pages. O servidor escuta em loopback para uso atrás de proxy reverso. O limitador de 10 mensagens por minuto é local ao processo e usa o endereço da conexão: atrás de proxy, configure limitação de taxa por cliente no proxy/gateway antes de expor a API. Ajuste também limites de custo na conta OpenAI. A conversa só chega ao WhatsApp quando o visitante abre o link, revisa e envia a mensagem.
