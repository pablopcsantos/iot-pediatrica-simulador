# IOT Pediátrica

Simulador educacional em português de decisões na sequência rápida de intubação pediátrica. Protótipo em primeira pessoa para discussão com instrutor. **Não usar na assistência a pacientes.** O conteúdo ainda não foi validado por especialistas.

[Roadmap](ROADMAP.md) · [Sugestões de evolução](SUGESTOES.md) · [Fontes e comparação das doses](FONTES-DOSES.md)

## Executar no PC

1. No GitHub, escolha **Code → Download ZIP** e extraia a pasta inteira.
2. Abra **index.html** no Edge, Chrome ou Firefox atualizado. Mantenha a pasta assets ao lado dos arquivos. Não precisa instalar Unity, Node, servidor ou extensões.
3. Em **Configurações**, escolha **Fácil** ou **Difícil** e o tempo por decisão. Salvar reinicia o caso. A configuração fica no navegador quando permitido.
4. Selecione um dos oito **Casos clínicos** ou sorteie outro. O relógio começa ao abrir o caso. O limite inicial é de 90 segundos. Ajuste entre 15 e 300 segundos ou desative. Com o limite ativo, a laringoscopia inteira usa o menor valor entre o limite escolhido e 30 segundos. Esses prazos são regras do jogo, sem valor clínico.
5. A contagem se renova ao avançar. Repetir ordens, errar ou abrir painéis não repõe tempo. Pausa, diálogos e aba oculta suspendem relógio, som e monitor. Se o tempo acabar, a equipe assume e a revisão mostra a pontuação parcial, sem salvar vitória.

### Modos de jogo

No **Fácil**, use os botões inferiores ou as teclas de 1 a 7. **Dica** orienta a próxima decisão. **Registro** mostra a evolução. Esc fecha painéis. O guia inclui anatomia e cálculos. No fim, volte a **Avaliação** para reavaliar.

No **Difícil**, digite uma conduta de cada vez e pressione Enter. Não há alternativas de conduta, guia, dicas ou atalhos numéricos. Depois de uma solicitação específica, o simulador abre o instrumento, a bandeja ou o formulário correspondente. Os comandos são reconhecidos localmente por palavras e expressões em português, com ou sem acentos. Frases ambíguas podem ser rejeitadas ou mal interpretadas. Confira a resposta na tela. O texto livre não é salvo.

<details>
<summary>Vocabulário do modo difícil para instrutores</summary>

- Avaliação e suporte incluem “ABCDE”, “ventilar com bolsa e máscara”, “oferecer O₂”, “indicar IOT”, “manter suporte sem IOT” e “chamar ajuda”.
- “Materiais” abre a bandeja. “Preparar cetamina” e “preparar rocurônio” abrem os cálculos individuais. A conferência não administra o conteúdo. Use “pré-oxigenar”, “induzir” e “bloquear” nas etapas apropriadas.
- “Laringoscopia” abre a vista. Se a visão permitir, toque na valécula, digite “elevar lâmina”, depois “passar o tubo” e selecione a abertura. “Interromper” encerra a tentativa. “Reoxigenar” inicia o resgate.
- Outros termos incluem “capnografia e ausculta”, “corrigir profundidade”, “sedoanalgesia”, “ventilador”, “DOPES” e “reavaliar”.
- Fora da SRI, o jogo reconhece “salbutamol e corticoide”, “prednisolona” e “observar”.
</details>

### Preparo e conferência

Identifique lâmina, tubo e calibre na bandeja. Estes roteiros usam a lâmina curva Macintosh e o tubo com balonete. No preparo, leia os frascos de cetamina e rocurônio e informe a massa total em mg e o volume em mL segundo a ordem simulada. Use vírgula ou ponto decimal, sem escrever unidades. A checagem só avança com ambos os preparos corretos. O caso de crupe inclui prednisolona e o de asma também exige a dose total inalada em µg em uma etapa de salbutamol. As contas são revisadas ao final.

### Guia, quiz e treino de doses

Abra **Guia de IOT** e escolha uma das quatro seções. O fluxograma apresenta os ramos de suporte, resgate e confirmação. Cada etapa abre uma aula. No quiz, há cinco questões em cada combinação de teoria ou caso clínico com múltipla escolha ou resposta discursiva. As objetivas são corrigidas automaticamente. Nas discursivas, compare a resposta com o modelo e marque os critérios cumpridos. Você pode refazer as questões com crédito parcial ou incorretas.

O **Treino de doses** permite praticar a conferência de cetamina e rocurônio ou taxas horárias de fentanil e midazolam. O treino de infusões é independente da simulação. Em modo difícil, **Estudar** e **Histórico** pedem para encerrar a tentativa em andamento antes de abrir a revisão.

### Pontuação e histórico

A partida começa com zero pontos. Em **Configurações**, escolha o ganho por etapa correta e o desconto por erro (1 a 50 pontos cada, padrão de 10) e o limite de 1 a 20 erros (padrão de 5). O limite considera erros acumulados. O saldo pode ser negativo. Repetições sem avanço e comandos desconhecidos não rendem pontos. O Game Over, o esgotamento do prazo e o resgate pela equipe são resultados distintos.

O índice de 0 a 100 para o melhor resultado de cada caso é o saldo dividido pelos pontos ganhos, expresso em percentual com mínimo zero. O histórico mostra também a proporção de acertos entre as decisões classificadas como certas ou erradas. Compare pontos absolutos apenas em casos e configurações equivalentes.

