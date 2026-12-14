# Carine Torres | Arquitetura • Interiores

Site institucional desenvolvido em React, TypeScript, Vite, Tailwind CSS e GSAP para apresentação do escritório **Carine Torres | Arquitetura • Interiores**.

## Tecnologias principais

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- GSAP + ScrollTrigger
- Lucide React

## Estrutura editável

As informações principais ficam centralizadas em arquivos modulares:

- `src/config/siteConfig.ts`: identidade institucional, textos da abertura, biografia, formação acadêmica e links oficiais (WhatsApp, Instagram e Google Maps).
- `src/config/theme.ts` e `src/index.css`: paleta oficial e variáveis CSS.
- `src/data/projects.ts`: galeria visual de fotografias de arquitetura e interiores com proporções originais.
- `src/data/services.ts`: serviços oferecidos pelo escritório.
- `src/data/differentials.ts`: princípios de trabalho.
- `src/data/faq.ts`: perguntas frequentes.

## Como instalar e executar localmente

Pré-requisitos: Node.js 20+ e npm.

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Inicie o servidor de desenvolvimento local:
   ```bash
   npm run dev
   ```
   O site ficará disponível em `http://localhost:3000`.

## Como gerar o build de produção

Para validar tipos e gerar a pasta de produção (`build/`):

```bash
npm run lint
npm run build
```

- **Comando de build:** `npm run build`
- **Diretório de publicação:** `build`

Para pré-visualizar o build localmente:

```bash
npm run preview
```

## Como publicar no GitHub

1. Crie um repositório vazio no GitHub.
2. No diretório do projeto, inicialize e envie os arquivos:
   ```bash
   git init
   git add .
   git commit -m "chore: prepara site Carine Torres Arquitetura para produção"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
   git push -u origin main
   ```

## Como conectar e publicar na Netlify

1. Acesse sua conta na [Netlify](https://app.netlify.com/) e clique em **Add new site > Import an existing project**.
2. Conecte seu repositório do GitHub.
3. O arquivo `netlify.toml` já configura automaticamente:
   - **Build command:** `npm run build`
   - **Publish directory:** `build`
   - **SPA Redirect:** todas as rotas direcionam para `/index.html` com status `200`.
4. Clique em **Deploy site**.

Caso prefira publicar manualmente sem GitHub, basta enviar diretamente a pasta `build/` gerada na etapa de build no painel **Deploy manually** da Netlify.
