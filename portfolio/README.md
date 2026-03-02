# ✦ dev.leo — Portfólio

Landing page de portfólio moderna construída com **Vite + React + Tailwind CSS v4**.

---

## 🚀 Como rodar o projeto

### Passo 1 — Instalar dependências

```bash
npm install
```

### Passo 2 — Rodar em modo de desenvolvimento

```bash
npm run dev
```

Acesse: [http://localhost:5173](http://localhost:5173)

### Passo 3 — Gerar build de produção

```bash
npm run build
```

### Passo 4 — Visualizar o build de produção localmente

```bash
npm run preview
```

---

## 📁 Estrutura do projeto

```
portfolio/
├── index.html                  # Entry point HTML
├── vite.config.js              # Vite + Tailwind v4 config
├── package.json
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx                # Monta o React no DOM
    ├── App.jsx                 # Compõe todas as seções
    ├── index.css               # Tailwind v4 + variáveis CSS
    ├── data.js                 # Todos os dados estáticos (edite aqui!)
    ├── hooks/
    │   └── useInView.js        # Hook de animação por scroll
    └── components/
        ├── Background.jsx      # Glows e noise decorativos
        ├── Navbar.jsx          # Navegação fixa com blur
        ├── Hero.jsx            # Seção principal
        ├── About.jsx           # Sobre mim
        ├── Skills.jsx          # Habilidades com barra animada
        ├── Projects.jsx        # Projetos em grid
        ├── Contact.jsx         # Formulário de contato
        ├── Divider.jsx         # Separador entre seções
        └── Footer.jsx          # Rodapé
```

---

## ✏️ Como personalizar

Tudo que você precisa editar está em **`src/data.js`**:

- `STATS` → Números de destaque no Hero
- `SOCIAL_LINKS` → Links de redes sociais
- `SKILLS` → Habilidades e nível de proficiência
- `PROJECTS` → Projetos com cor, emoji, tags e descrição

---

## 🛠️ Stack

| Ferramenta | Versão |
|---|---|
| React | 19 |
| Vite | 6 |
| Tailwind CSS | 4 |
| @tailwindcss/vite | 4 |