**Registro** mostra a partida atual. **Histórico** reúne as partidas anteriores, inclusive as interrompidas, com filtro por caso, detalhes e ajustes usados. Cada decisão salva a tentativa localmente. As respostas dos quizzes concluídos ficam em **Histórico de quizzes**. Não digite dados reais de pacientes. A versão anterior guardava apenas o melhor índice por caso. Não é possível reconstruir suas decisões anteriores.

O melhor resultado por caso fica no armazenamento do navegador quando permitido. Ao abrir arquivos locais, a persistência pode variar com o navegador e o caminho do arquivo. Não há envio dos registros para servidor. Limpar os dados do navegador pode apagar os resultados. Som, curvas, ilustrações e cenário funcionam offline. Os links de referência precisam de internet.

## Escopo e limites

Oito pacientes fictícios com pulso, de 2 a 8 anos. Cinco roteiros de IOT e três de suporte sem intubação. Os cenários incluem convulsão, asma, pneumonia, crupe, fraqueza neuromuscular, submersão e possível intoxicação. Há eventos de visão inadequada, intubação seletiva e desconexão. As ações fora da sequência podem ser bloqueadas. A pontuação mede adesão ao roteiro, sem valor de certificação.

O cenário é uma imagem fixa original gerada para o projeto, com camadas gráficas que representam intervenções. Um mesmo manequim representa todos os casos. A vista da laringe é esquemática e interativa, sem física de contato ou treino de força e profundidade. Não há navegação 3D. A plataforma é uma aplicação web estática, preparada para hospedagem HTTPS futura. Nenhuma publicação automática é necessária.

O modelo é discreto, com valores ilustrativos e limites didáticos. Não prevê respostas fisiológicas reais. O ventilador simplifica VCV e usa peso ideal igual ao peso informado. Não calcula pressões, complacência ou gasometria. A titulação de FiO₂ e as metas são específicas do jogo. O monitor simula pequenas oscilações de FC, SpO₂, FR espontânea e EtCO₂ e renova a PA a cada 30 segundos. As oscilações não mudam a pontuação. A frequência controlada não oscila e os sinais ausentes continuam ausentes.

As ordens e concentrações fixas são exemplos para os pesos dos roteiros, sem ajuste individual. As partidas não simulam diluição, cálculo de infusões de manutenção, paradas cardíacas ou vias aéreas neonatais. As decisões pressupõem equipe experiente e protocolo local. Os tempos de ação farmacológica são comprimidos.

## Desenvolvimento

- **cases.js** contém os roteiros e achados na admissão.
- **study.js** e **questions.js** contêm o fluxo interativo, exercícios e quiz.
- **scoring.js** e **review.js** classificam as condutas e organizam as partidas no navegador.
- **training.js** contém os cálculos, os relógios e as variações do monitor.
- **commands.js** interpreta ordens e separa achados clínicos das dicas.
- **airway.js** e **tray.js** desenham os marcos anatômicos, os instrumentos e os frascos.
- **engine.js** resolve decisões, pré-condições, intercorrências e respostas do monitor.
- **app.js** controla a sala, a interface dos equipamentos, as curvas, o som e a revisão.
- **guide.js** reúne aulas e links às referências. **art.js** contém símbolos e sobreposições na sala.
- **assets** contém a sala e a fonte Inter em subconjuntos latinos, com licença SIL OFL em OFL.txt.

Use Node 20 ou superior para executar os testes com `node --test`. Não há dependências de execução. Para testar o modo servidor, use `python -m http.server 8000 --bind 127.0.0.1` na pasta e acesse http://127.0.0.1:8000.

## Referências para revisão docente

- [Resuscitation Council UK, 2025 — suporte de vida pediátrico](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/paediatric-basic-life-support-guidelines)
- [Royal Children’s Hospital — manejo emergencial da via aérea](https://www.rch.org.au/clinicalguide/guideline_index/Emergency_airway_management/)
- [AHA/AAP — suporte avançado de vida pediátrico](https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/pediatric-advanced-life-support)
- [ANZCOR — calibre do tubo, diretriz 12.2](https://www.nzrc.org.nz/assets/Uploads/Paediatric-Advanced-Life-Support-All-Guidelines-.pdf)
- [StatPearls — técnica com lâmina curva](https://www.ncbi.nlm.nih.gov/sites/books/NBK560730/)

- [Royal Children’s Hospital — técnica e lâminas](https://www.rch.org.au/trauma-service/manual/airway-management/)
- [Royal Children’s Hospital — cetamina](https://pig.rch.org.au/pages/ketamine) e [rocurônio](https://pig.rch.org.au/pages/rocuronium-bromide)
- [Children’s Health Queensland — asma](https://www.childrens.health.qld.gov.au/for-health-professionals/queensland-paediatric-emergency-care-qpec/queensland-paediatric-clinical-guidelines/asthma)
- [Royal Children’s Hospital — crupe](https://www.rch.org.au/clinicalguide/guideline_index/croup_laryngotracheobronchitis/)
- [Healthdirect — prednisolona oral](https://www.healthdirect.gov.au/medicines/brand/snomed/4177011000036108/redipred)

Antes de uso curricular, revisar cada roteiro, critérios de correção e metas com especialista em emergência pediátrica e equipe local de simulação.
