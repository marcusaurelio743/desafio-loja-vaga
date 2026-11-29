# Desafio Loja — Frontend

Aplicação frontend desenvolvida em Angular 19 para uma loja virtual de produtos. O sistema permite visualizar produtos disponíveis, selecionar um produto e realizar uma compra por meio de uma integração com uma API REST desenvolvida em Spring Boot.

O processamento do pagamento utiliza um gateway simulado para demonstrar o fluxo de comunicação e o retorno do resultado da transação.

## Tecnologias utilizadas

- Angular 19
- TypeScript 5.6
- Angular Material 19
- Angular CDK
- RxJS 7.8
- HTML5 e SCSS
- Reactive Forms
- Angular Router

## Funcionalidades

- Listagem de produtos disponíveis.
- Exibição de informações dos produtos, incluindo nome, descrição, preço e imagem.
- Seleção de produto para compra.
- Formulário de compra com validação de campos.
- Informações do cliente: nome e e-mail.
- Seleção do método de pagamento.
- Integração com API REST utilizando HttpClient.
- Apresentação do resultado do pagamento em uma janela de diálogo (Dialog).
- Exibição dos dados da transação, incluindo status, valor e código da operação.
- Redirecionamento automático para a página de produtos ao acessar a aplicação.

## Estrutura do projeto

```text
src/
└── app/
    ├── compra/
    │   ├── compra.component.ts
    │   ├── compra.component.html
    │   └── compra.component.scss
    │
    ├── produto/
    │   ├── produto.component.ts
    │   ├── produto.component.html
    │   └── produto.component.scss
    │
    ├── service/
    │   ├── compra.service.ts
    │   └── produto.service.ts
    │
    ├── resultado-pagamento-dialog/
    │   ├── resultado-pagamento-dialog.component.ts
    │   └── resultado-pagamento-dialog.component.html
    │
    ├── app.routes.ts
    └── app.config.ts
```

## Pré-requisitos

Para executar o projeto, é necessário ter instalado:

- Node.js e npm.
- Angular CLI 19.
- Backend Spring Boot em execução.
- Banco de dados PostgreSQL configurado no backend.

## Instalação

Clone o repositório:

```bash
git clone URL_DO_REPOSITORIO
```

Acesse a pasta do projeto:

```bash
cd desafio-loja
```

Instale as dependências:

```bash
npm install
```

## Executando a aplicação

Inicie o servidor de desenvolvimento:

```bash
npm start
```

A aplicação estará disponível em:

```text
http://localhost:4200
```

Ao acessar o endereço inicial, o sistema redirecionará automaticamente para a página de produtos.

## Comunicação com o backend

O frontend utiliza o serviço HttpClient do Angular para consumir os endpoints REST disponibilizados pelo backend Spring Boot.

URL base da API:

```text
http://localhost:8080
```

### Endpoints utilizados

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/produto` | Lista os produtos disponíveis |
| POST | `/pagamento` | Envia os dados da compra e solicita o processamento do pagamento |

### Exemplo de requisição de pagamento

```json
{
  "idProduto": 4,
  "nome": "Maria Antonia",
  "email": "maria@email.com",
  "metodo": "PIX"
}
```

## Fluxo de compra

1. O usuário acessa a página de produtos.
2. O frontend solicita a listagem de produtos ao backend.
3. O usuário seleciona um produto e inicia a compra.
4. O usuário preenche seus dados e seleciona o método de pagamento.
5. O frontend envia os dados para o endpoint `/pagamento`.
6. O backend processa a solicitação utilizando o gateway simulado.
7. O resultado retornado pela API é apresentado ao usuário por meio de um Dialog do Angular Material.

**Observação:** o processamento do pagamento utiliza um ambiente simulado, não representando uma transação financeira real.

## Build de produção

Para gerar os arquivos de produção:

```bash
npm run build
```

Os arquivos compilados serão disponibilizados no diretório de saída configurado pelo Angular.

## Observações

- O backend deve estar em execução para que as funcionalidades de listagem de produtos e processamento de pagamentos funcionem corretamente.
- A URL da API está configurada diretamente nos serviços `produto.service.ts` e `compra.service.ts`.
- O projeto utiliza o endereço local `http://localhost:8080` para comunicação com o backend.

---

**Projeto desenvolvido como parte de um desafio técnico de desenvolvimento Full Stack.**
