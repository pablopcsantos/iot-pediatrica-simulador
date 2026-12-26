'use strict';
const references=[
  ['SBA · Recomendações para via aérea difícil em pediatria, tabela 7, p. 9','https://www.sbahq.org/wp-content/uploads/2024/03/Recommendations-from-the-Brazilian-Society-of-Anesthesiology-SBA-for-difficult-airway-management-in-pediatric-care.pdf#page=9'],
  ['RCH · Apresentação de propofol','https://pig.rch.org.au/pages/propofol'],
  ['DailyMed · Succinilcolina e risco neuromuscular','https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=30f58922-3c74-4813-ace0-fcd2024acd09'],
  ['HU-UFGD · Intubação em sequência rápida em pediatria, versão 1 de 2024, pp. 6–7','https://www.gov.br/hubrasil/pt-br/hospitais-universitarios/regiao-centro-oeste/hu-ufgd/acesso-a-informacao/pops-protocolos-e-processos/gad/prt-utip-004-intubacao-em-sequencia-rapida-em-pediatria-v1-1.pdf'],
  ['SBA · Via aérea difícil em pediatria, 2024','https://doi.org/10.1016/j.bjane.2023.12.002'],
  ['Nationwide Children’s · Sequência rápida e sedoanalgesia pós-IOT','https://www.nationwidechildrens.org/-/media/nch/for-medical-professionals/clinical-pathways/rsi-pias_pathway.pdf#page=9'],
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
  ['RCH · Convulsões','https://www.rch.org.au/clinicalguide/guideline_index/Seizures_-_acute_management/'],
  ['Sasata · Macintosh Blades, 2010 · CC BY 3.0','https://commons.wikimedia.org/wiki/File:Macintosh_Blades.jpg'],
  ['DiverDave · Laryngoscope-Miller, 2010 · CC BY-SA 3.0','https://commons.wikimedia.org/wiki/File:Laryngoscope-Miller.JPG'],
  ['Mandl · Laryngoscopic View of the Glottis, Britannica, 1911 · domínio público','https://commons.wikimedia.org/wiki/File:EB1911_Voice_-_Laryngoscopic_View_of_the_Glottis.jpg']
];
function flow(items){
  return '<div class="flow">'+items.map(([i,label])=>'<div>'+icon(i,32)+label+'</div>').join(icon('next'))+'</div>';
}
function chapters(c){
  return [
    ['Quando indicar IOT?',flow([['lungs','Oxigena?'],['monitor','Ventila?'],['steth','Protege?']]),
     'Uma criança sonolenta depois de uma convulsão precisa ser intubada? Comece pelo que ela consegue fazer agora. Abra a via aérea, avalie pelo ABCDE e trate ameaças imediatas enquanto chama ajuda. Se a ventilação for insuficiente, dê suporte sem esperar a decisão sobre o tubo.',
     '<h3>O que está falhando?</h3>',
     clinicalTable('Indícios de falência e resposta ao suporte',['Pergunta','O que procurar','Como interpretar'],[
       ['Protege a via aérea?','Tosse fraca, secreções acumuladas ou obstrução progressiva.','Consciência em queda e perda de proteção reforçam a necessidade de uma via aérea definitiva.'],
       ['Ventila?','Pausas, respiração irregular, pouca expansão ou CO₂ em elevação.','O oxigênio pode melhorar a SpO₂ enquanto a ventilação continua insuficiente.'],
       ['Oxigena?','Hipoxemia persistente apesar do suporte adequado.','Confira o sinal, a oferta de O₂ e a resposta ao suporte. Mobilize a equipe para escalada.'],
       ['Consegue sustentar o esforço?','Menos esforço com piora da consciência ou da entrada de ar.','Pense em exaustão. A queda da frequência respiratória também pode sinalizar piora.']
     ],'Síntese didática baseada em '+sourceLink(7,'Royal Children’s Hospital, Airway management')+' e '+sourceLink(13,'Emergency airway management')+'.'),
     '<h3>Quando indicar e quando reavaliar</h3>',
     'Considere intubação orotraqueal (IOT) se a criança perde proteção, se o suporte inicial falha, se houver obstrução iminente ou se a ventilação assistida provavelmente será prolongada. A técnica depende da anatomia, da fisiologia e da experiência da equipe.',
     'Se a via aérea está protegida, a ventilação é eficaz e a criança melhora, trate a causa, monitore e reavalie. Diga à equipe qual mudança faria você rever a decisão. Uma SpO₂ isolada ou o nome do diagnóstico são insuficientes.',
     '<h3>Dois desfechos após a mesma queixa</h3>',
     '<div class="contrast"><div><b>Crise encerrada, mas persistem as pausas</b><p>A bolsa melhora a saturação. Sem assistência, o tórax mal expande e a tosse é fraca. Mantenha a ventilação assistida e prepare a IOT com a equipe.</p></div><div><b>Crise encerrada e recuperação progressiva</b><p>A criança desperta, tosse e respira regularmente. Observe e investigue a causa. Novas pausas, piora da consciência ou secreções retidas exigem reavaliação imediata.</p></div></div>',
     '<div class="takeaway"><b>Como justificar sua escolha</b> Cite um achado, explique a função comprometida ou preservada e diga como vai acompanhar a resposta. No jogo, selecione os motivos no fácil ou escreva sua análise no difícil.</div>'],
    ['Preparar e oxigenar',flow([['team','Dividir funções'],['kit','Testar material'],['lungs','Pré-oxigenar']]),
     'A SBA recomenda antecipar dificuldades. Investigue história de intubação difícil, síndromes, micrognatia ou retrognatia, abertura da boca e obstruções. Na dificuldade prevista, chame o anestesiologista mais experiente e planeje preservar a ventilação espontânea quando viável. A SRI convencional pode ser inadequada.',
     clinicalTable('Rastreio de dificuldade da via aérea',['Letra','O que investigar'],[
       ['A','Anomalias congênitas ou adquiridas, como queimaduras e trauma.'],
       ['B','Boca, abertura, língua, dentição e mandíbula.'],
       ['C','Coluna cervical, mobilidade e articulação temporomandibular.'],
       ['D','Disfagia ou disfonia.'],['E','Estridor ou estenose.']
     ],'Adaptado de '+sourceLink(4,'Lima et al., SBA, 2024, tabela 5')+'. Este mnemônico tem foco anatômico e complementa o ABCDE da emergência.'),
     '<h3>Organize a equipe antes de induzir</h3>',
     'Na sequência rápida de intubação (SRI), reduza o intervalo sem ventilação e o risco de aspiração. Defina líder, operador, assistente, responsável pelas medicações e plano de resgate. Peça que a equipe repita as ordens e confirme cada item.',
     'Monitorize FC, SpO₂, pressão e respiração. Prepare capnografia, acesso, aspiração, bolsa e máscara, supraglótico, laringoscópio, tubos de reserva, guia, manômetro, fixação e ventilador. Verifique perfusão e corrija instabilidade antes da indução sempre que possível.',
     '<h3>Como saber se a ventilação funciona?</h3>',
     'Alinhe a cabeça sem hiperextensão e desobstrua a via aérea. Pré-oxigene com O₂ em alta concentração. Se a ventilação for inadequada, use bolsa e máscara a duas pessoas com boa vedação e apenas elevação torácica suave. Evite distensão gástrica.'],
    ['Escolher o tubo',`<div class="calibre">${[-.5,0,.5].map(x=>'<div><i style="height:'+(tubeSize(c)+x)*7+'px"></i>'+(tubeSize(c)+x).toFixed(1).replace('.',',')+' mm</div>').join('')}</div>`,
     'Para o tubo com balonete (cuff), este exercício usa diâmetro interno de 3,5 mm aos 2 anos. Acima dos 2 anos, estime o diâmetro em mm somando 3,5 à idade em anos dividida por quatro.',
     'Para '+c.name+' ('+c.age+' anos), a estimativa inicial é de '+tubeSize(c).toFixed(1).replace('.',',')+' mm. Tenha alternativas 0,5 mm acima e abaixo. Confira o modelo e a tabela do fabricante. Não force contra resistência.',
     '<h3>Compare as lâminas</h3>',
     '<div class="atlas">'+
       clinicalImage('macintosh.jpg','Lâminas Macintosh de vários tamanhos','Macintosh · curva','A ponta se apoia na valécula. Observe o arco da lâmina.','Macintosh_Blades.jpg','Sasata, 2010','by')+
       clinicalImage('miller.png','Lâminas Miller e cabos de laringoscópio','Miller · reta','A ponta eleva diretamente a epiglote. Compare o perfil com a curva.','Laryngoscope-Miller.JPG','DiverDave, 2010','by-sa')+'</div>',
     'A bandeja traz a lâmina curva Macintosh e a reta Miller. No cenário de 2 anos, o simulador aceita ambas. A SBA descreve vantagens da reta nessa faixa etária. Os demais roteiros praticam a curva. No tubo com cuff, identifique o balonete próximo à ponta e a linha fina que o conecta ao balão piloto. São desenhos esquemáticos, sem escala.',
     'Teste o cuff e mantenha a ponta do guia dentro do tubo. Confira a marca de profundidade após a passagem e monitore a pressão do cuff com manômetro conforme o fabricante.'],
    ['Induzir e bloquear',flow([['meds','Indução'],['clock','Bloqueio'],['monitor','Vigilância']]),
     'Cheque peso, alergias, contraindicações, acesso pérvio, estabilidade circulatória e doses em dupla. Antecipe hipotensão, inclusive com cetamina. Prepare sedoanalgesia de manutenção. Atropina não é pré-medicação de rotina.',
     '<h3>Qual função cada agente cumpre?</h3>',
     'A tabela 7 da SBA informa cetamina IV de 1 a 2 mg/kg, com perfil dissociativo e broncodilatador. O propofol é um hipnótico de ação breve, sem analgesia. A tabela traz 2 mg/kg IV e menciona doses maiores para crianças pequenas. Neste jogo, o exercício de propofol usa 2 mg/kg no cenário estabilizado de 8 anos. Avalie o risco de hipotensão.',
     'Para rocurônio, a faixa IV geral da SBA é de 0,6 a 1,2 mg/kg. O roteiro pede o extremo superior para esta tarefa. O bloqueio não garante hipnose ou analgesia. A succinilcolina é despolarizante e tem risco de hipercalemia em pacientes suscetíveis. Na suspeita de doença neuromuscular, a estratégia e a resposta ao bloqueio requerem avaliação especializada.',
     '<h3>Da ordem à conferência</h3>',
     'No preparo, escolha o agente conforme a meta do caso e calcule a concentração dividindo a massa do rótulo pelo volume. Multiplique a dose por kg pelo peso e divida a massa resultante pela concentração para obter mL. Confirme a indução antes do bloqueio. A tela de conferência não administra a dose.',
     'No pós-IOT, a equipe já assegura hipnose ou analgesia complementar. O canal simulado de fentanil usa 0,5 a 1 µg/kg/h. O de midazolam usa 0,05 a 0,1 mg/kg/h. São exercícios separados, com taxas iniciais da tabela do Nationwide Children’s Hospital. Calcule a massa por hora e divida pela concentração final. Confira o modo contínuo e a vazão em mL/h antes de iniciar.',button('chapter:7','Ver cálculos passo a passo','order primary')],
    ['Visualizar a glote',airway({study:true}),
     'Neste esquema com lâmina curva, segure o laringoscópio à esquerda. Entre pela direita da boca, afaste a língua à esquerda, identifique a epiglote e coloque a ponta na valécula. Eleve para frente e para cima sem usar os dentes como alavanca.',
     'Na técnica reta simulada, identifique a epiglote e posicione a ponta sob sua borda para elevação direta. Após falha, priorize oxigenação, ajuda especializada e mudança de estratégia. O máximo de duas tentativas é uma regra do jogo.',
     '<h3>Identifique a abertura antes de avançar</h3>',
     clinicalImage('glote.jpg','Gravura da glote aberta entre as pregas vocais','Vista laringoscópica da glote','Procure a epiglote (e), as pregas vocais verdadeiras (ti) e a abertura glótica (o). A gravura ilustra anatomia geral, sem escala pediátrica.','EB1911_Voice_-_Laryngoscopic_View_of_the_Glottis.jpg','Mandl, Encyclopædia Britannica, 11ª ed., 1911, v. 28, p. 173, fig. 4'),
     'Visualize a abertura entre as pregas vocais. Avance o tubo oral sob visão até o cuff passar pelas pregas, retire o guia, controle a insuflação e ventile. A ilustração simplifica a anatomia e não representa profundidade ou força.',
     '<h3>Quando interromper a tentativa</h3>',
     'Sem visão adequada, não avance às cegas. Interrompa imediatamente se houver dessaturação ou bradicardia. O cronômetro do jogo não define um período seguro de apneia. Reoxigene com bolsa e máscara ou supraglótico, peça apoio e modifique a estratégia. O jogo encerra após duas tentativas sem êxito.'],
    ['Confirmar e fixar',`<svg viewBox="0 0 400 98"><path d="M4 76h30l7-50 77-5 2 55h61l7-50 77-5 2 55h60l7-50 62-5" fill="none" stroke="#f6d87a" stroke-width="3"/><text x="140" y="48" fill="#fff" font-size="12">CO₂</text></svg>`,
     'Use capnografia contínua com curva sustentada em várias ventilações e avaliação clínica. O traçado acima representa CO₂ expirado. Observe expansão simétrica e ausculte ambos os pulmões e o epigástrio. Uma curva presente não exclui intubação seletiva.',
     '<h3>E se o traçado desaparecer?</h3>',
     'Na ausência de curva, reavalie imediatamente tubo, perfusão e equipamento. Se a posição permanecer incerta, remova o tubo e reoxigene. Baixo fluxo sanguíneo pode reduzir o CO₂ expirado.',
     '<h3>Depois da confirmação</h3>',
     'Registre a marca nos lábios, confira o cuff, fixe e solicite radiografia para avaliar profundidade assim que viável. Mantenha analgesia e sedação, inclusive durante o bloqueio. Reavalie após toda movimentação.'],
    ['Ventilar e reavaliar',flow([['vent','VC e FR'],['lungs','PEEP e FiO₂'],['monitor','Resposta']]),
     'Ponto de partida geral para estes casos em volume controlado (VCV) com pulso e sem doença obstrutiva grave: volume corrente (VC) de 6–8 mL/kg de peso ideal, frequência na faixa normal baixa para a idade e PEEP inicial de 5 cmH₂O. O peso ideal coincide com o informado nos casos fictícios.',
     'Neste caso, experimente 7 mL/kg e '+targetRate(c)+' ciclos/min. Titule FiO₂ e PEEP ao menor suporte eficaz. O exercício usa SpO₂ de 94–98% e EtCO₂ de 35–45 mmHg como alvos didáticos. Correlacione com gasometria, mecânica respiratória e perfusão. Individualize com intensivista pediátrico.',
     '<h3>Deterioração após a intubação</h3>',
     'Se houver deterioração súbita, peça ajuda, restaure a ventilação e procure causas pelo DOPES. Verifique deslocamento, obstrução, pneumotórax, equipamento e, por fim, distensão gástrica, empilhamento de ciclos e sedação.'],
    doseLesson(),
    ['Fontes e limites',flow([['guide','Estudar'],['team','Supervisão'],['steth','Praticar']]),
     'Protótipo para estudantes. Os casos são fictícios. Manequim único, eventos, sinais vitais, tempo e pontuação são simplificações. Não use para decidir condutas em pacientes. O conteúdo ainda requer revisão por especialistas e prática presencial supervisionada.',
     'A principal referência para o manejo da via aérea e as doses IV selecionadas é a SBA. Sua tabela 7 não é um protocolo completo de sequência rápida ou manutenção. A linha de fentanil tem uma unidade a esclarecer e não é utilizada. A bomba usa uma fonte pediátrica complementar e concentrações finais fictícias. As metas do jogo precisam de revisão clínica local.',
     references.map(([title,url])=>'<a href="'+url+'" rel="noopener noreferrer" target="_blank">'+title+' ↗</a>').join('')]
  ];
}

