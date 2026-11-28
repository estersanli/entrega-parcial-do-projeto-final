# PokéMundo

Aplicação web responsiva desenvolvida com React para explorar Pokémon por meio da PokéAPI. O projeto reúne navegação entre páginas, componentes reutilizáveis, consumo de dados externos e alternância entre tema claro e escuro.

## Acesso ao projeto

- **Repositório:** https://github.com/estersanli/entrega-parcial-do-projeto-final
- **Deploy:** aguardando publicação na Vercel ou Netlify.

## Capturas de tela

Adicione nesta seção as capturas reais da aplicação após executar o projeto:

- **Desktop:** `docs/screenshots/desktop.png`
- **Mobile:** `docs/screenshots/mobile.png`

As imagens devem ser salvas nesses caminhos e incorporadas aqui quando forem capturadas.

## Funcionalidades

- Página inicial com apresentação do PokéMundo.
- Catálogo com dados obtidos diretamente da PokéAPI.
- Páginas navegáveis com React Router.
- Estados de carregamento e erro durante as requisições.
- Alternância entre tema claro e escuro, com preferência salva no `localStorage`.
- Layout responsivo para diferentes tamanhos de tela.

## Tecnologias utilizadas

- React 18
- Vite
- React Router DOM
- Tailwind CSS
- JavaScript (ES Modules)
- PokéAPI

## Como executar localmente

1. Instale o [Node.js](https://nodejs.org/).
2. Clone o repositório:

   ```bash
   git clone https://github.com/estersanli/entrega-parcial-do-projeto-final.git
   ```

3. Entre na pasta:

   ```bash
   cd entrega-parcial-do-projeto-final
   ```

4. Instale as dependências:

   ```bash
   npm install
   ```

5. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

6. Para gerar a versão de produção:

   ```bash
   npm run build
   ```

7. Para visualizar a versão gerada:

   ```bash
   npm run preview
   ```

## Publicação

O projeto está preparado para hospedagem em:

- **Vercel:** importe o repositório e utilize `npm run build` como comando de build e `dist` como diretório de saída. O arquivo `vercel.json` configura o fallback das rotas da SPA.
- **Netlify:** utilize `npm run build` como comando de build e `dist` como diretório de publicação. O arquivo `public/_redirects` configura o fallback para `index.html`.

Após publicar, substitua o status acima pelo endereço público do deploy e teste as rotas diretamente no navegador, além da navegação, responsividade e carregamento da API.

## Parte 4 – Reflexão

Ter um projeto documentado e publicado no portfólio demonstra que o desenvolvedor consegue ir além de escrever código: mostra que ele sabe organizar, finalizar e disponibilizar uma aplicação para outras pessoas utilizarem. Um projeto acessível publicamente permite que recrutadores e outros profissionais conheçam, na prática, as habilidades técnicas aplicadas, a qualidade da interface e a capacidade de resolver problemas.

O README é uma das primeiras coisas que um recrutador lê porque apresenta rapidamente o objetivo do projeto, as tecnologias utilizadas, suas funcionalidades e como executá-lo. Uma documentação clara facilita a avaliação do trabalho, transmite profissionalismo e ajuda quem está analisando o repositório a compreender o projeto sem precisar investigar todos os arquivos do código.
