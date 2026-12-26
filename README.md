# IOT Pediátrica

Simulador educacional em português de decisões na sequência rápida de intubação pediátrica. Protótipo em primeira pessoa para discussão com instrutor. **Não usar na assistência a pacientes.** O conteúdo ainda não foi validado por especialistas.

[Roadmap](ROADMAP.md) · [Sugestões de evolução](SUGESTOES.md) · [Fontes e critérios das doses](FONTES-DOSES.md)

## Executar no PC

1. No GitHub, escolha **Code → Download ZIP** e extraia a pasta inteira.
2. Abra **index.html** no Edge, Chrome ou Firefox atualizado. Mantenha a pasta assets ao lado dos arquivos. Não precisa instalar Unity, Node, servidor ou extensões.
3. Em **Configurações**, escolha **Fácil** ou **Difícil** e o tempo por decisão. Salvar reinicia o caso. A configuração fica no navegador quando permitido.
4. Ao abrir, o simulador sorteia um dos oito casos. Em **Casos clínicos**, você também pode escolher um caso ou sortear outro. O relógio começa ao abrir o caso. O limite inicial é de 90 segundos. Ajuste entre 15 e 300 segundos ou desative. Com o limite ativo, a laringoscopia inteira usa o menor valor entre o limite escolhido e 30 segundos. Esses prazos são regras do jogo, sem valor clínico.
5. A contagem se renova ao avançar. Repetir ordens, errar ou abrir painéis não repõe tempo. Pausa, diálogos e aba oculta suspendem relógio, som e monitor. Se o tempo acabar, a equipe assume e a revisão mostra a pontuação parcial, sem salvar vitória.

O som do monitor começa habilitado. Em navegadores que bloqueiam reprodução automática, clique na sala ou use o teclado para liberar o áudio. O ícone do alto-falante alterna o som. A enfermeira Lia apresenta o caso e responde às condutas em balões de texto. A voz da personagem fica para uma etapa futura.

Use **Desisto** e confirme para encerrar o atendimento, mesmo antes de dar a primeira ordem. O histórico registra **Desistência** e preserva o saldo parcial, sem conceder vitória. Trocar ou reiniciar um caso em andamento continua sendo uma interrupção.

### Modos de jogo

No **Fácil**, use os botões inferiores ou as teclas de 1 a 7. **Dica** orienta a próxima decisão. **Registro** mostra a evolução. Esc fecha painéis. O guia inclui anatomia e cálculos. No fim, volte a **Avaliação** para reavaliar.

Após o ABCDE, indique IOT ou mantenha suporte. No fácil, selecione um ou mais motivos que sustentem a escolha. Marcar uma justificativa incompatível impede o avanço e conta como um erro. O diálogo pausa o relógio. Cancelar não repõe o tempo.

No **Difícil**, digite uma conduta de cada vez e pressione Enter. Não há alternativas de conduta, guia, dicas ou atalhos numéricos. Depois de uma solicitação específica, o simulador abre o instrumento, a bandeja ou o formulário correspondente. Os comandos são reconhecidos localmente por palavras e expressões em português, com ou sem acentos. Frases ambíguas podem ser rejeitadas ou mal interpretadas. Confira a resposta na tela. As ordens digitadas são interpretadas localmente. Ao escrever “indicar IOT” ou “não intubar” após o ABCDE, você deve justificar a decisão no campo que se abre. A justificativa é salva no histórico local e pode ser comparada aos achados de referência na revisão. Só a conduta recebe nota automática. Não insira dados de pacientes reais.

<details>
<summary>Vocabulário do modo difícil para instrutores</summary>

