# 🍅 Pomodoro + ToDo App


![License](https://img.shields.io/badge/License-MIT-green)

Aplicação web de **produtividade** que combina a técnica **Pomodoro**
com um **gerenciador de tarefas**.

O objetivo é ajudar usuários a manter foco durante ciclos de trabalho
enquanto organizam suas tarefas diárias.

------------------------------------------------------------------------

# 🎬 Preview

![App Preview](./preview.gif)

------------------------------------------------------------------------

# 📌 Funcionalidades

## ⏱️ Pomodoro Timer

-   Temporizador baseado na técnica Pomodoro
-   Ajuste dinâmico do tempo de trabalho
-   Alternância automática entre **tempo de trabalho** e **tempo de
    descanso**
-   Contador de ciclos concluídos
-   Botões:
    -   **Start**
    -   **Pause**
    -   **Reset**
-   Feedback visual com cores
    -   🟢 Trabalho
    -   🔴 Descanso

------------------------------------------------------------------------

## ✅ ToDo List

-   Adicionar tarefas
-   Marcar tarefas como concluídas
-   Excluir tarefas
-   Scroll automático quando a lista cresce
-   Estilo visual para tarefas concluídas

------------------------------------------------------------------------

# 🧠 Técnica Pomodoro

A técnica Pomodoro consiste em ciclos de foco:

1.  Trabalhar por um período definido
2.  Fazer uma pausa curta
3.  Repetir o processo

Neste projeto:

Trabalho → definido pelo usuário
Descanso → **1/5 do tempo de trabalho**

Exemplo:

    Trabalho: 25 min
    Descanso: 5 min

------------------------------------------------------------------------

# 🛠️ Tecnologias

![React](https://img.shields.io/badge/React-18-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-38B2AC?logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-Build%20Tool-646CFF?logo=vite)



Hooks utilizados:

-   `useState`
-   `useEffect`

------------------------------------------------------------------------

# ⚙️ Lógica do Timer

O timer utiliza `setInterval` dentro de um `useEffect` para atualizar o
estado a cada segundo.

``` ts
useEffect(() => {
  if (!isRunning) return;

  const timer = setInterval(() => {
    setTime((time) => {
      if (time <= 1) {
        return 0;
      }
      return time - 1;
    });
  }, 1000);

  return () => clearInterval(timer);
}, [isRunning]);
```

Quando o tempo chega a **0**, o sistema alterna automaticamente entre
**trabalho** e **descanso**.

------------------------------------------------------------------------

# 📂 Estrutura do Projeto

    src
     ├── App.tsx //seguindo o padrão do desafio, todos os componentes estão dentro do app.tsx
     ├── main.tsx
     ├── index.css


Componentes principais:

### Pomodoro

Responsável por:

-   contagem regressiva
-   alternância trabalho/descanso
-   controle de ciclos

### ToDo

Responsável por:

-   gerenciamento de tarefas
-   estado de conclusão
-   remoção de tarefas

------------------------------------------------------------------------

# ▶️ Como rodar o projeto

### 1️⃣ Clonar repositório

    git clone https://github.com/sidneycirinosf/pomodoro-todo-app.git

### 2️⃣ Entrar na pasta

    cd pomodoro-todo-app

### 3️⃣ Instalar dependências

    npm install

### 4️⃣ Rodar aplicação

    npm run dev

Abrir:

    http://localhost:5173

------------------------------------------------------------------------

# 👨‍💻 Autor

Desenvolvido por **Sidney Cirino**
