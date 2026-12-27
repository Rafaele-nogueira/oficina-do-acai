# Oficina do Açaí — site

Site da **Oficina do Açaí** (Itapuã, Salvador/BA): açaí bem cremoso, com os complementos em potinhos separados pra chegar tudo crocante.

Site estático (HTML, CSS e JavaScript puro), sem build e sem dependências para instalar.

## Rodar no computador

```bash
python3 -m http.server 8000
```

Abra http://localhost:8000.
Para ver no celular (mesmo Wi-Fi): `http://IP-DO-COMPUTADOR:8000`.

## Estrutura

```
index.html        página
css/style.css     visual (cores da marca no topo, em :root)
js/main.js        cardápio, preços, montador de pedido e animações
img/logo.jpg      logomarca
img/fotos/        fotos de açaí (fundo recortado, .webp)
img/frutas/       frutas flutuantes (.webp)
```

## Editar o cardápio

Tudo fica no topo de `js/main.js`:

- `CONFIG`: número do WhatsApp e link do iFood
- `TAMANHOS`: tamanhos, preços e quantos complementos grátis
- `CALDAS`, `ACOMPANHAMENTOS`, `EXTRAS`: opções do "Monte o seu"
- `COMBOS`: combos prontos (nome, descrição, preços por tamanho, foto)

Os pedidos vão prontos para o WhatsApp (71) 99925-5741.

## Bibliotecas (via CDN)

- [GSAP](https://gsap.com/) + ScrollTrigger: animações com o scroll
- [Lenis](https://github.com/darkroomengineering/lenis): rolagem suave

## Créditos das fotos

Os créditos estão no rodapé do site:

- chahayes, Courtbean e Ella Olsson: CC BY 2.0, recortadas
- rawpixel: CC0
