# IOT Pediátrica

Simulador educacional em português de decisões na sequência rápida de intubação pediátrica. Protótipo em primeira pessoa para discussão com instrutor. **Não usar na assistência a pacientes.** O conteúdo ainda não foi validado por especialistas.

## Executar no PC

1. No GitHub, escolha **Code → Download ZIP** e extraia a pasta inteira.
2. Abra **index.html** no Edge, Chrome ou Firefox atualizado. Mantenha a pasta assets ao lado dos arquivos. Não precisa instalar Unity, Node, servidor ou extensões.
3. Use **Casos clínicos** para escolher um caso ou sortear outro. Os botões na base da tela e as teclas 1 a 7 abrem os controles. **Dica** orienta a próxima decisão. **Registro** mostra a evolução. Esc fecha painéis.
4. O relógio marca o tempo do exercício. A evolução é por decisões, sem penalidade por leitura. O guia e os diálogos pausam o relógio. Ao terminar, volte a **Avaliação** e reavalie para concluir.

O melhor resultado por caso fica no armazenamento do navegador quando permitido. Ao abrir arquivos locais, a persistência pode variar com o navegador e o caminho do arquivo. Não são coletados dados pessoais. Som, curvas, ilustrações e cenário funcionam offline. Os links de referência precisam de internet.

## Escopo e limites

Oito pacientes fictícios com pulso, de 2 a 8 anos. Cinco roteiros de IOT e três de suporte sem intubação. Os cenários incluem convulsão, asma, pneumonia, crupe, fraqueza neuromuscular, submersão e possível intoxicação. Há eventos de visão inadequada, intubação seletiva e desconexão. As ações fora da sequência podem ser bloqueadas. A pontuação mede adesão ao roteiro, sem valor de certificação.

O cenário é uma imagem fixa original gerada para o projeto, com camadas gráficas que representam intervenções. Um mesmo manequim representa todos os casos. A vista da laringe é esquemática e interativa, sem física de contato ou treino de força e profundidade. Não há navegação 3D. A plataforma é uma aplicação web estática, preparada para hospedagem HTTPS futura. Nenhuma publicação automática é necessária.

O modelo é discreto, com valores ilustrativos e limites didáticos. Não prevê respostas fisiológicas reais. O ventilador simplifica VCV e usa peso ideal igual ao peso informado. Não calcula pressões, complacência ou gasometria. A titulação de FiO₂ e as metas são específicas do jogo. Não há doses, preparo de diluições, paradas cardíacas ou vias aéreas neonatais. As decisões pressupõem equipe experiente e protocolo local. Os tempos de ação farmacológica são comprimidos.

## Desenvolvimento

- **cases.js** contém os roteiros e achados na admissão.
- **engine.js** resolve decisões, pré-condições, intercorrências e respostas do monitor.
- **app.js** controla a sala, a interface dos equipamentos, as curvas, o som e a revisão.
- **guide.js** reúne aulas e links às referências. **art.js** contém símbolos, dispositivos e a vista da laringe.
- **assets** contém a sala e a fonte Inter em subconjuntos latinos, com licença SIL OFL em OFL.txt.

Use Node 20 ou superior para executar os testes com `node --test`. Não há dependências de execução. Para testar o modo servidor, use `python -m http.server 8000 --bind 127.0.0.1` na pasta e acesse http://127.0.0.1:8000.

## Referências para revisão docente

- [Resuscitation Council UK, 2025 — suporte de vida pediátrico](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/paediatric-basic-life-support-guidelines)
- [Royal Children’s Hospital — manejo emergencial da via aérea](https://www.rch.org.au/clinicalguide/guideline_index/Emergency_airway_management/)
- [AHA/AAP — suporte avançado de vida pediátrico](https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/pediatric-advanced-life-support)
- [ANZCOR — calibre do tubo, diretriz 12.2](https://www.nzrc.org.nz/assets/Uploads/Paediatric-Advanced-Life-Support-All-Guidelines-.pdf)
- [StatPearls — técnica com lâmina curva](https://www.ncbi.nlm.nih.gov/sites/books/NBK560730/)

Antes de uso curricular, revisar cada roteiro, critérios de correção e metas com especialista em emergência pediátrica e equipe local de simulação.