- Avaliação e suporte incluem “ABCDE”, “ventilar com bolsa e máscara”, “oferecer O₂”, “indicar IOT”, “manter suporte sem IOT” e “chamar ajuda”.
- “Materiais” abre o pedido escrito. Preencha a lâmina, o tipo de tubo, o diâmetro interno em mm e a relação de equipamentos. Um exemplo de lista para os instrutores é “BVM, O2 com reservatório, aspirador e sondas, videolaringoscópio, tubos de reserva e guia, capnografia, monitor e estetoscópio, máscara laríngea, Guedel, seringa, manômetro, fixador, acesso venoso, medicações, ventilador”. O pedido e as especificações reconhecidas ficam no histórico local. O reconhecimento procura termos e sinônimos, pode rejeitar expressões válidas e não identifica todo item estranho ao kit.
- Use o nome do fármaco, por exemplo, “preparar cetamina”, “preparar propofol” ou “preparar rocurônio”. Consulte os objetivos da equipe no prontuário. A conferência não administra o conteúdo. Use “pré-oxigenar”, “induzir” e “bloquear” nas etapas apropriadas.
- “Laringoscopia” abre a vista. Se a visão permitir, toque na valécula com Macintosh ou na epiglote com Miller, digite “elevar lâmina”, depois “passar o tubo” e selecione a abertura. “Interromper” encerra a tentativa. “Reoxigenar” inicia o resgate.
- Outros termos incluem “capnografia e ausculta”, “corrigir profundidade”, “ventilador”, “DOPES” e “reavaliar”.
- Depois de confirmar o tubo, use “programar bomba com fentanil” ou “programar bomba com midazolam” conforme a meta. “Conferir bomba” mostra o canal. “Iniciar bomba” confirma o início da infusão.
- Fora da SRI, o jogo reconhece “salbutamol e corticoide”, “prednisolona” e “observar”.
</details>

### Preparo e conferência

Nos cinco casos de IOT, o estudante é responsável pelas seguintes decisões.

1. Confira os oito conjuntos de materiais. No fácil, cinco itens de outros procedimentos aparecem em ordem aleatória junto aos conjuntos necessários. Marcar todos bloqueia o avanço. No difícil, digite o pedido sem alternativas. Identifique lâmina, tipo e calibre do tubo. Todos os roteiros usam balonete. No caso de 2 anos, é possível escolher a Miller reta ou a Macintosh curva. Nos demais, treina-se a curva.
2. Em **Medicações**, selecione o agente de indução e o bloqueador segundo as metas do caso. Leia o conteúdo total de cada rótulo, escolha a unidade e calcule a concentração, a dose por kg, a massa total e o volume. Conferir um preparo não o administra.
3. Após confirmar a posição do tubo, abra **Medicações → Bomba pós-IOT**. Selecione o fármaco e confira a seringa pronta, o modo do canal, a concentração final, a dose por kg por hora, a massa por hora e a vazão em mL/h. A bomba programada permanece em espera até a confirmação. A equipe assegura o componente complementar da sedoanalgesia.

Digite apenas números, com vírgula ou ponto decimal. Arredonde os resultados finais a duas casas, sem arredondar os cálculos intermediários. O histórico registra os valores conferidos e os erros. Os casos sem IOT mantêm os exercícios de ordem fixa de prednisolona e salbutamol quando indicados pelo roteiro.

### Guia, quiz e treino de doses

Abra **Guia de IOT** e escolha uma das quatro seções. O guia é independente do paciente sorteado. Seus 12 capítulos partem da anatomia e da indicação, passam pelo planejamento, kit, tubo, lâmina e fármacos e chegam à laringoscopia, confirmação, cuidados pós-IOT, prática supervisionada e fontes. O cálculo de doses fica em **Induzir e bloquear** e o de vazões em **Cuidados pós-IOT**. Há exemplos de leitura de rótulos, conversão de unidades, limites, prova real e erros decimais. O fluxograma apresenta os ramos de suporte, resgate e confirmação. Cada etapa abre uma aula. O quiz tem 60 questões, com 15 em cada combinação de teoria ou caso clínico com múltipla escolha ou resposta discursiva. As objetivas são corrigidas automaticamente. Nas discursivas, compare a resposta com o modelo e marque os critérios cumpridos. Você pode refazer as questões com crédito parcial ou incorretas.

