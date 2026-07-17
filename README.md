# Meu Portfólio

Site pessoal feito em HTML, CSS e JavaScript puro.

## Como usar

1. Edite `index.html` e troque os textos de placeholder (nome, projetos, links).
2. Em `js/script.js`, troque a variável `nomeParaDigitar` pelo seu nome/usuário.
3. Adicione suas imagens/ícones na pasta `assets/`.
4. Abra `index.html` no navegador pra ver localmente.

## Como publicar no GitHub Pages

1. Crie um repositório no GitHub (pode ser `seu-usuario.github.io` pra ficar na raiz, ou qualquer nome).
2. Suba os arquivos:
   ```
   git init
   git add .
   git commit -m "primeiro commit do portfólio"
   git branch -M main
   git remote add origin https://github.com/seu-usuario/nome-do-repo.git
   git push -u origin main
   ```
3. No repositório: **Settings → Pages → Branch: main → Save**.
4. Em alguns minutos o site fica no ar em `https://seu-usuario.github.io/nome-do-repo`
   (ou `https://seu-usuario.github.io` se você usou esse nome de repositório).

## Estrutura

```
portfolio/
├── index.html
├── css/style.css
├── js/script.js
├── assets/
└── README.md
```