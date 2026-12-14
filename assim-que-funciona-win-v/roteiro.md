# Assim Que Funciona — Área de transferência (Win+V)

Canal: Doug Tudo Dicas (Tecnologia) · Short vertical 9:16 · Editor: Remotion, no estilo das animações do Fotos e do Waze. · Publicação: terça, 15/12, no slot do ATALHO.

**Regra do formato:** explicar o mecanismo por dentro, não só listar o atalho. Se virar "aperta Win+V", perde a graça do Assim Que Funciona.

> Versão com os ajustes aprovados pelo Doug: o histórico vem desligado de fábrica (a gaveta guarda só 1 item), o Win+V pede "Ativar" na primeira vez e guarda até 25 itens, que somem ao reiniciar o PC (menos os fixados).

## Cena 1 — Gancho (0–3s)
- **Animação:** tela de um documento. O cursor seleciona um texto e copia (Ctrl+C). Copia outro texto. O primeiro some da tela, com um "?" no lugar.
- **Texto na tela:** "Pra onde vai o que você copia?"
- **Narração:** "Você copiou um texto, copiou outro e perdeu o primeiro? Dá pra fazer o Windows guardar tudo."

## Cena 2 — O mecanismo (3–11s)
- **Animação:** zoom pra dentro do PC. Aparece uma gaveta, a "área de transferência", com **um compartimento só**. O Ctrl+C joga um texto pra dentro e ele ocupa o espaço inteiro.
- **Texto na tela:** "Área de transferência"
- **Narração:** "Tudo que você copia vai pra uma gavetinha do Windows, a área de transferência. Só que, do jeito que o Windows vem, ela só tem espaço pra uma coisa."

## Cena 3 — O problema (11–19s)
- **Animação:** novo Ctrl+C. O item novo entra e empurra o antigo pra fora da gaveta, direto pra uma lixeira. Depois a mão aperta Ctrl+V e sai o único item que sobrou.
- **Texto na tela:** "Ctrl+V só pega o último"
- **Narração:** "Copiou outra coisa, a primeira é jogada fora. Por isso o Ctrl+V só pega o último."

## Cena 4 — A revelação (19–30s)
- **Animação:** as teclas Win+V aparecem e são apertadas. Abre o painel do histórico com o botão **"Ativar"**. O cursor clica. A gaveta de um compartimento vira uma pilha. Três Ctrl+C rápidos: texto, link, endereço, e cada um entra na pilha sem apagar o anterior.
- **Texto na tela:** "Win+V → Ativar"
- **Narração:** "Aperta Windows mais V e clica em Ativar. Agora a gaveta vira uma pilha e guarda tudo: o texto, o link, o endereço."

## Cena 5 — Demonstração (30–43s)
- **Animação:** o cursor clica num item antigo da lista. Ele cola no documento na hora. Depois clica em outro, cola também. Mostrar que não precisou copiar de novo. No fim, o cursor clica no alfinete de um item e ele fica fixado no topo; aparece "25" no contador da pilha.
- **Texto na tela:** "É só clicar que cola"
- **Narração:** "É só clicar no que você quer e ele cola. Sem copiar de novo, sem procurar. Guarda até 25 itens até você reiniciar o PC. E o que você fixar não some nunca."

## Cena 6 — Fechamento e CTA (43–52s)
- **Animação:** a gaveta fecha e vira a capa do guia PC Rápido, com o endereço do site.
- **Texto na tela:** "PC Rápido — 50 atalhos" + "dougtudodicas.com.br"
- **Narração:** "Esse é só 1 dos 50 atalhos do meu guia PC Rápido. Comenta ATALHO que eu te mando o link."

## Notas pra montar no Remotion
- Estilo: seguir o padrão das animações do Fotos e do Waze (mesma identidade visual, ritmo e transições).
- Uma cena = um componente. Cenas 1 a 4 em UI animada (mock, no traço do Assim Que Funciona); cena 5 pode usar a mesma UI animada ou captura real da tela — o importante é mostrar o clique no item antigo e ele colando.
- Texto na tela: só as frases curtas de cada cena, fonte grande. Nada de parágrafo.
- Narração: gravar por cima depois da animação pronta, seguindo os tempos de cada cena.
- Tempos: a cena 5 ganhou 2s (de 11s para 13s) por causa da frase dos 25 itens e do fixar; total agora ~52s.
- Música: a mesma identidade das outras animações do Assim Que Funciona, baixa, sem brigar com a voz.
- Fluxo: renderizar primeiro só o gancho (cena 1) pro Doug validar antes do resto.
