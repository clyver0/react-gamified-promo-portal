# Aniversário de Prêmios — Hotsite Promocional Interativo

![React 18](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite 7](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![Axios Mock Adapter](https://img.shields.io/badge/Axios-Mock_Adapter-5A29E4?logo=axios&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animations-0055FF?logo=framer&logoColor=white)

> **Live Demo:** https://react-gamified-promo-portal.vercel.app/
>
> **Modo Portfólio Interativo:** esta aplicação roda **100% no navegador**, sem necessidade de backend ou banco de dados externo. Todas as requisições REST são interceptadas na camada do Axios por um **Mock Adapter** com persistência em `localStorage`, mantendo intacta a arquitetura original de produção.

---

## Sobre o Projeto

Hotsite completo de campanha promocional de varejo com área autenticada, cadastro de notas fiscais (Pin-code), geração de números da sorte, consultas públicas e gamificação interativa (**Balão Premiado**).

### Funcionalidades

- **Landing Page (Home)**: Hero responsivo (Desktop/Mobile), passo a passo de como participar, vitrine de prêmios (carro, motos e vale-compras) e carrossel de marcas participantes.
- **Autenticação & Cadastro**: verificação de CPF, login, cadastro completo com busca automática de endereço via ViaCEP, recuperação de senha, alteração de senha, edição e exclusão de dados (LGPD).
- **Área Logada**:
  - **Meus Cupons**: resumo de total em compras, quantidade de cupons, modal de números da sorte, chances no jogo e detalhamento expansível por cupom.
  - **Cadastrar Cupons**: validação e máscara de Pin-code (17 letras) com atualização imediata de saldo, números da sorte e chances na gamificação.
  - **Balão Premiado (`/game/`)**: mini-game interativo com animações, efeitos sonoros e premiação instantânea em modal (com alternância entre vitória e tentativa sem prêmio para facilitar a avaliação).
  - **Meus Prêmios**: listagem dos prêmios conquistados e disponíveis na campanha.
- **Consultas Públicas**:
  - **Produtos Participantes**: busca em tempo real por nome, marca ou código EAN.
  - **Ganhadores**: listagem filtrável por nome/CPF separada por modalidade (Carro, Moto e Vale-Compras Instantâneo).
  - **Dúvidas (FAQ & SAC)**: perguntas frequentes por categoria e formulário de atendimento.
  - **Documentos Legais**: visualização de regulamentos e política de privacidade em modal PDF.

---

## Arquitetura REST + Modo Demo

A aplicação preserva 100% da arquitetura original de consumo de API REST, alternando entre o backend real e o mock local apenas por variável de ambiente (`VITE_DEMO_MODE`):

```text
+---------------------------------------------------------------+
|                   Componentes / Páginas React                 |
+-------------------------------+-------------------------------+
                                |
                                v
+---------------------------------------------------------------+
|               Axios Client (src/services/api.js)              |
|        Request Interceptor (Token) + Response Interceptor     |
+---------------+-------------------------------+---------------+
                |                               |
  VITE_DEMO_MODE=false             VITE_DEMO_MODE=true
                |                               |
                v                               v
+-------------------------------+   +---------------------------+
|      API REST de Produção     |   |  demoAdapter.js (Mock)    |
|     (VITE_API_URL)            |   |  Latência simulada (240ms)|
+-------------------------------+   +-------------+-------------+
                                                  |
                                                  v
                                    +---------------------------+
                                    |       localStorage        |
                                    |  (estado persistido +     |
                                    |   botão Resetar dados)    |
                                    +---------------------------+
```

---

## Stack Tecnológica

- **React 18** + **Vite 7**
- **React Router DOM v6**
- **Axios** (com custom `adapter` para modo demonstração)
- **Tailwind CSS v4**
- **Framer Motion / Motion** & **Swiper**
- **SweetAlert2** & **React Modal**
- **React Icons**

---

## Como Testar a Versão Demo

1. **Login em 1 clique**: clique em **"Entrar como Demo"** no banner fixo no canto inferior esquerdo (ou acesse `/login/` e clique em **"Entrar com conta Demo (1 clique)"**).
2. **Cadastrar Cupom**: acesse **Cadastrar Cupons**, clique em **"Preencher Pin-code demo"** para gerar um código válido de 17 letras e envie o formulário — seu saldo, números da sorte e chances no jogo serão atualizados na hora.
3. **Jogar no Balão Premiado**: acesse **Balão Premiado** no menu superior (ou clique em **Jogar** em Meus Cupons) e estoure os balões para testar tanto o fluxo de vitória (que registra um novo prêmio em **Meus Prêmios**) quanto o de tentativa sem prêmio.
4. **Editar Dados & Persistência**: altere informações em **Meus Dados** ou envie uma mensagem em **Dúvidas** — tudo permanece salvo no `localStorage`.
5. **Resetar Dados**: clique em **"Resetar dados"** no canto inferior esquerdo para restaurar o estado inicial da demonstração.

---

## Como Rodar Localmente

```bash
# 1. Clone o repositório
git clone https://github.com/clyver0/react-gamified-promo-portal.git
cd react-gamified-promo-portal

# 2. Instale as dependências
npm install

# 3. Configure as variáveis de ambiente
cp .env.example .env

# 4. Inicie o servidor de desenvolvimento
npm start
```

### Build de Produção

```bash
npm run build
npm run preview
```

---

## Deploy na Vercel

1. Importe o repositório público na Vercel.
2. Nas configurações de **Environment Variables**, adicione:
   - `VITE_DEMO_MODE` = `true`
3. O arquivo `vercel.json` já inclui o rewrite SPA (`/(.*) -> /index.html`) para evitar erros 404 ao recarregar rotas internas.

---

## Nota de Privacidade

Esta é uma versão pública higienizada exclusivamente para fins de portfólio:
- Não contém credenciais, chaves de API, scripts de analytics/rastreamento (GTM, GA, Clarity, PostHog) ou domínios corporativos internos.
- Todos os consumidores, cupons, ganhadores, PDFs e prêmios exibidos são **100% fictícios** e simulados localmente no navegador.

---

Desenvolvido por **[Leonardo Florencio](https://github.com/clyver0/)**.
