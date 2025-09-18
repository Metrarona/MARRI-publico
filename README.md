# Marri

## Visão Geral do Projeto

Este é um projeto Next.js para a plataforma Marri, focado em educação e inteligência artificial. Ele oferece funcionalidades como autenticação de usuário, trilhas de aprendizado e perfis de usuário.

## Tecnologias Utilizadas

O projeto utiliza as seguintes tecnologias e bibliotecas:

- **Next.js**: Framework React para aplicações web.
- **React**: Biblioteca JavaScript para construção de interfaces de usuário.
- **Tailwind CSS**: Framework CSS para estilização rápida e responsiva.
- **TypeScript**: Superset do JavaScript que adiciona tipagem estática.
- **bcrypt**: Biblioteca para hash de senhas.
- **jsonwebtoken**: Implementação de JSON Web Tokens para autenticação.
- **better-sqlite3**: Driver SQLite para Node.js.
- **react-markdown**: Componente React para renderizar Markdown.
- **remark-gfm**: Plugin Remark para suporte a GitHub Flavored Markdown.

## Começando

Para configurar e executar o projeto localmente, siga estas etapas:

### Pré-requisitos

Certifique-se de ter o Node.js e o npm (ou yarn) instalados em sua máquina.

### Instalação

1. Clone o repositório:

   ```bash
   git clone <URL_DO_REPOSITORIO>
   cd marri
   ```

2. Instale as dependências do projeto:

   ```bash
   npm install
   # ou yarn install
   ```

### Executando o Servidor de Desenvolvimento

Para iniciar o servidor de desenvolvimento:

```bash
npm run dev
# ou yarn dev
```

Abra [http://localhost:3000](http://localhost:3000) em seu navegador para ver o resultado.

### Construindo para Produção

Para construir o aplicativo para produção:

```bash
npm run build
# ou yarn build
```

Para iniciar o servidor de produção:

```bash
npm run start
# ou yarn start
```

## Estrutura do Projeto

A estrutura de pastas do projeto é organizada da seguinte forma:

- **`/public`**:
  - Contém ativos estáticos como imagens (`imgs/logo-marri.png`) e arquivos JSON (`_da-teoria-a-pratica.json`, `data.json`, etc.) que podem ser usados para conteúdo dinâmico ou dados de configuração.
- **`/src/app`**:
  - O diretório principal para as rotas e a interface do usuário da aplicação Next.js.
  - `favicon.ico`, `globals.css`, `layout.tsx`, `page.tsx`, `not-found.tsx`: Arquivos padrão do Next.js para layout global, página inicial e tratamento de erros.
  - **`/src/app/api`**:
    - Contém os endpoints da API para diversas funcionalidades.
    - **`/src/app/api/login/route.ts`**: Lida com a lógica de autenticação de usuários.
    - **`/src/app/api/profile/route.ts`**: Gerencia as operações relacionadas ao perfil do usuário.
    - **`/src/app/api/signup/route.ts`**: Lida com o registro de novos usuários.
  - **`/src/app/components`**:
    - Contém componentes React reutilizáveis que são usados em toda a aplicação.
    - `action.jsx`, `features.jsx`, `footer.jsx`: Exemplos de componentes para ações, recursos e rodapé.
  - **`/src/app/dashboard`**:
    - Contém a página principal do painel do usuário (`page.tsx`).
  - **`/src/app/learning-path`**:
    - Contém as páginas relacionadas às trilhas de aprendizado.
    - `page.tsx`: Página de listagem ou introdução às trilhas.
    - **`/[id]/page.tsx`**: Página dinâmica para exibir detalhes de uma trilha de aprendizado específica.
  - **`/src/app/login`**:
    - Contém a página de login do usuário (`page.tsx`).
  - **`/src/app/profile`**:
    - Contém a página de perfil do usuário (`page.tsx`).
  - **`/src/app/signup`**:
    - Contém a página de registro de novos usuários (`page.tsx`).
- **`/src/lib`**:
  - Contém módulos de biblioteca e utilitários, como a configuração do banco de dados.
  - `db.ts`: Configuração e funções para interação com o banco de dados SQLite.

## API Endpoints

Os seguintes endpoints da API estão disponíveis:

- `POST /api/login`: Autentica um usuário existente.
- `GET /api/profile`: Retorna os dados do perfil do usuário autenticado.
- `POST /api/signup`: Registra um novo usuário.

## Banco de Dados

O projeto utiliza um banco de dados SQLite (`local.db`) para armazenar dados. A interação com o banco de dados é gerenciada através do arquivo `src/lib/db.ts`.

## Funcionalidades

- **Autenticação de Usuário**: Login e registro de usuários.
- **Perfis de Usuário**: Visualização e gerenciamento de perfis.
- **Trilhas de Aprendizado**: Exibição de trilhas de aprendizado com páginas detalhadas.
- **Dashboard**: Uma área para o usuário acessar informações e funcionalidades principais.
