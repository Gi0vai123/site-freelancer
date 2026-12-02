# Giovani Ribeiro — Site freelancer

Site de uma página que apresenta meus serviços como freelancer: **sites, design gráfico, edição de vídeo, modelagem 3D e testes de segurança**. Ele mostra a tabela de preços, o portfólio e um botão para orçamento direto pelo WhatsApp.

Feito com **HTML, CSS e JavaScript puros**, sem framework e sem etapa de build.

**Site no ar:** [gi0vai123.github.io/site-freelancer](https://gi0vai123.github.io/site-freelancer/)

## O que tem no site

- **Serviços e preços:** tabela de preço por item em cada área, com botão de orçamento que já abre o WhatsApp com a mensagem pronta.
- **Trabalhos:** portfólio com filtro por categoria (código, design, vídeo, 3D e jogos), com links para o Behance, o itch.io e o GitHub.
- **Como funciona:** as etapas do briefing até a entrega.
- **Perfis:** Behance, itch.io, GitHub e LinkedIn.
- **Dúvidas frequentes** e contato.

## Detalhes técnicos

- Layout responsivo, que funciona no celular e no computador.
- Tema preto e branco, com as cores definidas em variáveis CSS (`:root` em `style.css`).
- Menu mobile, filtro do portfólio e links do WhatsApp em JavaScript puro (`script.js`).
- Se uma capa externa não carregar, o card mostra um fundo neutro.

## Estrutura

```
index.html   conteúdo da página
style.css    visual
script.js    interações
img/         imagens do site
```

## Como rodar

Abra o `index.html` no navegador ou sirva a pasta com qualquer servidor estático:

```bash
python -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Contato

- Behance: [behance.net/giovaniribeiro5](https://behance.net/giovaniribeiro5)
- GitHub: [github.com/Gi0vai123](https://github.com/Gi0vai123)
- itch.io: [gi0vai123.itch.io](https://gi0vai123.itch.io)
- LinkedIn: [giovani-ribeiro](https://linkedin.com/in/giovani-ribeiro-989267283)
