# 🧠 LabSUS UFT – Chat Bot

Aplicação web de chat com Inteligência Artificial, desenvolvida no contexto do **LabSUS – Universidade Federal do Tocantins (UFT)**.

Este projeto é uma adaptação de uma interface de chatbot baseada em Next.js, modificada para uso com **modelo local via Ollama**, permitindo execução sem dependência de APIs pagas.

---

## 🚀 Sobre o Projeto

O sistema fornece uma interface de chat semelhante ao ChatGPT, com suporte a respostas em tempo real, utilizando um modelo de linguagem executado localmente.

---

## 🛠️ Tecnologias

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Ollama (modelo local)
- Server-Sent Events (SSE)

---

## 📦 Instalação

### 1. Clonar o repositório

```bash
git clone https://github.com/goldenluke/llama-lite.git
cd llama-lite
````

---

### 2. Instalar dependências

```bash
npm install
```

---

### 3. Instalar o Ollama

```bash
curl -fsSL https://ollama.com/install.sh | sh
```

---

### 4. Rodar o modelo

```bash
ollama run llama3
```

---

### 5. Iniciar aplicação

```bash
npm run dev
```

Acesse:

```
http://localhost:3000/chat
```

---

## 🧪 Teste da API

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "You are a helpful assistant",
    "messages": [
      {
        "role": "user",
        "parts": [{"type": "text", "text": "hello"}]
      }
    ]
  }'
```

---

## 📚 Base do Projeto

Este projeto foi baseado no repositório:

* [https://github.com/blrchen/chatgpt-lite](https://github.com/blrchen/chatgpt-lite)

A estrutura original foi adaptada para uso com modelo local via Ollama, substituindo a dependência de APIs externas.

---

## 🏛️ Contexto

Projeto vinculado ao:

**LabSUS – Laboratório de Inovação em Saúde Pública**
Universidade Federal do Tocantins (UFT)

---

## 👨‍💻 Autor

Lucas Dourado

---

## 📄 Licença

MIT License (mantida conforme o projeto original)

```
