# Doses na IOT pediátrica e no treino de cálculos

Revisão de fontes em 26/12/2026. Material para discussão entre docentes de emergência pediátrica, anestesiologia, terapia intensiva e farmácia clínica. Os cenários são fictícios e aguardam validação clínica local. Não use o jogo para prescrever.

## Referência principal e limites

As [recomendações da Sociedade Brasileira de Anestesiologia para via aérea difícil em pediatria, tabela 7, p. 9](https://www.sbahq.org/wp-content/uploads/2024/03/Recommendations-from-the-Brazilian-Society-of-Anesthesiology-SBA-for-difficult-airway-management-in-pediatric-care.pdf#page=9) fundamentam as faixas IV selecionadas. O guia também aborda avaliação prévia, preservação da ventilação espontânea quando viável na dificuldade prevista, limitação de tentativas e mudança de estratégia.

A tabela reúne doses para manejo da via aérea. O documento não define um esquema completo de sequência rápida e de infusão para cada paciente do jogo. A meta por cenário, os agentes aceitos, a pontuação e o arredondamento são decisões pedagógicas do simulador. Um erro de aderência ao roteiro não exclui outras condutas clinicamente justificáveis.

**Ponto para revisão docente.** A unidade do fentanil IV/IM impressa na tabela 7 requer esclarecimento. O simulador exclui essa linha e não oferece bolus de fentanil. O exercício de infusão pós-IOT usa outra referência e uma unidade por hora.

## Guia e critérios de correção

O capítulo **Induzir e bloquear** é independente dos roteiros. Para comparar os agentes de indução e bloqueio em um mesmo contexto de emergência, as tabelas usam a [página 7 do Nationwide Children’s Hospital](https://www.nationwidechildrens.org/-/media/nch/for-medical-professionals/clinical-pathways/rsi-pias_pathway.ashx#page=7). A tabela da SBA continua sendo a referência dos critérios IV do jogo. O guia explicita diferenças entre as fontes e a [bula de rocurônio consultada](https://www.dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=a18fce42-0f3d-4354-845e-57c37ac3a147&type=display). Na sepse pediátrica, a [Surviving Sepsis Campaign de 2026](https://sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-campaign-international-guidelines-for-the-management-of-sepsis-and-septic-shock-in) sugere evitar etomidato, recomendação condicional com baixa certeza de evidência.

Os cálculos de infusão ficam em **Cuidados pós-IOT**. O conteúdo mais amplo do guia não altera os fármacos aceitos nas partidas. A equipe docente deve confrontar doses, indicação, limites, bula brasileira e protocolo local antes de qualquer adoção curricular.

## Preparo da sequência rápida

| Agente | Referência IV da SBA | Critério do exercício | Rótulo simulado |
|---|---|---|---|
| Cetamina | 1 a 2 mg/kg | Qualquer dose na faixa quando o cenário pede perfil dissociativo | 250 mg em 5 mL |
| Propofol | 2 mg/kg, com ressalva para crianças pequenas | Apenas no exercício estabilizado de 8 anos, com avaliação anestésica | 200 mg em 20 mL |
| Rocurônio | 0,6 a 1,2 mg/kg | O exercício solicita especificamente o limite superior de 1,2 mg/kg | 50 mg em 5 mL |

A apresentação de succinilcolina é uma alternativa para identificação. Os roteiros solicitam um bloqueador não despolarizante. O caso de fraqueza neuromuscular inclui discussão de hipercalemia com succinilcolina e resposta potencialmente prolongada ao bloqueio. Requer revisão especializada. O bloqueio neuromuscular não assegura anestesia ou analgesia. O exercício do propofol pressupõe avaliação do risco de hipotensão e analgesia assegurada pela equipe.

Consulte as apresentações do Royal Children’s Hospital para [cetamina](https://pig.rch.org.au/pages/ketamine), [propofol](https://pig.rch.org.au/pages/propofol) e [rocurônio](https://pig.rch.org.au/pages/rocuronium-bromide), além da [bula de succinilcolina no DailyMed](https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=30f58922-3c74-4813-ace0-fcd2024acd09). São exemplos internacionais. Conferir apresentações brasileiras e distinguir cetamina racêmica de escetamina antes de adaptar os rótulos.

## Programação da bomba após confirmação do tubo

A [tabela de medicamentos pós-IOT do Nationwide Children’s Hospital, p. 9](https://www.nationwidechildrens.org/-/media/nch/for-medical-professionals/clinical-pathways/rsi-pias_pathway.ashx#page=9) é a fonte complementar para as faixas iniciais de infusão em pacientes de até 50 kg. As seringas representam soluções finais **fictícias**, já preparadas. Os volumes e concentrações simulados não são instruções de diluição. As faixas abaixo são horárias e não se aplicam a bolus.

| Meta do canal | Agente | Faixa inicial usada | Rótulo simulado | Casos |
|---|---|---|---|---|
| Analgesia opioide com hipnose garantida pela equipe | Fentanil | 0,5 a 1 µg/kg/h | 500 µg em 50 mL | Lucas, Miguel e Nina |
| Sedação com benzodiazepínico e analgesia garantida pela equipe | Midazolam | 0,05 a 0,1 mg/kg/h | 50 mg em 50 mL | Davi e Rafael |

O estudante identifica a solução, seleciona a unidade e o modo contínuo e informa a concentração final, a dose por kg por hora, a massa por hora e a vazão. Depois de conferir, a bomba fica em espera. É necessário confirmar o início separadamente. O jogo representa um canal por partida e não modela titulação, efeitos cumulativos ou ajuste individual. A [monografia de fentanil do RCH](https://pig.rch.org.au/pages/fentanyl) aborda o risco de depressão respiratória, inclusive na associação com benzodiazepínicos.

## Como auditar a correção

Nos casos com IOT, abra **Medicações** após conferir os materiais. O prontuário exibe os objetivos da equipe. Os critérios estão em [pharmacy.js](pharmacy.js) e a distribuição por paciente em [cases.js](cases.js). A seção **Guia de IOT → Treino de doses** permite praticar com ordens prontas.

1. Divida a quantidade total do rótulo pelo volume disponível para obter a concentração. Confira a unidade de massa.
2. Multiplique a dose por kg pelo peso do caso. Na bomba, o resultado representa massa por hora.
3. Divida o resultado sem arredondamento pela concentração. A unidade final é mL para o preparo ou mL/h para a bomba.
4. Para a correção do jogo, arredonde separadamente a massa e o volume ou vazão a duas casas decimais. Não se modela a resolução real de seringas ou equipamentos.

Exemplo para o manequim de 16 kg com uma escolha de cetamina de 1 mg/kg. O rótulo de 250 mg em 5 mL equivale a 50 mg/mL. A massa é 16 × 1 = 16 mg e o volume é 16 ÷ 50 = 0,32 mL. Com a escolha de 1,5 mg/kg, o mesmo exercício aceita 24 mg e 0,48 mL.

Exemplo independente de conferência do canal de analgesia para o mesmo peso. Para uma taxa fictícia de 1 µg/kg/h e solução final de 500 µg em 50 mL, a concentração é 10 µg/mL. A massa horária é 16 µg/h e a vazão é 1,6 mL/h.

## Medicamentos dos casos sem IOT

| Cenário | Referência do exercício | Fonte |
|---|---|---|
| Crupe com estridor ao choro | Prednisolona oral de 1 mg/kg como opção do roteiro. Para 17 kg, 17 mg e 3,4 mL na concentração de 5 mg/mL. | [RCH, crupe, tratamento por gravidade](https://www.rch.org.au/clinicalguide/guideline_index/croup_laryngotracheobronchitis/) |
| Asma aos 6 anos | No primeiro dia, prednisolona oral de 2 mg/kg, máximo de 50 mg. Para 20 kg, 40 mg e 8 mL. A etapa inalatória ilustra 12 jatos de 100 µg com espaçador, total nominal de 1.200 µg. | [Children’s Health Queensland, asma, quadros de salbutamol e corticoide](https://www.childrens.health.qld.gov.au/for-health-professionals/queensland-paediatric-emergency-care-qpec/queensland-paediatric-clinical-guidelines/asthma) |

A [apresentação oral de prednisolona de 5 mg/mL](https://www.healthdirect.gov.au/medicines/brand/snomed/4177011000036108/redipred) é um exemplo australiano. Esses esquemas pertencem aos casos de suporte clínico. Não compõem a sequência de indução e bloqueio.

## Artigos para aprofundamento

1. Lima LC et al. [Recomendações da Sociedade Brasileira de Anestesiologia para manejo da via aérea difícil em pediatria](https://doi.org/10.1016/j.bjane.2023.12.002). Brazilian Journal of Anesthesiology, 2024. [Texto integral](https://pmc.ncbi.nlm.nih.gov/articles/PMC10877349/). Útil para comparar o planejamento anestésico, os medicamentos e as estratégias de resgate. O contexto de anestesia exige cuidado ao extrapolar para a emergência.
2. Conway JA et al. [Ketamine Use for Tracheal Intubation in Critically Ill Children Is Associated With a Lower Occurrence of Adverse Hemodynamic Events](https://pubmed.ncbi.nlm.nih.gov/32317603/). Critical Care Medicine, 2020. Estudo observacional para discutir risco hemodinâmico. Associação não comprova causalidade nem determina a dose ideal.
3. [Ketamine Use in the Intubation of Critically Ill Children with Neurological Indications](https://pubmed.ncbi.nlm.nih.gov/37160847/). Neurocritical Care, 2024. Coorte retrospectiva multicêntrica do registro NEAR4KIDS, útil para os casos neurológicos.

## Antes da adoção curricular

Revisar cada ordem com pediatra e farmacêutico. Conferir indicação, estado hemodinâmico, peso de referência, apresentações nacionais, limites, unidades, critérios de arredondamento, diluição, via, velocidade, titulação e contraindicações. Registrar protocolo, data, responsáveis e versão. O simulador compara as escolhas do estudante aos critérios pré-definidos de cada exercício.