O **Treino de doses** permite praticar a conferência de cetamina, propofol e rocurônio ou taxas horárias de fentanil e midazolam. O treino livre pede concentração, massa e volume ou vazão, mostra a primeira etapa incorreta, usa ordens prontas e pode ser feito separadamente das partidas. Em modo difícil, **Estudar** e **Histórico** pedem para encerrar a tentativa em andamento antes de abrir a revisão.

### Pontuação e histórico

A partida começa com zero pontos. Em **Configurações**, escolha o ganho por etapa correta e o desconto por erro (1 a 50 pontos cada, padrão de 10) e o limite de 1 a 20 erros (padrão de 5). O limite considera erros acumulados. O saldo pode ser negativo. Repetições sem avanço e comandos desconhecidos não rendem pontos. O Game Over, o esgotamento do prazo e o resgate pela equipe são resultados distintos.

O índice de 0 a 100 para o melhor resultado de cada caso é o saldo dividido pelos pontos ganhos, expresso em percentual com mínimo zero. O histórico mostra também a proporção de acertos entre as decisões classificadas como certas ou erradas. Compare pontos absolutos apenas em casos e configurações equivalentes.

**Registro** mostra a partida atual. **Histórico** reúne as partidas anteriores, inclusive as interrompidas, com filtro por caso, detalhes e ajustes usados. Cada decisão salva a tentativa localmente. As respostas dos quizzes concluídos ficam em **Histórico de quizzes**. Não digite dados reais de pacientes. A versão anterior guardava apenas o melhor índice por caso. Não é possível reconstruir suas decisões anteriores.

O melhor resultado por caso fica no armazenamento do navegador quando permitido. Ao abrir arquivos locais, a persistência pode variar com o navegador e o caminho do arquivo. Não há envio dos registros para servidor. Limpar os dados do navegador pode apagar os resultados. Som, curvas, ilustrações e cenário funcionam offline. Os links de referência precisam de internet.

## Escopo e limites

Oito pacientes fictícios com pulso, de 2 a 8 anos. Cinco roteiros de IOT e três de suporte sem intubação. Os cenários incluem convulsão, asma, pneumonia, crupe, fraqueza neuromuscular, submersão e possível intoxicação. Há eventos de visão inadequada, intubação seletiva e desconexão. As ações fora da sequência podem ser bloqueadas. A pontuação mede adesão ao roteiro, sem valor de certificação.

O cenário é uma imagem fixa original gerada para o projeto, com camadas gráficas que representam intervenções. Um mesmo manequim representa todos os casos. A vista da laringe é esquemática e interativa, sem física de contato ou treino de força e profundidade. Não há navegação 3D. A plataforma é uma aplicação web estática, preparada para hospedagem HTTPS futura. Nenhuma publicação automática é necessária.

O modelo é discreto, com valores ilustrativos e limites didáticos. Não prevê respostas fisiológicas reais. O ventilador simplifica VCV e usa peso ideal igual ao peso informado. Não calcula pressões, complacência ou gasometria. A titulação de FiO₂ e as metas são específicas do jogo. O monitor simula pequenas oscilações de FC, SpO₂, FR espontânea e EtCO₂ e renova a PA a cada 30 segundos. As oscilações não mudam a pontuação. A frequência controlada não oscila e os sinais ausentes continuam ausentes.

O guia adota as recomendações da SBA para via aérea difícil pediátrica como referência principal. Os critérios de escolha por caso são didáticos. As taxas iniciais de infusão vêm do Nationwide Children’s Hospital. A bomba simula um canal, com concentração final fictícia. Não há diluição, titulação dinâmica, parada cardíaca ou via aérea neonatal. As decisões pressupõem equipe experiente e protocolo local. Os tempos de ação farmacológica são comprimidos.

## Desenvolvimento

