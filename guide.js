'use strict';
const references=[
  ['HU-UFGD · Intubação em sequência rápida em pediatria, versão 1 de 2024, pp. 6–7','https://www.gov.br/hubrasil/pt-br/hospitais-universitarios/regiao-centro-oeste/hu-ufgd/acesso-a-informacao/pops-protocolos-e-processos/gad/prt-utip-004-intubacao-em-sequencia-rapida-em-pediatria-v1-1.pdf'],
  ['SBA · Via aérea difícil em pediatria, 2024','https://doi.org/10.1016/j.bjane.2023.12.002'],
  ['Nationwide Children’s · Sequência rápida e sedoanalgesia pós-IOT','https://www.nationwidechildrens.org/-/media/nch/for-medical-professionals/clinical-pathways/rsi-pias_pathway.ashx'],
  ['Conway et al. · Cetamina e eventos hemodinâmicos','https://pubmed.ncbi.nlm.nih.gov/32317603/'],
  ['RCH · Lâminas e posição na valécula','https://www.rch.org.au/trauma-service/manual/airway-management/'],
  ['RCH · Apresentação de cetamina','https://pig.rch.org.au/pages/ketamine'],
  ['RCH · Apresentação de rocurônio','https://pig.rch.org.au/pages/rocuronium-bromide'],
  ['Children’s Health Queensland · Asma em crianças','https://www.childrens.health.qld.gov.au/for-health-professionals/queensland-paediatric-emergency-care-qpec/queensland-paediatric-clinical-guidelines/asthma'],
  ['Healthdirect · Apresentação oral da prednisolona','https://www.healthdirect.gov.au/medicines/brand/snomed/4177011000036108/redipred'],
  ['Resuscitation Council UK · Suporte de vida pediátrico, 2025','https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/paediatric-basic-life-support-guidelines'],
  ['Royal Children’s Hospital · Via aérea de emergência','https://www.rch.org.au/clinicalguide/guideline_index/Emergency_airway_management/'],
  ['AHA e AAP · Suporte avançado pediátrico','https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/pediatric-advanced-life-support'],
  ['ANZCOR · Estimativa do calibre do tubo, diretriz 12.2','https://www.nzrc.org.nz/assets/Uploads/Paediatric-Advanced-Life-Support-All-Guidelines-.pdf'],
  ['StatPearls · Técnica de intubação','https://www.ncbi.nlm.nih.gov/sites/books/NBK560730/'],
  ['RCH · Asma aguda','https://www.rch.org.au/clinicalguide/guideline_index/asthma_acute/'],
  ['RCH · Crupe','https://www.rch.org.au/clinicalguide/guideline_index/croup_laryngotracheobronchitis/'],
  ['RCH · Convulsões','https://www.rch.org.au/clinicalguide/guideline_index/Seizures_-_acute_management/']
];
function flow(items){
  return '<div class="flow">'+items.map(([i,label])=>'<div>'+icon(i,32)+label+'</div>').join(icon('next'))+'</div>';
}
function chapters(c){
  return [
    ['Decidir pela IOT',flow([['lungs','Oxigena?'],['monitor','Ventila?'],['steth','Protege?']]),
     'Faça o ABCDE e trate ameaças imediatas em paralelo. Chame ajuda experiente. Avalie se a criança mantém a via aérea aberta, lida com secreções e sustenta oxigenação e ventilação.',
     'Considere intubação orotraqueal (IOT) se a proteção é insuficiente, o suporte inicial falha ou a ventilação assistida provavelmente será prolongada. Observe a tendência do esforço, nível de consciência, expansão torácica e perfusão. SpO₂ isolada não mede ventilação.',
     'Se a criança ventila bem e responde ao tratamento, mantenha suporte, trate a causa e reavalie. Antecipe deterioração. Estes cenários têm pulso e não incluem parada cardíaca nem recém-nascidos.'],
    ['Preparar e oxigenar',flow([['team','Dividir funções'],['kit','Testar material'],['lungs','Pré-oxigenar']]),
     'Na sequência rápida de intubação (SRI), reduza o intervalo sem ventilação e o risco de aspiração. Defina líder, operador, assistente, responsável pelas medicações e plano de resgate. Peça que a equipe repita as ordens e confirme cada item.',
     'Monitorize FC, SpO₂, pressão e respiração. Prepare capnografia, acesso, aspiração, bolsa e máscara, supraglótico, laringoscópio, tubos de reserva, guia, manômetro, fixação e ventilador. Verifique perfusão e corrija instabilidade antes da indução sempre que possível.',
     'Alinhe a cabeça sem hiperextensão e desobstrua a via aérea. Pré-oxigene com O₂ em alta concentração. Se a ventilação for inadequada, use bolsa e máscara a duas pessoas com boa vedação e apenas elevação torácica suave. Evite distensão gástrica.'],
    ['Escolher o tubo',`<div class="calibre">${[-.5,0,.5].map(x=>'<div><i style="height:'+(tubeSize(c)+x)*7+'px"></i>'+(tubeSize(c)+x).toFixed(1).replace('.',',')+' mm</div>').join('')}</div>`,
     'Para o tubo com balonete (cuff), este exercício usa diâmetro interno de 3,5 mm aos 2 anos. Acima dos 2 anos, estime o diâmetro em mm somando 3,5 à idade em anos dividida por quatro.',
     'Para '+c.name+' ('+c.age+' anos), a estimativa inicial é de '+tubeSize(c).toFixed(1).replace('.',',')+' mm. Tenha alternativas 0,5 mm acima e abaixo. Confira o modelo e a tabela do fabricante. Não force contra resistência.',
     'A bandeja traz a lâmina curva Macintosh e a reta Miller. Estes roteiros usam a curva. No tubo com cuff, identifique o balonete próximo à ponta e a linha fina que o conecta ao balão piloto. São desenhos esquemáticos, sem escala.',
     'Teste o cuff e mantenha a ponta do guia dentro do tubo. Confira a marca de profundidade após a passagem e monitore a pressão do cuff com manômetro conforme o fabricante.'],
    ['Induzir e bloquear',flow([['meds','Indução'],['clock','Bloqueio'],['monitor','Vigilância']]),
     'Cheque peso, alergias, contraindicações, acesso pérvio, estabilidade circulatória e doses em dupla. Antecipe hipotensão, inclusive com cetamina. Prepare sedoanalgesia de manutenção. Atropina não é pré-medicação de rotina.',
     'Nos roteiros com SRI, o supervisor escolheu cetamina para indução e rocurônio para bloqueio. Confirme a indução adequada antes do bloqueador. Rocurônio causa paralisia sem hipnose ou analgesia. Mantenha a oxigenação e aguarde efeito adequado antes de instrumentar.',
     'Selecione cada frasco em Medicações antes da checagem final. Leia o nome, a unidade e a concentração. Multiplique o peso em kg pela ordem em mg/kg e divida os mg totais pela concentração em mg/mL. Informe os dois resultados. A conferência do preparo não administra o medicamento.',
     'Cada cenário tem uma ordem fictícia fixa para o exercício de aritmética. Não use estes números para prescrever. Em crianças graves, as doses precisam de avaliação individual, inclusive pela possibilidade de hipotensão ou de resposta alterada ao bloqueador em doença neuromuscular. A equipe especializada assume a decisão e a manutenção. Os tempos de ação são comprimidos.'],
    ['Visualizar a glote',airway({study:true}),
     'Neste esquema com lâmina curva, segure o laringoscópio à esquerda. Entre pela direita da boca, afaste a língua à esquerda, identifique a epiglote e coloque a ponta na valécula. Eleve para frente e para cima sem usar os dentes como alavanca.',
     'Visualize a abertura entre as pregas vocais. Avance o tubo oral sob visão até o cuff passar pelas pregas, retire o guia, controle a insuflação e ventile. A ilustração simplifica a anatomia e não representa profundidade ou força.',
     'Sem visão adequada, não avance às cegas. Interrompa imediatamente se houver dessaturação ou bradicardia. O cronômetro do jogo não define um período seguro de apneia. Reoxigene com bolsa e máscara ou supraglótico, peça apoio e modifique a estratégia. O jogo encerra após duas tentativas sem êxito.'],
    ['Confirmar e fixar',`<svg viewBox="0 0 400 98"><path d="M4 76h30l7-50 77-5 2 55h61l7-50 77-5 2 55h60l7-50 62-5" fill="none" stroke="#f6d87a" stroke-width="3"/><text x="140" y="48" fill="#fff" font-size="12">CO₂</text></svg>`,
     'Use capnografia contínua com curva sustentada em várias ventilações e avaliação clínica. O traçado acima representa CO₂ expirado. Observe expansão simétrica e ausculte ambos os pulmões e o epigástrio. Uma curva presente não exclui intubação seletiva.',
     'Na ausência de curva, reavalie imediatamente tubo, perfusão e equipamento. Se a posição permanecer incerta, remova o tubo e reoxigene. Baixo fluxo sanguíneo pode reduzir o CO₂ expirado.',
     'Registre a marca nos lábios, confira o cuff, fixe e solicite radiografia para avaliar profundidade assim que viável. Mantenha analgesia e sedação, inclusive durante o bloqueio. Reavalie após toda movimentação.'],
    ['Ventilar e reavaliar',flow([['vent','VC e FR'],['lungs','PEEP e FiO₂'],['monitor','Resposta']]),
     'Ponto de partida geral para estes casos em volume controlado (VCV) com pulso e sem doença obstrutiva grave: volume corrente (VC) de 6–8 mL/kg de peso ideal, frequência na faixa normal baixa para a idade e PEEP inicial de 5 cmH₂O. O peso ideal coincide com o informado nos casos fictícios.',
     'Neste caso, experimente 7 mL/kg e '+targetRate(c)+' ciclos/min. Titule FiO₂ e PEEP ao menor suporte eficaz. O exercício usa SpO₂ de 94–98% e EtCO₂ de 35–45 mmHg como alvos didáticos. Correlacione com gasometria, mecânica respiratória e perfusão. Individualize com intensivista pediátrico.',
     'Se houver deterioração súbita, peça ajuda, restaure a ventilação e procure causas pelo DOPES. Verifique deslocamento, obstrução, pneumotórax, equipamento e, por fim, distensão gástrica, empilhamento de ciclos e sedação.'],
    ['Fontes e limites',flow([['guide','Estudar'],['team','Supervisão'],['steth','Praticar']]),
     'Protótipo para estudantes. Os casos são fictícios. Manequim único, eventos, sinais vitais, tempo e pontuação são simplificações. Não use para decidir condutas em pacientes. O conteúdo ainda requer revisão por especialistas e prática presencial supervisionada.',
     'As ordens de cetamina e rocurônio foram escolhidas para exercícios de cálculo dentro das faixas do RCH e do HU-UFGD. As faixas diferem entre instituições. A versão do HU-UFGD consultada previa revisão em setembro de 2026. No treino de infusões, as taxas usam a tabela do Nationwide Children’s e as concentrações finais são fictícias.',
     references.map(([title,url])=>'<a href="'+url+'" rel="noopener noreferrer" target="_blank">'+title+' ↗</a>').join('')]
  ];
}
