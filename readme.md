# Projeto: Gerador de QR Code & Funcionalidades para E-commerces

## Descrição

Este projeto é um kit de utilidades para e-commerces, oferecendo ferramentas como geração de QR Code, criação de senhas seguras e validação de bandeira de cartão de crédito via linha de comando. Parte de uma base construída sob orientação do instrutor Felipão da Dio, com implementações, a patir de desafio colocado pelo instrutor, de novas funcionalidades, como a validação de bandeira de cartão de crédito e o cáculo do IMC, esta última incluída exclusivamente a fim de prática dos conhecimentos aprendidos durante o bootcamp, não tendo nada a ver com a finalidade do kit.

## Objetivo

Facilitar tarefas comuns em e-commerces por meio de uma interface interativa no terminal, centralizando utilidades essenciais em um único projeto.

## Funcionalidades

- **Geração de QR Code**: Crie QR Codes personalizados a partir de links.
- **Gerador de Senhas**: Crie senhas seguras com critérios configuráveis.
- **Cálculo de IMC**: Calcule o Índice de Massa Corporal a partir de peso e altura.
- **Validação de Bandeira de Cartão**: Identifique a bandeira de um cartão de crédito pelo número.

## Tecnologias Utilizadas

- **Linguagem:** JavaScript (Node.js)
- **Principais dependências:**  
  - [prompt](https://www.npmjs.com/package/prompt)  
  - [chalk](https://www.npmjs.com/package/chalk)  
  - [qrcode-terminal](https://www.npmjs.com/package/qrcode-terminal)

## Instalação

1. Clone o repositório:
   ```sh
   git clone <https://github.com/javsgithub/qr-code-generator-project-dio.git>
   cd projeto-qrcode
   ```
2. Instale as dependências:
   ```sh
   npm install
   ```
3. Configure as opções no arquivo `.env` conforme desejado.

## Uso

Execute o projeto com:
```sh
npm run start
```
Siga as instruções no terminal para escolher a funcionalidade desejada.

## Estrutura do Projeto

- `src/`  
  - `index.js`: Ponto de entrada do app.
  - `services/`: Implementação das funcionalidades.
  - `prompts-schema/`: Schemas para prompts interativos.

---
