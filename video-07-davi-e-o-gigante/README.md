# Vídeo 7: Davi e o gigante

- `imagens/thumb-video-07.png`: thumb do vídeo longo (1280x720)
- `imagens/short-1-capa.png`, `short-2-capa.png`, `short-3-capa.png`: capas dos Shorts (1080x1920)
- `shorts/shorts.md`: roteiro de corte de cada Short (tempos, tela, falas, sons, título)
- `shorts/short-1.srt`, `short-2.srt`, `short-3.srt`: legendas dos Shorts
- `arte/`: desenhos em SVG (Davi, Golias, ovelhinha, cenário) e o script que gera as imagens

Para gerar as imagens de novo (precisa de Node + Playwright e internet para a fonte Luckiest Guy):

    node arte/render.js
