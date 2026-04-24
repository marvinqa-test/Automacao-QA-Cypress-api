# 🚀 Projeto de Automação de Testes - API Restful Booker

Este projeto tem como objetivo automatizar cenários de teste da API pública de reservas de hotel **Restful Booker API**, contemplando operações essenciais de:

* ✅ Cadastro de reserva
* 🔄 Atualização de reserva
* ❌ Exclusão de reserva

A automação foi desenvolvida utilizando **Cypress**, com foco em **boas práticas de organização, reutilização e legibilidade dos testes**.

![Cypress](https://img.shields.io/badge/tested%20with-Cypress-04C38E)
![Status](https://img.shields.io/badge/status-Em%20Desenvolvimento-yellow)
![Node](https://img.shields.io/badge/node-%3E%3D18-brightgreen)

---

# 🧪 📌 Objetivo

Validar o comportamento da API em fluxos completos de CRUD (Create, Update, Delete), garantindo:

* Integridade dos dados retornados
* Respostas corretas da API
* Uso adequado de autenticação
* Independência entre cenários de teste

---

# 🛠️ Tecnologias utilizadas

* Cypress
* JavaScript
* Faker JS (locale pt_BR)
* Node.js

---

# 🧱 Estrutura do projeto

```bash
cypress/
│
├── e2e/                # Cenários de teste
│
├── support/
│   ├── commands/      # Commands customizados
│   │   ├── auth.commands.js
│   │   ├── Atualizar_reserva.commands.js
│   │   ├── Cadastrar_reserva.commands.js
│   │   ├── Deletar_reserva.commands.js
│   │   ├── e2e.js
│
├── factories/         # Geração de dados dinâmicos
│
├── fixtures/          # Massa de dados fixa
```

---

# 🔄 Arquitetura adotada

O projeto foi estruturado com foco em **reutilização e desacoplamento**, seguindo práticas comuns em automação de testes:

### ✔️ Commands customizados

* Encapsulam chamadas à API
* Evitam duplicação de código
* Simplificam os testes

Exemplo:

```js
cy.CadastrarReserva()
cy.DeletarReserva()
```

---

### ✔️ Factory de dados

Utilização do **faker.js (pt_BR)** para geração de dados dinâmicos:

* Nomes aleatórios
* Datas de reserva
* Informações realistas

👉 Isso evita dependência de dados fixos e aumenta a robustez dos testes.

---

### ✔️ Separação de responsabilidades

* Testes → validam comportamento
* Commands → executam ações
* Factory → gera dados

---

# 🔐 Autenticação

Foi implementado um command específico para autenticação:

```js
cy.login()
```

O token é utilizado internamente nos commands que necessitam autenticação.

---

# ▶️ Como executar o projeto

## 📦 1. Instalar dependências

```bash
npm install
```

---

## 🔐 2. Executar os testes

Para rodar os testes, é necessário informar as credenciais da API via linha de comando:

```bash
npx cypress open --env username=admin,password=password123
```

Ou em modo headless:

```bash
npx cypress run --env username=admin,password=password123
```

---

# ⚠️ Importante sobre credenciais

As credenciais utilizadas neste projeto são da própria API pública de testes:

* username: `admin`
* password: `password123`

👉 Em um cenário real:

* ❌ essas informações **não estariam expostas no comando**
* ✔️ seriam armazenadas em variáveis de ambiente seguras
* ✔️ integradas via CI/CD (GitHub Actions, GitLab, etc.)

---

# 🧪 Cenários implementados

### 📌 Cadastro de reserva

* Criação com dados válidos
* Validação do retorno da API

---

### 🔄 Atualização de reserva

* Atualização de dados existentes
* Validação de persistência

---

### ❌ Exclusão de reserva

* Remoção de reserva existente
* Validação de sucesso da operação

---

# 💡 Boas práticas aplicadas

✔️ Uso de commands customizados
✔️ Separação de responsabilidades
✔️ Dados dinâmicos com factory
✔️ Testes independentes
✔️ Evita variáveis globais
✔️ Código limpo e legível
✔️ Reutilização de lógica

---

# 🧠 Considerações finais

Este projeto foi desenvolvido com o objetivo de praticar e demonstrar:

* Organização de testes automatizados
* Boas práticas em Cypress
* Estrutura escalável para testes de API
* Clareza e legibilidade no código

---

# 📎 Documentação da API

Para mais detalhes sobre os endpoints utilizados:

👉 https://restful-booker.herokuapp.com/apidoc/index.html#api-Booking-CreateBooking

---

# 👨‍💻 Autor

Projeto desenvolvido para fins de estudo e evolução profissional em QA.