- **cases.js** contém os roteiros e achados na admissão.
- **team.js** reúne as falas da enfermeira, os formulários de justificativa e a discussão dos achados.
- **study.js** e **questions.js** contêm o fluxo interativo, exercícios e quiz.
- **scoring.js** e **review.js** classificam as condutas e organizam as partidas no navegador.
- **pharmacy.js** define os rótulos simulados, as faixas e os critérios para o preparo IV e a bomba.
- **training.js** contém os cálculos de suporte sem IOT, os relógios e as variações do monitor.
- **commands.js** interpreta ordens e separa achados clínicos das dicas.
- **kit.js** compartilha a lista de materiais com o guia, embaralha alternativas e interpreta o pedido escrito.
- **airway.js** e **tray.js** desenham os marcos anatômicos, os instrumentos e os frascos.
- **engine.js** resolve decisões, pré-condições, intercorrências e respostas do monitor.
- **app.js** controla a sala, a interface dos equipamentos, as curvas, o som e a revisão.
- **guide.js** reúne aulas e links às referências. **art.js** contém símbolos e sobreposições na sala.
- **assets** contém a sala, a fonte Inter em subconjuntos latinos (SIL OFL em OFL.txt) e as três imagens do guia. Os créditos e links também aparecem abaixo de cada figura.

#### Imagens do guia

Reproduções em tamanho ajustado, sem alterações de conteúdo. Cada imagem mantém a licença indicada.

- [Macintosh Blades](https://commons.wikimedia.org/wiki/File:Macintosh_Blades.jpg), Sasata, 2010, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
- [Laryngoscope-Miller](https://commons.wikimedia.org/wiki/File:Laryngoscope-Miller.JPG), DiverDave, 2010, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
- [Laryngoscopic View of the Glottis](https://commons.wikimedia.org/wiki/File:EB1911_Voice_-_Laryngoscopic_View_of_the_Glottis.jpg), Mandl, Encyclopædia Britannica, 11ª ed., 1911, v. 28, p. 173, fig. 4, domínio público.

#### Testes

Use Node 20 ou superior para executar os testes com `node --test`. Não há dependências de execução. Para testar o modo servidor, use `python -m http.server 8000 --bind 127.0.0.1` na pasta e acesse http://127.0.0.1:8000.

## Referências para revisão docente

- [Sociedade Brasileira de Anestesiologia, 2024 — via aérea difícil pediátrica](https://doi.org/10.1016/j.bjane.2023.12.002)
- [Nationwide Children’s Hospital — pós-IOT, p. 9](https://www.nationwidechildrens.org/-/media/nch/for-medical-professionals/clinical-pathways/rsi-pias_pathway.ashx#page=9)
- [Resuscitation Council UK, 2025 — suporte de vida pediátrico](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/paediatric-basic-life-support-guidelines)
- [Royal Children’s Hospital — manejo emergencial da via aérea](https://www.rch.org.au/clinicalguide/guideline_index/Emergency_airway_management/)
- [AHA/AAP — suporte avançado de vida pediátrico](https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/pediatric-advanced-life-support)
- [ANZCOR — calibre do tubo, diretriz 12.2](https://www.anzcor.org/home/paediatric-advanced-life-support/guideline-12-2-paediatric-advanced-life-support-pals)
- [StatPearls — técnica com lâmina curva](https://www.ncbi.nlm.nih.gov/sites/books/NBK560730/)

- [Royal Children’s Hospital — técnica e lâminas](https://www.rch.org.au/trauma-service/manual/airway-management/)
- [Royal Children’s Hospital — cetamina](https://pig.rch.org.au/pages/ketamine) e [rocurônio](https://pig.rch.org.au/pages/rocuronium-bromide)
- [Children’s Health Queensland — asma](https://www.childrens.health.qld.gov.au/for-health-professionals/queensland-paediatric-emergency-care-qpec/queensland-paediatric-clinical-guidelines/asthma)
- [Royal Children’s Hospital — crupe](https://www.rch.org.au/clinicalguide/guideline_index/croup_laryngotracheobronchitis/)
- [Healthdirect — prednisolona oral](https://www.healthdirect.gov.au/medicines/brand/snomed/4177011000036108/redipred)

Antes de uso curricular, revisar cada roteiro, critérios de correção e metas com especialista em emergência pediátrica e equipe local de simulação.
