# ✨ Lucker Premium

Motor que gera **sites completos para pequenos comércios** a partir de um único arquivo de configuração.
Feito por [Adelmo Trevisan](https://github.com/luckertsx) para a [Lucker.dev](https://sites-itapema.pages.dev).

🔗 **Veja funcionando:** [lanchonete](https://sites-itapema.pages.dev/lanchonete/) · [pizzaria](https://sites-itapema.pages.dev/pizzaria/) · [barbearia](https://sites-itapema.pages.dev/barbearia/) · [pet shop](https://sites-itapema.pages.dev/petshop/) · [floricultura](https://sites-itapema.pages.dev/floricultura/) · [manicure](https://sites-itapema.pages.dev/unhas/)

![Ramos](print-ramos-1.jpg)

## Como funciona

Cada site tem só **2 arquivos próprios**: `index.html` e `config.js` com os dados do negócio. Todo o resto vem do motor:

```js
window.NEGOCIO = {
  nome: "Brasa Burger",
  tema: "lanche",          // lanche | pizza | marmita | doce | flor | lava | barba | pet | mec | beleza | unha | lavand
  tel: "5549999999999",    // WhatsApp que recebe os pedidos
  cidade: "Itapema",
  hor: [["Segunda", "18h às 23h30"], ["Sábado", "18h às 0h"], ["Domingo", "Fechado"]]
};
```

| Arquivo | O que faz |
| --- | --- |
| `temas.js` | Catálogo dos 12 ramos: cores, fonte, textos, produtos/serviços e o módulo interativo de cada um |
| `app.js` | Motor que monta a página inteira: abertura, destaque com troca automática, cardápio com filtros, módulo interativo, horário com "aberto agora", mapa e sacola |
| `estilo.css` | Design responsivo com variáveis de cor por ramo, animações e modo escuro |

## Módulos interativos

| Ramo | Módulo |
| --- | --- |
| 🍔 Lanchonete | **Monte seu lanche**: as camadas empilham no hambúrguer |
| 🍕 Pizzaria | **Meio a meio**: toque em cada metade e escolha o sabor |
| 🍱 Marmitaria | **Monte sua marmita** com divisórias |
| 🎂 Confeitaria | **Monte sua caixa**: fecha com laço e solta confete |
| 💐 Floricultura | **Monte seu buquê** com papel e cartão |
| 🚗💈🐾🔧💄🧺 Serviços | **Agenda** com serviços, opções (porte, profissional), dia e horário a partir do horário real do comércio |
| 💅 Manicure | Agenda + **escolha da cor do esmalte** com prévia |

Todo pedido ou agendamento sai **pronto no WhatsApp** do comércio, sem comissão.

![Interativos](print-interativos-1.jpg)
![Agendas](print-interativos-2.jpg)

## Destaques técnicos

- JavaScript puro, sem framework e sem build. Abre direto no navegador.
- Horário de funcionamento interpretado em texto (`"8h às 12h e 13h30 às 18h"`, madrugada, "24 horas") para mostrar **aberto/fechado** e gerar os horários da agenda.
- Sacola com `localStorage`, animação de item "voando" até o carrinho e confete em `<canvas>`.
- Mapa carregado só quando aparece na tela (`IntersectionObserver`).
- Gerador em Python cria os sites de novos clientes a partir de dados públicos do Google Maps.

## Rodar local

```bash
git clone https://github.com/luckertsx/lucker-premium
# crie uma pasta com index.html + config.js (veja o exemplo acima) e coloque as fotos em fotos/<ramo>/
```

> As fotos dos sites publicados são do [Pexels](https://www.pexels.com) (uso livre) e não estão neste repositório.
