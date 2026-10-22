# Sistema de Gestão Financeira Compartilhada e Individual - Frontend

Aplicação web desenvolvida para planejamento, controle e acompanhamento financeiro de despesas mensais. O sistema atua como um painel analítico de organização orçamentária, permitindo tanto o controle pessoal de gastos quanto a divisão transparente de despesas entre duas pessoas (casal ou moradia conjunta).

---

## 1. Arquitetura da Aplicação (2 Telas)

A interface é estruturada em duas telas integradas:

* **Tela 1 - Gestão de Participantes**: Módulo de registro e manutenção das pessoas envolvidas no orçamento (para uso pessoal cadastra-se uma pessoa; para uso compartilhado, duas pessoas).
* **Tela 2 - Gestão Financeira Mensal**: Módulo analítico para lançamento de despesas, criação de categorias personalizadas (como Viagem e Combustível), definição do rateio de gastos e acompanhamento do balanço mensal de fechamento.

---

## 2. Engenharia de Software: Especificação de Requisitos

### 2.1. Requisitos Funcionais (RF)

| Código | Requisito Funcional | Descrição |
| :--- | :--- | :--- |
| RF01 | Cadastro de Participante | Permitir o registro do nome e endereço eletrônico (opcional) de quem utilizará o sistema. |
| RF02 | Manutenção de Participantes | Possibilitar a edição dos dados cadastrais e a exclusão de participantes da listagem. |
| RF03 | Seleção de Período | Disponibilizar seletor de mês e ano para filtragem dinâmica dos dados orçamentários. |
| RF04 | Gestão Dinâmica de Categorias | Permitir a seleção de categorias padrão e o cadastro imediato de novas categorias (ex: Viagem, Combustível) no próprio formulário. |
| RF05 | Lançamento de Despesa | Registrar títulos informando descrição, categoria, valor monetário, mês de competência e pagador. |
| RF06 | Configuração de Rateio Flexível | Permitir ao usuário escolher a responsabilidade pelo pagamento (100% individual, divisão 50/50 ou proporcional à renda como 60/40). |
| RF07 | Grade Analítica de Contas | Exibir tabela completa de lançamentos com o valor total e o detalhamento da cota calculada para cada parte. |
| RF08 | Balanço de Fechamento do Mês | Apresentar demonstrativo comparando o total desembolsado na prática por cada integrante com a sua cota justa devida. |

### 2.2. Requisitos Não Funcionais (RNF)

| Código | Requisito Não Funcional | Descrição |
| :--- | :--- | :--- |
| RNF01 | Responsividade e Usabilidade | A interface deve se adaptar com facilidade a navegadores desktop, tablets e smartphones. |
| RNF02 | Comunicação Assíncrona | Toda a comunicação com a API REST do Backend deve ocorrer via requisições HTTP assíncronas. |
| RNF03 | Validação de Entrada | Campos monetários e dados obrigatórios devem ser validados na interface antes do disparo das requisições. |
| RNF04 | Atualização Reativa de Estado | Ao alterar, incluir ou excluir qualquer despesa, os totais e o balanço do mês devem ser recalculados em tempo real na tela. |
| RNF05 | Tratamento Padronizado de Mensagens | Respostas de sucesso e eventuais erros de validação da API devem ser apresentados de forma clara e amigável ao usuário. |

---

## 3. Wireframes Estruturais das Telas

### 3.1. Tela 1 - Gestão de Participantes

Finalidade: Cadastrar quem participa da gestão das finanças (uma pessoa para controle pessoal ou duas para controle compartilhado).