function sourceLink(index,label){
  return '<a target="_blank" rel="noopener noreferrer" href="'+references[index][1]+'">'+label+' ↗</a>';
}
function clinicalTable(title,columns,rows,credit){
  return '<figure><div class="tableWrap" tabindex="0"><table><caption>'+title+'</caption><thead><tr>'+
    columns.map(v=>'<th scope="col">'+v+'</th>').join('')+'</tr></thead><tbody>'+
    rows.map(([name,...cells])=>'<tr><th scope="row">'+name+'</th>'+cells.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+
    '</tbody></table></div><figcaption>'+credit+'</figcaption></figure>';
}
function clinicalImage(file,alt,label,description,commons,author,license){
  const link='https://commons.wikimedia.org/wiki/File:'+commons;
  const rights=license?'<a href="https://creativecommons.org/licenses/'+license+'/3.0/" target="_blank" rel="noopener noreferrer">CC '+license.toUpperCase()+' 3.0</a>':'Domínio público';
  return '<figure class="plate"><a href="assets/'+file+'" target="_blank" rel="noopener noreferrer" aria-label="Ampliar '+label+'"><img src="assets/'+file+'" alt="'+alt+'"></a>'+
    '<figcaption><b>'+label+'</b><p>'+description+'</p><a href="'+link+'" target="_blank" rel="noopener noreferrer">'+author+' ↗</a> · '+rights+' · Wikimedia Commons, reprodução em tamanho ajustado.</figcaption></figure>';
}
function renderLesson(blocks){
  return blocks.map(t=>/^<(h3|figure|div|button|details)/.test(t)?t:'<p>'+t+'</p>').join('');
}

function doseLesson(){
  const example=(index,kg,open=false)=>{
    const p=practiceOrders[index];
    return '<details'+(open?' open':'')+'><summary>'+p.name+' · '+kg+' kg · '+decimal(p.perKg)+' '+p.rateUnit+'</summary>'+
      '<p>'+(p.pump?'Seringa pronta':'Frasco')+' com '+p.strength*p.pack+' '+p.massUnit+' em '+p.pack+' mL. '+(p.pump?'A ordem é contínua. Preserve o tempo em todas as etapas.':'A ordem é para uma dose IV única.')+'</p>'+
      solutionSteps(p,kg)+'</details>';
  };
  return ['Cálculo de doses',flow([['weight','Peso em kg'],['meds','Massa'],['clock','mL ou mL/h']]),
    'O que você vai informar à equipe? Para uma dose única, calcule a massa e o volume. Para uma infusão, calcule a massa por hora e a vazão. Use apenas as ordens fictícias do exercício.',
    '<h3>Leia a ordem e o rótulo separadamente</h3>',
    'Confira o peso em kg, o medicamento, a via, a dose por kg, o limite da ordem e o intervalo de tempo. Depois leia a massa total e o volume do frasco. Na bomba, use a concentração final da seringa pronta. A concentração da ampola pode ser diferente.',
    '<div class="takeaway"><b>1 mg = 1.000 µg</b>Para passar de mg a µg, multiplique por 1.000. No sentido inverso, divida por 1.000. Uma seringa com 0,5 mg em 50 mL contém 500 µg em 50 mL, ou 10 µg/mL.</div>',
    '<h3>Da dose por kg ao volume</h3>',
    'A divisão por mg/mL equivale a multiplicar por mL/mg. A unidade mg se cancela e sobra mL. Se a ordem estiver em µg/kg/h, o peso cancela kg e a concentração em µg/mL cancela µg. O resultado mantém mL/h.',
    clinicalTable('Indução e bloqueio nos exercícios IV',['Agente','Referência IV','Como o jogo usa a dose'],[
      ['Cetamina','1 a 2 mg/kg','O exemplo usa 1 mg/kg. Reavalie a circulação antes da indução.'],
      ['Propofol','2 mg/kg¹','No jogo, reservado ao caso estabilizado de 8 anos. Não oferece analgesia.'],
      ['Rocurônio','0,6 a 1,2 mg/kg','O exercício pede 1,2 mg/kg. O bloqueio exige hipnose adequada.']
    ],'Seleção e adaptação de '+sourceLink(4,'Lima et al., SBA, 2024, tabela 7')+'. ¹ A tabela discute variação por idade. A última coluna descreve o simulador.'),
    example(0,16,true),example(1,16),example(4,26),
    '<h3>Da taxa por kg à bomba</h3>',
    clinicalTable('Infusão após IOT nos exercícios',['Agente','Faixa inicial na fonte (até 50 kg)','Seringa fictícia'],[
      ['Fentanil','0,5 a 1 µg/kg/h','500 µg em 50 mL'],['Midazolam','0,05 a 0,1 mg/kg/h','50 mg em 50 mL']
    ],'Faixas adaptadas de '+sourceLink(5,'Nationwide Children’s Hospital, Post Intubation Medications, p. 9')+'. As concentrações são exemplos do jogo.'),
    'Cada exemplo treina apenas um canal. A equipe mantém o componente complementar da sedoanalgesia. Confira o modo contínuo, a unidade de massa e a base de tempo antes de confirmar a programação.',
    example(2,16,true),example(3,12),
    '<h3>Limites e arredondamento</h3>',
    'Se a ordem tiver um teto, compare a massa calculada ao máximo antes de converter para mL. No exercício oral de asma, 20 kg × 2 mg/kg de prednisolona resultam em 40 mg, abaixo do teto de 50 mg. Com 5 mg/mL, são 8 mL. Essa ordem pertence ao caso de asma.',
    'Mantenha a precisão nas contas intermediárias. No jogo, arredonde apenas cada resposta final para até duas casas. Confira no sentido inverso e peça uma segunda checagem. Se o resultado divergir, pare e revise peso, unidade, rótulo e tempo.',
    '<div class="takeaway"><b>Encontre o erro</b>Uma ordem pede 16 mg. O frasco contém 250 mg em 5 mL. Alguém sugere 3,2 mL. O volume está correto?</div>',
    '<details><summary>Conferir pela prova real</summary><p>3,2 mL × 50 mg/mL = 160 mg, dez vezes a massa da ordem. A divisão correta é 16 mg ÷ (50 mg/mL) = 0,32 mL.</p></details>',
    button('practice','Praticar com outro peso','order primary')];
}
