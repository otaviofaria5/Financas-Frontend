# Sistema de Gestão Financeira Compartilhada e Individual - Frontend

Aplicação web desenvolvida em **React + Vite + Tailwind CSS** para planejamento, controle e acompanhamento financeiro de despesas mensais, integrada à API REST em **Spring Boot** com persistência em **PostgreSQL** e autenticação via **JWT**.

O sistema atua como um painel analítico de organização orçamentária, permitindo tanto o controle pessoal de gastos quanto a divisão transparente de despesas entre duas pessoas (casal ou moradia conjunta), com dados isolados por conta de usuário.

---

## 1. Arquitetura e Telas da Aplicação

A interface utiliza navegação por **menu lateral (Sidebar)** e conta com alternância de tema **Claro / Escuro** no canto superior direito:

* **Login e Registro (`Login.jsx` / `Registro.jsx`)**: Criação de conta e autenticação com e-mail e senha integrados ao backend (`/api/auth/register` e `/api/auth/login`), armazenando o token JWT no navegador para manter a sessão ativa.
* **Dashboard (`Dashboard.jsx`)**: Visão consolidada do mês selecionado e balanço de fechamento entre os participantes.
* **Despesas (`Despesas.jsx`)**: Lançamento, edição, exclusão e listagem de despesas mensais com configuração de rateio (individual ou compartilhado).
* **Pessoas (`Pessoas.jsx`)**: Cadastro e manutenção das pessoas envolvidas no orçamento da conta logada.
* **Categorias (`Categorias.jsx`)**: Consulta, criação dinâmica e remoção de categorias personalizadas (Aluguel, Mercado, Viagem, Combustível, etc.).

---

## 2. Engenharia de Software: Especificação de Requisitos

### 2.1. Requisitos Funcionais (RF)

| Código | Requisito Funcional | Descrição |
| :--- | :--- | :--- |
| RF01 | Cadastro e Login de Usuário | Permitir criação de conta (`POST /api/auth/register`) e autenticação com e-mail e senha (`POST /api/auth/login`) com sessão mantida via token JWT e opção de logout. |
| RF02 | Cadastro de Participante | Permitir o registro do nome e endereço eletrônico (opcional) de quem participará das despesas da conta. |
| RF03 | Manutenção de Participantes | Possibilitar a edição dos dados cadastrais e a exclusão de participantes da listagem. |
| RF04 | Seleção de Período | Disponibilizar seletor de mês e ano (`MM/AAAA`) para filtragem dinâmica dos dados orçamentários. |
| RF05 | Gestão Dinâmica de Categorias | Permitir a seleção de categorias existentes e o cadastro de novas categorias (ex: Viagem, Combustível). |
| RF06 | Lançamento de Despesa | Registrar títulos informando descrição, categoria, valor monetário, mês de competência e pagador. |
| RF07 | Configuração de Rateio Flexível | Permitir ao usuário escolher a responsabilidade pelo pagamento (100% individual, divisão 50/50 ou proporcional como 60/40). |
| RF08 | Grade Analítica de Contas | Exibir tabela completa de lançamentos com o valor total e o detalhamento da cota calculada para cada parte. |
| RF09 | Balanço de Fechamento do Mês | Apresentar demonstrativo comparando o total desembolsado na prática por cada integrante com a sua cota justa devida. |
| RF10 | Alternância de Tema (Claro / Escuro) | Permitir ao usuário alternar entre modo claro e modo escuro com preferência salva no `localStorage`. |

### 2.2. Requisitos Não Funcionais (RNF)

| Código | Requisito Não Funcional | Descrição |
| :--- | :--- | :--- |
| RNF01 | Responsividade e Usabilidade | A interface deve se adaptar com facilidade a navegadores desktop, tablets e smartphones. |
| RNF02 | Comunicação Assíncrona com API + PostgreSQL | Toda persistência ocorre na API REST Spring Boot conectada ao banco de dados relacional **PostgreSQL**, via requisições HTTP assíncronas (`fetch`). |
| RNF03 | Segurança na Comunicação (JWT) | O cliente HTTP (`src/services/api.js`) envia automaticamente o header `Authorization: Bearer <token>` em todas as requisições protegidas. |
| RNF04 | Validação de Entrada | Campos obrigatórios, senhas (mínimo 4 caracteres) e valores monetários são validados na interface antes do envio. |
| RNF05 | Atualização Reativa de Estado | Ao alterar, incluir ou excluir registros, a interface atualiza os dados e totais em tempo real. |
| RNF06 | Tratamento Padronizado de Mensagens | Erros retornados pela API (credenciais inválidas, validações ou conflitos) são apresentados de forma clara ao usuário. |

