# PokéMundo

Aplicação web responsiva desenvolvida com React para explorar Pokémon por meio da PokéAPI. O projeto reúne navegação entre páginas, componentes reutilizáveis, consumo de dados externos e alternância entre tema claro e escuro.

## Acesso ao projeto

- **Aplicação publicada:** https://entrega-parcial-do-projeto-final.vercel.app
- **Repositório:** https://github.com/estersanli/entrega-parcial-do-projeto-final

## Capturas de tela

As imagens abaixo mostram a aplicação nos temas claro e escuro, em telas de computador e celular.

### Desktop — tema claro
<img width="1349" height="596" alt="PokéMundo no desktop — tema claro" src="https://github.com/user-attachments/assets/3a4263df-dc20-4b4c-af85-adaa80143f3d" />

### Desktop — tema escuro
<img width="1351" height="592" alt="PokéMundo no desktop — tema escuro" src="https://github.com/user-attachments/assets/a31526cc-1be8-46e2-9927-93569247685a" />

### Mobile — tema claro
<img width="720" height="1359" alt="PokéMundo no celular — tema claro" src="https://github.com/user-attachments/assets/cf7426cd-7cd6-4ec5-a0ee-00212d32fefe" />

### Mobile — tema escuro
<img width="720" height="1358" alt="PokéMundo no celular — tema escuro" src="https://github.com/user-attachments/assets/1e13b921-1f3e-48b9-b5f7-1085fd1bc82a" />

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

A aplicação está publicada na **Vercel**: https://entrega-parcial-do-projeto-final.vercel.app

O projeto utiliza `npm run build` como comando de build e `dist` como diretório de saída. O arquivo `vercel.json` configura o fallback das rotas da SPA para `index.html`.

Antes da entrega, confira no navegador a navegação entre Início, Catálogo e Sobre, o acesso direto às rotas, o carregamento dos dados da PokéAPI e a alternância de tema em telas de computador e celular.

## Parte 4 – Reflexão

Ter um projeto documentado e publicado no portfólio demonstra que o desenvolvedor consegue ir além de escrever código: mostra que ele sabe organizar, finalizar e disponibilizar uma aplicação para outras pessoas utilizarem. Um projeto acessível publicamente permite que recrutadores e outros profissionais conheçam, na prática, as habilidades técnicas aplicadas, a qualidade da interface e a capacidade de resolver problemas.

O README é uma das primeiras coisas que um recrutador lê porque apresenta rapidamente o objetivo do projeto, as tecnologias utilizadas, suas funcionalidades e como executá-lo. Uma documentação clara facilita a avaliação do trabalho, transmite profissionalismo e ajuda quem está analisando o repositório a compreender o projeto sem precisar investigar todos os arquivos do código.