```text
+-------------------------------------------------------------------------------------+
| SISTEMA DE FINANCAS                [ Participantes (Ativo) ]     [ Despesas ]       |
+-------------------------------------------------------------------------------------+
|                                                                                     |
|  REGISTRO DE PARTICIPANTE                                                           |
|  +--------------------------------------------------------------------------------+ |
|  | Nome Completo: [ Helena Colucci         ]   E-mail: [ helena@email.com       ] | |
|  | [ Salvar Participante ]                                                        | |
|  +--------------------------------------------------------------------------------+ |
|                                                                                     |
|  PARTICIPANTES ATIVOS                                                               |
|  +--------------------------------------------------------------------------------+ |
|  | Helena Colucci                                                                 | |
|  | E-mail: helena@email.com                                                       | |
|  | Identificador: 1                                   [ Editar ]    [ Excluir ]   | |
|  +--------------------------------------------------------------------------------+ |
|  | Otavio Faria (opcional para uso compartilhado)                                 | |
|  | E-mail: otavio@email.com                                                       | |
|  | Identificador: 2                                   [ Editar ]    [ Excluir ]   | |
|  +--------------------------------------------------------------------------------+ |
|                                                                                     |
|                         [ Avancar para Despesas do Mes -> ]                         |
+-------------------------------------------------------------------------------------+

### 3.2. Tela 2 - Gestão Financeira Mensal
Finalidade: Lançamento de despesas, criação dinâmica de categorias e acompanhamento do demonstrativo de fechamento do mês.

+-----------------------------------------------------------------------------------------------+
| SISTEMA DE FINANCAS         [ Participantes ]   [ Despesas (Ativo) ]        [ Periodo: 10/2026 ]|
+-----------------------------------------------------------------------------------------------+
|                                                                                               |
|  RESUMO DO PERIODO                                                                            |
|  +----------------------------+-------------------------------+-----------------------------+ |
|  | Total de Despesas do Mes   | Cota Responsavel: Helena      | Cota Responsavel: Otavio    | |
|  | R$ 4.800,00                | R$ 2.650,00                   | R$ 2.150,00                 | |
|  +----------------------------+-------------------------------+-----------------------------+ |
|                                                                                               |
|  BALANCO DE FECHAMENTO (CONTROLE COMPARTILHADO)                                               |
|  +------------------------------------------------------------------------------------------+ |
|  | Desembolso realizado por Helena: R$ 3.000,00  | Cota devida: R$ 2.650,00 (Excedente: R$ 350) |
|  | Desembolso realizado por Otavio: R$ 1.800,00  | Cota devida: R$ 2.150,00 (Deficit: R$ 350)   |
|  | Demonstrativo: Helena pagou R$ 350,00 a mais; Otavio pagou R$ 350,00 a menos da cota.     | |
|  +------------------------------------------------------------------------------------------+ |
|                                                                                               |
|  FORMULARIO DE LANCAMENTO                                                                     |
|  +------------------------------------------------------------------------------------------+ |
|  | Descricao:   [ Abastecimento Viagem        ]   Categoria: [ COMBUSTIVEL               v ]| |
|  |                                                           [ + Nova Categoria ]           | |
|  | Valor (R$):  [ 300.00                      ]   Pagador:   [ Helena                    v ]| |
|  | Rateio:      [ Compartilhado: Helena 50% (R$ 150,00) | Otavio 50% (R$ 150,00)          v ]| |
|  | Status:      [ PAGO                      v ]   [ Gravar Despesa ] [ Limpar ]              | |
|  +------------------------------------------------------------------------------------------+ |
|                                                                                               |
|  GRADE ANALITICA DE DESPESAS                                                                  |
|  +----------------------+-------------+------------+----------+----------+--------+---------+ |
|  | Descricao            | Categoria   | Total (R$) | Helena   | Otavio   | Pagador| Acoes   | |
|  +----------------------+-------------+------------+----------+----------+--------+---------+ |
|  | Aluguel              | ALUGUEL     |   2.000,00 | 1.200,00 |   800,00 | Helena | [E] [X] | |
|  | Energia Eletrica     | LUZ         |     280,00 |   140,00 |   140,00 | Otavio | [E] [X] | |
|  | Abastecimento Mercado| MERCADO     |     850,00 |   425,00 |   425,00 | Helena | [E] [X] | |
|  | Conexao Internet     | INTERNET    |     120,00 |    60,00 |    60,00 | Otavio | [E] [X] | |
|  | Abastecimento Viagem | COMBUSTIVEL |     300,00 |   150,00 |   150,00 | Helena | [E] [X] | |
|  | Curso de Especializ. | EDUCACAO    |     450,00 |   450,00 |     0,00 | Helena | [E] [X] | |
|  +----------------------+-------------+------------+----------+----------+--------+---------+ |
|  Legenda de acoes: [E] Editar  |  [X] Excluir                                                 |
+-----------------------------------------------------------------------------------------------+