---

## 3. Estrutura do Projeto

```text
frontend-financas/
├── .env                          # VITE_API_URL=http://localhost:8080/api
└── src/
    ├── components/
    │   ├── Navbar.jsx            # Menu lateral (Sidebar)
    │   ├── BalancoCard.jsx       # Card de saldo por pessoa
    │   ├── DespesaForm.jsx       # Formulário de lançamento/edição
    │   └── DespesaTable.jsx      # Tabela de despesas
    ├── pages/
    │   ├── Login.jsx             # Tela de autenticação
    │   ├── Registro.jsx          # Tela de criação de conta
    │   ├── Dashboard.jsx         # Resumo e balanço mensal
    │   ├── Despesas.jsx          # Gestão de despesas
    │   ├── Pessoas.jsx           # Gestão de participantes
    │   └── Categorias.jsx        # Gestão de categorias
    ├── services/
    │   ├── api.js                # Cliente HTTP base com JWT Bearer
    │   ├── authService.js        # Login, registro e controle de sessão
    │   ├── pessoasService.js     # Integração com /api/pessoas
    │   ├── categoriasService.js  # Integração com /api/categorias
    │   └── despesasService.js    # Integração com /api/despesas
    ├── utils/
    │   └── formatters.js         # Formatação monetária e de datas
    ├── App.jsx                   # Controle de sessão, tema e navegação
    ├── index.css                 # Tailwind CSS + esquema de cor dark
    └── main.jsx
```

---

## 4. Wireframes Estruturais das Telas

### 4.1. Telas de Autenticação — Login e Registro

```text
+-------------------------------------------------------------------------------------+
|                                                                      [ Claro/Escuro]|
|                                                                                     |
|                       +-------------------------------------+                       |
|                       |                [ R$ ]               |                       |
|                       |               Entrar                |                       |
|                       |  E-mail: [ seu@email.com         ]  |                       |
|                       |  Senha:  [ ••••••••              ]  |                       |
|                       |  [            Entrar             ]  |                       |
|                       |     Não tem conta? Criar conta      |                       |
|                       +-------------------------------------+                       |
+-------------------------------------------------------------------------------------+
```

### 4.2. Painel Principal — Sidebar + Gestão de Participantes e Finanças

```text
+--------------------+----------------------------------------------------------------+
|  [R$] Finanças.    |  Página atual                        [ Claro/Escuro ] [ Sair ] |
|                    +----------------------------------------------------------------+
|  PRINCIPAL         |                                                                |
|  > Dashboard       |  CADASTRO / GESTÃO                                             |
|  > Despesas        |  +----------------------------------------------------------+  |
|                    |  | Formulário da tela selecionada (Pessoas, Categorias ou   |  |
|  CADASTROS         |  | Despesas) integrado ao Backend Spring Boot + PostgreSQL  |  |
|  > Pessoas         |  +----------------------------------------------------------+  |
|  > Categorias      |                                                                |
|                    |  LISTAGEM / BALANÇO MENSAL                                     |
|                    |  +----------------------------------------------------------+  |
|                    |  | Registros isolados da conta autenticada via token JWT    |  |
|                    |  +----------------------------------------------------------+  |
+--------------------+----------------------------------------------------------------+
```

---

## 5. Instruções de Execução

### 5.1. Pré-requisitos
* **Node.js** instalado
* Backend (`backend-financas`) em execução com **PostgreSQL** configurado e rodando em `http://localhost:8080`

### 5.2. Configuração de Ambiente (`.env`)
Crie um arquivo `.env` na raiz do `frontend-financas`:
```env
VITE_API_URL=http://localhost:8080/api
```

### 5.3. Instalação e Inicialização
```powershell
cd "C:\Users\Helena Colucci\frontend-financas"
npm.cmd install
npm.cmd run dev
```

*(No Git Bash ou Linux/macOS, utilize `npm install` e `npm run dev`.)*

A aplicação ficará disponível em: `http://localhost:5173`
