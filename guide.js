'use strict';
const references=[
  ['SBA · Recomendações para via aérea difícil em pediatria, tabela 7, p. 9','https://www.sbahq.org/wp-content/uploads/2024/03/Recommendations-from-the-Brazilian-Society-of-Anesthesiology-SBA-for-difficult-airway-management-in-pediatric-care.pdf#page=9'],
  ['RCH · Apresentação de propofol','https://pig.rch.org.au/pages/propofol'],
  ['DailyMed · Succinilcolina e risco neuromuscular','https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=04a4e6f5-6fa1-42e1-a3f9-21fca7786b15'],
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
  ['ANZCOR · Estimativa do calibre do tubo, diretriz 12.2','https://www.anzcor.org/home/paediatric-advanced-life-support/guideline-12-2-paediatric-advanced-life-support-pals'],
  ['StatPearls · Técnica de intubação','https://www.ncbi.nlm.nih.gov/sites/books/NBK560730/'],
  ['RCH · Asma aguda','https://www.rch.org.au/clinicalguide/guideline_index/asthma_acute/'],
  ['RCH · Crupe','https://www.rch.org.au/clinicalguide/guideline_index/croup_laryngotracheobronchitis/'],
  ['RCH · Convulsões','https://www.rch.org.au/clinicalguide/guideline_index/Seizures_-_acute_management/'],
  ['Sasata · Macintosh Blades, 2010 · CC BY 3.0','https://commons.wikimedia.org/wiki/File:Macintosh_Blades.jpg'],
  ['DiverDave · Laryngoscope-Miller, 2010 · CC BY-SA 3.0','https://commons.wikimedia.org/wiki/File:Laryngoscope-Miller.JPG'],
  ['Mandl · Laryngoscopic View of the Glottis, Britannica, 1911 · domínio público','https://commons.wikimedia.org/wiki/File:EB1911_Voice_-_Laryngoscopic_View_of_the_Glottis.jpg'],
  ['Surviving Sepsis Campaign · Sepse pediátrica, 2026, ventilação','https://sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-campaign-international-guidelines-for-the-management-of-sepsis-and-septic-shock-in'],
  ['UCSF · Pediatric Endotracheal Intubation, p. 2, tamanhos de lâmina','https://medicalaffairs.ucsf.edu/media/1256#page=2'],
  ['Nationwide Children’s Hospital · Agentes de sequência rápida, p. 7','https://www.nationwidechildrens.org/-/media/nch/for-medical-professionals/clinical-pathways/rsi-pias_pathway.ashx#page=7'],
  ['DailyMed · Rocurônio, precauções e uso pediátrico','https://www.dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=a18fce42-0f3d-4354-845e-57c37ac3a147&type=display']
];
function flow(items){
  return '<div class="flow">'+items.map(([i,label])=>'<div>'+icon(i,32)+label+'</div>').join(icon('next'))+'</div>';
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
function pearl(label,text){
  return '<div class="takeaway"><b>'+label+'</b>'+text+'</div>';
}
function recall(question,answer){
  return '<details class="recall"><summary>'+question+'</summary><p>'+answer+'</p></details>';
}
function steps(rows){
  return '<div class="sequence"><ol>'+rows.map(([lead,detail])=>'<li><b>'+lead+'</b>'+detail+'</li>').join('')+'</ol></div>';
}
function reading(...ids){
  return '<div class="reading"><b>Para consultar</b>'+ids.map(i=>sourceLink(i,references[i][0])).join('')+'</div>';
}
function chapters(){
  return [
    ['Fundamentos da IOT',flow([['lungs','Via aérea'],['monitor','Trocas gasosas'],['team','Equipe']]),
     'Na intubação orotraqueal (IOT), um profissional passa um tubo pela boca, entre as pregas vocais, até a traqueia. O tubo cria uma via para ventilar os pulmões e aspirar secreções. Para movimentar o ar, é preciso conectá-lo à bolsa de ventilação ou ao ventilador.',
     pearl('Objetivo do treinamento','Aprender a decidir, preparar, executar em manequim e reconhecer falhas. A atuação em pacientes exige supervisão direta, avaliação de competência e autorização do serviço. Este guia aborda a emergência pediátrica com pulso, após o período neonatal. Reanimação ao nascer e parada cardíaca têm protocolos próprios.'),
     '<h3>O caminho do tubo</h3>',
     'Da boca, siga a língua até a faringe. A epiglote é a estrutura móvel que protege a entrada da laringe. A depressão entre a base da língua e a epiglote chama-se valécula. A abertura entre as pregas vocais é a rima da glote. Abaixo dela fica a traqueia, que se divide nos brônquios na carina. O esôfago é posterior.',
     'O objetivo é deixar a ponta do tubo dentro da traqueia e acima da carina. Se avançar demais, pode ventilar apenas um pulmão. Se entrar no esôfago, o ar irá para o estômago.',
     '<h3>Três funções que você precisa distinguir</h3>',
     '<b>Oxigenação</b> é a transferência de oxigênio (O₂) para o sangue. O oxímetro estima a saturação periférica de oxigênio (SpO₂). Verifique se o sinal tem boa qualidade.',
     '<b>Ventilação</b> é a renovação de ar nos alvéolos para eliminar gás carbônico (CO₂). Observe movimento do tórax, entrada de ar e, quando disponível, a curva de CO₂ expirado. O valor ao fim da expiração é o EtCO₂.',
     '<b>Proteção</b> depende da capacidade de manter a via aberta, engolir e eliminar secreções. Observe tosse, deglutição e nível de consciência. Mesmo um tubo com balonete não elimina o risco de aspiração.',
     '<h3>O que muda na criança?</h3>',
     'A língua ocupa mais espaço na boca e a cabeça relativamente grande pode fletir o pescoço quando a criança está deitada. A reserva de oxigênio é pequena em relação ao consumo. Durante a apneia, a saturação pode cair rapidamente e surgir bradicardia.',
     'Na sequência rápida de intubação (SRI), a equipe prepara a via aérea, induz inconsciência e usa bloqueio neuromuscular para facilitar a passagem do tubo. O estudo segue uma ordem. Na sala, a equipe mantém oxigenação, ventilação e monitorização enquanto prepara as etapas seguintes.',
     recall('Se a SpO₂ subir com O₂, a criança já ventila bem?','Não necessariamente. Com suplemento de O₂, a saturação pode parecer adequada enquanto o CO₂ se acumula. Reavalie expansão, ritmo, entrada de ar e consciência.'),
     reading(4,12,13)],
    ['Quando indicar IOT?',flow([['lungs','Oxigena?'],['monitor','Ventila?'],['steth','Protege?']]),
     'Peça ajuda e reconheça ameaças imediatas. Se a respiração for ausente ou ineficaz, abra a via aérea e inicie suporte ventilatório com bolsa, máscara e O₂ sem esperar a conclusão do exame.',
     '<h3>Comece pela avaliação ABCDE</h3>',
     steps([
       ['A · Via aérea','Procure passagem de ar, fala ou choro, roncos, estridor e secreções. Observe se a criança consegue manter a via aberta.'],
       ['B · Respiração','Conte a frequência e avalie expansão, simetria, esforço, entrada de ar e SpO₂. Uma criança exausta pode fazer menos esforço apesar de estar pior.'],
       ['C · Circulação','Verifique pulso, perfusão e pressão arterial. A indução e a ventilação com pressão positiva podem precipitar colapso circulatório.'],
       ['D · Estado neurológico','Avalie a resposta à voz e ao estímulo, a evolução da consciência e causas reversíveis, como hipoglicemia.'],
       ['E · Exposição','Busque trauma, sinais de alergia, queimaduras e pistas da causa. Evite perda de calor.']
     ]),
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
     'Antecipe a deterioração. Edema progressivo, queimadura inalatória ou obstrução alta podem tornar a abordagem tardia mais difícil. Acione equipe especializada cedo. Em obstrução crítica, evite agitar a criança ou retirar a ventilação espontânea sem uma estratégia de resgate.',
     pearl('Justifique a decisão','Relate o achado, a função comprometida ou preservada, a resposta ao suporte e o que exigirá mudar o plano. Reavalie continuamente, inclusive se decidir adiar a IOT.'),
     reading(7,12,13)],
    ['Equipe e oxigenação',flow([['team','Planejar'],['lungs','Oxigenar'],['monitor','Otimizar']]),
     'Enquanto alguém sustenta a respiração, o líder identifica o operador mais experiente, quem o auxilia, quem prepara e administra fármacos e quem acompanha monitor e tempo. Cada profissional repete a tarefa recebida e avisa quando a conclui.',
     '<h3>Antecipe a via aérea difícil</h3>',
     'Pergunte sobre intubações anteriores, síndromes e cirurgias. Dificuldade anatômica pode impedir visualizar a glote ou ventilar com máscara. Dificuldade fisiológica ocorre quando a criança pode não tolerar apneia ou indução, mesmo com anatomia favorável.',
     clinicalTable('Rastreio de dificuldade da via aérea',['Letra','O que investigar'],[
       ['A','Anomalias congênitas ou adquiridas, como queimaduras e trauma.'],
       ['B','Boca, abertura, língua, dentição e mandíbula.'],
       ['C','Coluna cervical, mobilidade e articulação temporomandibular.'],
       ['D','Disfagia ou disfonia.'],['E','Estridor ou estenose.']
     ],'Adaptado de '+sourceLink(4,'Lima et al., SBA, 2024, tabela 5')+'. Este mnemônico tem foco anatômico e complementa o ABCDE da emergência.'),
     'Combine antes de iniciar quem assume se a primeira tentativa falhar, como voltar à bolsa e máscara e qual dispositivo supraglótico usar. Se a dificuldade for prevista, envolva anestesiologia e a equipe de via aérea difícil. Pode ser necessário preservar a respiração espontânea e escolher outra técnica.',
     '<h3>Posicione e pré-oxigene</h3>',
     steps([
       ['Alinhe a via aérea','No lactente, mantenha posição neutra e considere apoio sob os ombros se o occipício empurrar o queixo contra o tórax. Na criança maior, uma leve elevação da cabeça pode ajudar. Evite hiperextensão. Se houver suspeita de trauma cervical, mantenha alinhamento e faça tração da mandíbula com estabilização.'],
       ['Remova obstáculos','Aspire secreções visíveis quando necessário. Eleve a mandíbula. Se inconsciente e sem reflexo de vômito, uma cânula orofaríngea de tamanho adequado pode ajudar.'],
       ['Aumente a reserva de O₂','Ofereça oxigênio em alta concentração por interface bem ajustada antes da indução. Se a ventilação for ineficaz, assista com bolsa e máscara. O₂ isolado não elimina CO₂.'],
       ['Ventile a duas pessoas','Uma pessoa veda a máscara com as duas mãos e mantém a mandíbula elevada. A outra comprime a bolsa apenas até obter elevação suave do tórax. Se não houver expansão, reveja a vedação, a posição, as secreções, o circuito e a necessidade de resgate. Evite pressão e frequência excessivas.'],
       ['Reavalie a circulação','Monitore frequência cardíaca, SpO₂ e pressão arterial. Confirme acesso e trate choque em paralelo. Antecipe necessidade de suporte hemodinâmico com a equipe.']
     ]),reading(4,7,12,13)],
    ['Conferência do kit',flow([['kit','Separar'],['steth','Testar'],['team','Confirmar']]),
     'Organize o material por função. Alguns itens ficam na bandeja e outros, como o monitor e o ventilador, ficam à beira do leito. Peça que o responsável demonstre o funcionamento de cada conjunto antes da indução.',
     clinicalTable('Material para intubação e resgate',['O que separar','O que verificar'],airwayKit.groups.map(([label,check])=>[label,check]),
       'Lista didática adaptada de '+sourceLink(13,'Royal Children’s Hospital')+', '+sourceLink(24,'UCSF, p. 2')+' e '+sourceLink(4,'SBA')+'. Ajuste ao dispositivo e ao protocolo da unidade.'),
     '<h3>Conferência em voz alta</h3>',
     'Use proteção individual adequada. Confirme identificação, peso, alergias, acesso e apoio especializado. O líder pergunta por cada função e aguarda uma resposta concreta. Por exemplo, “Aspiração pronta?” deve receber uma confirmação como “Sonda conectada e sucção testada”.',
     'Confirme ainda como pedir ajuda avançada e onde está o material de via aérea difícil. Se algo falhar, comunique a pendência e providencie substituição enquanto a equipe mantém o suporte.',
     recall('Como treinar sem olhar a tabela?','Cubra a lista e reconstrua os conjuntos na sequência em que precisaria deles. Explique como oxigenar, aspirar, visualizar, passar, confirmar e fixar o tubo. Depois acrescente resgate, medicamentos e ventilação de manutenção.')],

    ['Tipo e calibre do tubo','<div class="tubePair"><div>'+instrument('with')+'Com balonete</div><div>'+instrument('without')+'Sem balonete</div></div>',
     '<h3>1. Escolha o tipo</h3>',
     'Em uma emergência, a via oral costuma ser preferida. Em lactentes fora do período neonatal e crianças, diretrizes atuais favorecem o tubo com balonete de baixa pressão. A ANZCOR especifica lactentes com mais de 28 dias e mais de 3 kg. Confirme as restrições de idade, peso e tamanho da marca disponível.',
     'O <b>balonete</b> ou cuff fica próximo à ponta. Um canal o liga ao balão piloto externo. Ao insuflar, a equipe reduz o escape de ar ao redor do tubo. Isso facilita a ventilação quando os pulmões estão pouco complacentes. Pressão excessiva pode lesar a mucosa. Use manômetro e o limite do fabricante.',
     'O tubo <b>sem balonete</b> depende do ajuste entre a parede do tubo e a via aérea. É uma alternativa quando o modelo com cuff adequado não está disponível ou quando o especialista o seleciona pela anatomia. Vazamento importante pode comprometer a ventilação e exigir troca.',
     '<h3>2. Estime o diâmetro interno</h3>',
     'A numeração representa o diâmetro interno em milímetros (mm). O diâmetro externo pode variar entre fabricantes para o mesmo número. Use tabela específica do produto, fita pediátrica ou protocolo local e separe reservas.',
     clinicalTable('Estimativa inicial do diâmetro interno',['Idade após período neonatal','Com cuff','Sem cuff'],[
       ['Até 6 meses','3,0 mm','3,5 mm'],
       ['7 a 12 meses','3,0 mm','4,0 mm'],
       ['Mais de 12 meses até 2 anos','3,5 mm','Idade em anos ÷ 4 + 4 mm'],
       ['Acima de 2 anos','Idade em anos ÷ 4 + 3,5 mm','Idade em anos ÷ 4 + 4 mm']
     ],'Adaptação de '+sourceLink(15,'ANZCOR, diretriz 12.2')+'. Os valores são estimativas iniciais. Respeite as condições de peso e idade e a tabela de cada modelo.'),
     'Aos 4 anos, a estimativa com cuff é 4 ÷ 4 + 3,5 = <b>4,5 mm</b>. Separe também 4,0 e 5,0 mm. Se a conta cair entre dois calibres, confira o tamanho comercial na tabela local e tenha o adjacente à mão.',
     '<h3>3. Antecipe a profundidade e verifique o ajuste</h3>',
     'Para a via oral acima de 1 ano, a ANZCOR estima a profundidade em centímetros no centro dos dentes ou gengivas por <b>idade em anos ÷ 2 + 12</b>. Aos 4 anos, são 14 cm. Confira a referência anatômica usada. A marca no lábio pode diferir da marca no dente.',
     'Antes de passar, teste o cuff e desinsufle-o. Não force o tubo contra resistência. Reavalie alinhamento e visão, reoxigene e considere um tubo 0,5 mm menor. Se houver escape após inserir, verifique posição, conexões e integridade do cuff antes de discutir troca. Não compense o vazamento com pressão excessiva.',
     recall('O que significam 4,5 mm e 14 cm?','O primeiro é o diâmetro interno. O segundo estima a profundidade oral no exemplo. A capnografia confirma ventilação traqueal e a avaliação bilateral e a imagem ajudam a checar profundidade.'),
     reading(15,12,13)],
    ['Escolha da lâmina',flow([['scope','Modelo'],['person','Porte'],['steth','Teste']]),
     'O laringoscópio tem um cabo e uma lâmina iluminada. A lâmina desloca a língua e ajuda a expor a glote. Na laringoscopia direta, o operador olha pela boca. Na videolaringoscopia, a câmera mostra a região em uma tela. Escolha um sistema que a equipe domine e tenha uma alternativa testada.',
     '<div class="atlas">'+
       clinicalImage('macintosh.jpg','Lâminas Macintosh de vários tamanhos','Macintosh · curva','A ponta se apoia na valécula. Observe o arco da lâmina.','Macintosh_Blades.jpg','Sasata, 2010','by')+
       clinicalImage('miller.png','Lâminas Miller e cabos de laringoscópio','Miller · reta','A ponta eleva diretamente a epiglote. Compare o perfil com a curva.','Laryngoscope-Miller.JPG','DiverDave, 2010','by-sa')+'</div>',
     '<h3>Primeiro escolha o formato</h3>',
     'A <b>Miller</b> é reta e eleva a epiglote diretamente. Pode facilitar a exposição quando a epiglote é longa e móvel e há pouco espaço para deslocar a língua. A SBA descreve vantagens em crianças de até 2 anos.',
     'A <b>Macintosh</b> é curva e eleva a epiglote indiretamente por tração na valécula. É comum em crianças maiores. Entre 1 e 2 anos, a experiência da equipe e a anatomia pesam na decisão. O Royal Children’s Hospital descreve a curva como opção a partir de mais de 1 ano.',
     '<h3>Depois estime o comprimento</h3>',
     clinicalTable('Pontos de partida para lâminas convencionais',['Porte aproximado','Opções para conferir'],[
       ['Lactente até 1 ano','Miller 1 é frequente. A tabela da UCSF inclui 0 e 1 conforme o porte.'],
       ['Criança pequena em transição','Compare a reta e a curva conforme porte, abertura oral, epiglote e experiência. Deixe um tamanho alternativo.'],
       ['Criança de 2 a 12 anos','Miller 2 ou Macintosh 2 são referências iniciais. O porte pode exigir outro tamanho.'],
       ['Adolescente de porte maior','Macintosh 3 é uma referência a partir de cerca de 12 anos.']
     ],'Síntese de '+sourceLink(24,'UCSF, tabela de lâminas, p. 2')+', '+sourceLink(7,'RCH')+' e '+sourceLink(4,'SBA')+'. A numeração não é intercambiável entre todos os aparelhos.'),
     'Uma lâmina curta demais pode não alcançar a estrutura desejada. Uma longa, introduzida em excesso, pode ultrapassar o marco e ocultar a glote. Reidentifique a epiglote e reveja a posição antes de trocar o tamanho. Lâminas hiperanguladas requerem técnica e guia próprios.',
     pearl('Antes de entregar o aparelho','Confirme trava, iluminação, alimentação, imagem e compatibilidade do conjunto. Combine quem trocará o dispositivo se a visão for inadequada.')],
    inductionLesson(),
    ['Laringoscopia e passagem',airway({study:true}),
     'Confirme que há condições de intubação, oxigenação adequada e uma pessoa acompanhando o monitor. O desenho mostra a vista da cabeceira. Identifique a epiglote e as pregas vocais antes de tentar passar o tubo.',
     clinicalImage('glote.jpg','Gravura da glote aberta entre as pregas vocais','Vista laringoscópica da glote','Procure a epiglote (e), as pregas vocais verdadeiras (ti) e a abertura glótica (o). A gravura ilustra anatomia geral, sem escala pediátrica.','EB1911_Voice_-_Laryngoscopic_View_of_the_Glottis.jpg','Mandl, Encyclopædia Britannica, 11ª ed., 1911, v. 28, p. 173, fig. 4'),
     '<h3>Sequência com lâmina convencional</h3>',
     steps([
       ['Exponha a orofaringe','Posicione-se à cabeceira. Segure o laringoscópio com a mão esquerda e abra a boca com a direita. Proteja os lábios e os dentes. Com a Macintosh, entre pelo lado direito da boca e desloque a língua à esquerda.'],
       ['Identifique a epiglote','Progrida sob visão. Com a curva, leve a ponta à valécula. Com a reta, posicione-a sob a borda da epiglote para levantá-la diretamente.'],
       ['Exponha a glote','Eleve o conjunto para cima e à frente, sem apoiar nos incisivos. Peça aspiração se secreções atrapalharem. Procure a abertura entre as pregas vocais.'],
       ['Passe sob visão','Introduza o tubo com a mão direita pelo lado da boca sem encobrir a visão. Observe a ponta cruzar as pregas. Estabilize o tubo enquanto o assistente retira o guia. Avance conforme a marca do modelo, mantendo o cuff além das pregas.'],
       ['Estabilize e ventile','Mantenha o tubo seguro ao retirar a lâmina. Insufle o balonete apenas até vedar, confira a pressão e conecte imediatamente a capnografia e a ventilação. Comece a confirmação.']
     ]),
     '<h3>Se a tentativa falhar</h3>',
     pearl('Interrompa diante de dessaturação ou bradicardia','Anuncie a falha, retire a lâmina e restabeleça a oxigenação com bolsa e máscara ou dispositivo supraglótico. Sem visão adequada, não avance às cegas.'),
     'Chame ajuda adicional. Antes de outra tentativa, recupere a oxigenação e mude algo concreto, como posição, aspiração, lâmina, técnica ou operador. Limite as tentativas conforme o protocolo. Se não consegue intubar nem oxigenar, declare a emergência e acione imediatamente a via de resgate especializada da instituição.',
     reading(7,4,12,13)],
    ['Confirmar e fixar',`<svg viewBox="0 0 400 98"><path d="M4 76h30l7-50 77-5 2 55h61l7-50 77-5 2 55h60l7-50 62-5" fill="none" stroke="#f6d87a" stroke-width="3"/><text x="140" y="48" fill="#fff" font-size="12">CO₂</text></svg>`,
     '<h3>1. O tubo está na traqueia?</h3>',
     'Observe a passagem pelas pregas e procure uma curva persistente de CO₂ expirado em ventilações sucessivas. A capnografia mostra o CO₂ ao longo do tempo. A curva sobe na expiração e volta à linha de base na inspiração. Expansão isolada, embaçamento do tubo e SpO₂ ainda normal podem enganar.',
     'Se não houver curva sustentada, considere intubação esofágica até esclarecer. Reavalie imediatamente a posição, o circuito, o sensor e a perfusão. Se a posição continuar incerta, retire o tubo e reoxigene.',
     '<h3>2. A profundidade está adequada?</h3>',
     'Compare a expansão direita e esquerda. Ausculte os dois campos pulmonares, inclusive axilas, e o epigástrio. Uma curva presente com redução unilateral da entrada de ar pode indicar intubação seletiva. Peça revisão da profundidade, considere também obstrução e pneumotórax e reconfirme após qualquer ajuste.',
     '<h3>3. O tubo está seguro?</h3>',
     'Registre calibre, profundidade e ponto de referência. Meça a pressão do cuff e fixe o tubo sem deslocá-lo. Reconfirme ventilação, curva e simetria com a cabeça em posição neutra e após cada mobilização. Solicite radiografia assim que viável para avaliar profundidade. Mantenha analgesia e sedação durante todo o processo.',
     reading(13,15,12)],
    maintenanceLesson(),
    ['Prática supervisionada',flow([['team','Demonstrar'],['scope','Praticar'],['guide','Rever']]),
     'Treine em manequim pediátrico com observação direta. Antes de começar, combine com o instrutor quem interrompe a tentativa e quais sinais exigem resgate. Pratique primeiro cada habilidade isolada e depois uma sequência completa.',
     steps([
       ['Explique a indicação','Descreva a função ameaçada, o que já tentou e quando manteria suporte sem IOT.'],
       ['Demonstre a ventilação antes da laringoscopia','Mostre vedação, elevação torácica suave e correção de uma fuga. Demonstre como pedir o supraglótico.'],
       ['Prepare o ambiente','Monte o kit sem consulta e compare com a lista. Justifique tubo, reservas, profundidade e lâmina. Teste aspiração e fonte de luz.'],
       ['Leia a ordem em voz alta','Identifique o indutor e o bloqueador. Calcule massa e volume em separado, faça a conferência inversa e indique como manter a sedoanalgesia.'],
       ['Realize a passagem sob supervisão','Identifique os marcos em voz alta. Faça também uma tentativa com visão ruim em que sua tarefa é interromper e reoxigenar.'],
       ['Confirme e entregue o cuidado','Interprete a curva, ausculte, fixe e repita as verificações. Comunique a marca, os fármacos, as intercorrências e o plano de vigilância.']
     ]),
     pearl('Revisão com o instrutor','Peça que descreva o que observou e uma habilidade que precisa de repetição. Treine novamente até demonstrar o desempenho esperado. A leitura e a simulação digital, por si sós, não habilitam à execução independente.')],
    ['Fontes e limites',flow([['guide','Referências'],['team','Supervisão'],['steth','Prática']]),
     'Material educacional para estudo e simulação, sujeito a revisão clínica e farmacêutica. Aplique o protocolo pediátrico vigente no serviço e a bula do produto disponível. As referências têm populações, objetivos e recomendações diferentes.',
     '<h3>Avaliação, técnica e equipamentos</h3>',reading(4,12,13,7,15,24,14,16),
     '<h3>Fármacos e segurança</h3>',reading(25,5,23,2,26,6,8,9,1,3),
     '<h3>Imagens</h3>',reading(20,21,22)]
  ];
}

function doseExample(index,kg,open=false){
    const p=practiceOrders[index];
    return '<details'+(open?' open':'')+'><summary>'+p.name+' · '+kg+' kg · '+decimal(p.perKg)+' '+p.rateUnit+'</summary>'+
      '<p>'+(p.pump?'Seringa pronta':'Frasco')+' com '+p.strength*p.pack+' '+p.massUnit+' em '+p.pack+' mL. '+(p.pump?'A ordem é contínua. Preserve o tempo em todas as etapas.':'A ordem é para uma dose IV única.')+'</p>'+
      solutionSteps(p,kg)+'</details>';
}
function inductionLesson(){
  return ['Induzir e bloquear',flow([['weight','Calcular'],['meds','1º Indutor'],['clock','2º Bloqueador']]),
    pearl('Ordem da sequência rápida habitual','Prepare e confira todos os fármacos antes de administrar. Primeiro vem o indutor para produzir inconsciência. Depois vem o bloqueador neuromuscular. A equipe assegura analgesia e hipnose durante todo o bloqueio, inclusive após a passagem do tubo.'),
    'Esta sequência se refere à criança com pulso que precisa de indução e para quem a equipe escolheu a SRI. Se perder a respiração espontânea puder tornar impossível oxigenar, interrompa o planejamento convencional e discuta uma estratégia especializada.',
    '<h3>Antes de preparar as seringas</h3>',
    'Identifique peso, alergias, medicações recentes, perfusão, acesso e risco de broncoespasmo, hipercalemia ou doença neuromuscular. Planeje o que fazer se a pressão cair. Não existe uma combinação universalmente mais segura. A escolha depende da reserva cardiovascular, da doença e da capacidade de resgate.',
    '<h3>Adjuvantes, somente quando indicados</h3>',
    'O fentanil é um opioide analgésico que pode atenuar a resposta à laringoscopia em situações selecionadas. A equipe pondera hipotensão, depressão respiratória e rigidez torácica, especialmente com administração rápida. Ele não garante hipnose. A atropina reduz respostas vagais e pode provocar taquicardia. O Resuscitation Council UK não recomenda seu uso rotineiro antes da IOT. Nenhum dos dois constitui uma etapa obrigatória da SRI.',
    '<h3>1º · Escolha um indutor</h3>',
    'O indutor produz inconsciência. Alguns agentes também reduzem a dor. As doses abaixo reproduzem referências intravenosas (IV) de um protocolo hospitalar para ensino. Em instabilidade, doses habituais podem provocar hipotensão grave e precisam ser individualizadas.',
    clinicalTable('Opções de indução IV',['Agente e dose de referência','Quando considerar','Riscos e limites'],[
      ['Cetamina · 1 a 2 mg/kg (máx. 100 mg)','Produz dissociação e analgesia. A ação broncodilatadora pode favorecer a escolha no broncoespasmo.','Pode aumentar secreções, pressão e frequência cardíaca. Em choque prolongado pode causar hipotensão.'],
      ['Propofol · 1 a 2 mg/kg (máx. 100 mg)','Hipnótico de início rápido e curta duração, sem analgesia. Considerar com reserva circulatória adequada.','Pode causar apneia e hipotensão importante, sobretudo na hipovolemia.'],
      ['Etomidato · 0,3 mg/kg (máx. 30 mg)','Hipnótico com menor efeito circulatório imediato, sem analgesia. Avaliar alternativas e restrições locais.','Mioclonias e supressão de cortisol. Na sepse ou choque séptico pediátrico, a diretriz de 2026 sugere evitar.'],
      ['Midazolam · 0,1 a 0,2 mg/kg','Benzodiazepínico sedativo e amnésico, sem analgesia. Início mais lento limita o uso em SRI.','Depressão respiratória e hipotensão, sobretudo associado a opioide.']
    ],'Doses IV selecionadas de '+sourceLink(25,'Nationwide Children’s, p. 7')+'. Segurança e contexto em '+sourceLink(4,'SBA, tabela 7')+' e '+sourceLink(23,'Surviving Sepsis Campaign 2026')+' (recomendação condicional, evidência baixa). Confira limites por dose, idade e indicação no protocolo.'),
    '<h3>2º · Escolha o bloqueador</h3>',
    'O bloqueador paralisa a musculatura, inclusive a respiratória. A criança pode continuar consciente e sentir dor se receber apenas esse agente. Não interprete imobilidade como prova de sedação.',
    clinicalTable('Bloqueio neuromuscular IV',['Agente e dose de referência','Perfil','Riscos e limites'],[
      ['Rocurônio · 1,2 mg/kg (máx. 100 mg)','Não despolarizante, de início rápido nessa dose. É opção frequente na SRI.','O efeito pode durar mais que a indução. Há risco de paralisia residual e anafilaxia.'],
      ['Succinilcolina · 1 a 2 mg/kg','Despolarizante de início rápido e duração curta. Uso pediátrico restrito a situações selecionadas.','Bradicardia, hipercalemia grave, rabdomiólise e hipertermia maligna. Verifique contraindicações antes de escolher.'],
      ['Vecurônio · 0,1 mg/kg (máx. 10 mg)','Não despolarizante. O início mais lento limita sua utilidade quando a via aérea precisa ser obtida rapidamente.','Pode prolongar a paralisia e a dependência de ventilação.']
    ],'Referências IV de '+sourceLink(25,'Nationwide Children’s, p. 7')+'. Precauções em '+sourceLink(2,'DailyMed, succinilcolina')+' e '+sourceLink(26,'DailyMed, rocurônio')+'.'),
    'Evite succinilcolina em hipercalemia, miopatias conhecidas ou suspeitas, suscetibilidade à hipertermia maligna e, após a fase aguda, em grandes queimaduras ou desnervação extensa. A resposta aos demais bloqueadores também pode variar nas doenças neuromusculares.',
    pearl('Como comparar as fontes','O Royal Children’s Hospital adota cetamina e rocurônio como opções habituais de emergência. A SBA, em uma tabela de anestesia mais ampla, descreve 0,6 a 1,2 mg/kg IV de rocurônio. A bula norte-americana consultada não recomenda SRI pediátrica com o produto, embora protocolos hospitalares descrevam esse uso. Verifique a bula local, a indicação e a orientação do responsável. Não combine faixas de protocolos diferentes.'),
    '<h3>Cálculo de doses antes da administração</h3>',
    'Confirme o peso em kg, a via, a dose por kg e o máximo permitido. Se o peso não estiver disponível, procure informação confiável do responsável ou ferramenta pediátrica baseada em comprimento. Em obesidade, confirme o peso de referência específico do fármaco.',
    steps([
      ['Leia a apresentação','Divida a massa total pelo volume total do frasco para obter mg/mL ou µg/mL. Se já estiver expressa por mL, não divida novamente.'],
      ['Calcule a massa','Multiplique a dose por kg pelo peso adotado. Compare o resultado ao teto da ordem antes de calcular o volume.'],
      ['Converta para mL','Divida a massa pela concentração na mesma unidade. Por exemplo, mg divididos por mg/mL resultam em mL.'],
      ['Faça a prova real','Multiplique o volume pela concentração e divida pelo peso. Compare com a ordem, considerando eventual limite máximo. Peça conferência independente.']
    ]),
    '<div class="takeaway"><b>1 mg = 1.000 µg</b>Para passar de mg a µg, multiplique por 1.000. No sentido inverso, divida por 1.000. Uma seringa com 0,5 mg em 50 mL contém 500 µg em 50 mL, ou 10 µg/mL.</div>',
    'Se houver um limite, aplique-o antes de converter para volume. Em um exemplo puramente aritmético, uma ordem de 2 mg/kg para 30 kg daria 60 mg. Se o teto individual dessa ordem for 50 mg e o rótulo indicar 10 mg/mL, a conta será 50 ÷ 10 = 5 mL. Esse teto hipotético não se aplica às tabelas acima.',
    'Exemplos independentes com rótulos didáticos. O objetivo é conferir uma ordem já definida. Não combine os indutores mostrados abaixo.',
    doseExample(0,16,true),doseExample(1,16,true),doseExample(4,26),
    'Mantenha a precisão nos cálculos intermediários. Ao final, verifique se a seringa permite medir o volume com precisão e siga a padronização do serviço. Se a quantidade não puder ser medida de forma segura, peça revisão da apresentação ou diluição pela equipe.',
    '<div class="takeaway"><b>Encontre o erro</b>Uma ordem pede 16 mg. O frasco contém 250 mg em 5 mL. Alguém sugere 3,2 mL. O volume está correto?</div>',
    '<details><summary>Conferir pela prova real</summary><p>3,2 mL × 50 mg/mL = 160 mg, dez vezes a massa da ordem. A divisão correta é 16 mg ÷ (50 mg/mL) = 0,32 mL.</p></details>',
    button('practiceInduction','Treinar cálculo de doses','order'),
    '<h3>Agora, em que ordem administrar?</h3>',
    steps([
      ['Pausa de segurança','Confirme pré-oxigenação, perfusão, acesso, aspiração e resgate. Leia em voz alta o nome, dose, unidade, via e volume de cada seringa. Separe e rotule o bloqueador. Deixe a sedoanalgesia de manutenção preparada.'],
      ['Indutor primeiro','O profissional responsável administra o agente de indução escolhido. Confirme que o acesso funciona e que a indução foi efetiva. Se houver dúvida sobre a entrega do indutor, resolva-a antes do bloqueio.'],
      ['Bloqueador em seguida','Com anestesia assegurada, administre o bloqueador selecionado conforme a sequência definida. Mantenha oxigenação, monitorização e ventilação suave quando necessária.'],
      ['Verifique condições para intubar','Considere tempo de início do agente, circulação, relaxamento e oxigenação. Só inicie laringoscopia com condições adequadas. Se houver deterioração, priorize recuperar a oxigenação e a circulação.']
    ]),
    recall('Por que preparar a manutenção antes da primeira seringa?','O indutor pode perder efeito enquanto a paralisia continua. A criança imobilizada não consegue demonstrar dor ou despertar por movimentos. Não espere a movimentação voltar para assegurar sedação e analgesia.'),
    reading(13,25,4,7,12,23,26,2)];
}
function maintenanceLesson(){
  return ['Cuidados pós-IOT',flow([['meds','Sedoanalgesia'],['vent','Ventilação'],['monitor','Reavaliar']]),
    'Enquanto o tubo é fixado, continue monitorando oxigenação, curva de CO₂, frequência cardíaca, pressão e perfusão. Uma pessoa assume a ventilação e outra assegura que o efeito da indução não termine sem analgesia e sedação adequadas.',
    '<h3>Analgesia e sedação contínuas</h3>',
    'Trate dor e desconforto separadamente. Fentanil oferece analgesia. Midazolam oferece sedação e amnésia, sem analgesia. A escolha, a combinação e a titulação exigem avaliação de dor, sedação, pressão arterial, ventilação e efeito residual dos agentes de indução.',
    clinicalTable('Exemplos de manutenção IV',['Agente','Faixa inicial na fonte (até 50 kg)','Rótulo didático'],[
      ['Fentanil','0,5 a 1 µg/kg/h','500 µg em 50 mL'],['Midazolam','0,05 a 0,1 mg/kg/h','50 mg em 50 mL']
    ],'Faixas de infusão de '+sourceLink(5,'Nationwide Children’s, p. 9')+'. As concentrações são fictícias. Não interprete uma taxa por hora como dose única.'),
    'Multiplique a taxa por kg pelo peso para encontrar a massa por hora. Divida pela concentração final na seringa, em unidade compatível, para obter mL/h. Confira a linha até o paciente, o modo contínuo e a vazão com outro profissional.',
    doseExample(2,16,true),doseExample(3,12),
    button('practicePump','Treinar cálculo de vazão','order'),
    '<h3>Ajuste a ventilação e reavalie</h3>',
    'O volume corrente é o ar fornecido em cada ciclo. A frequência indica quantos ciclos ocorrem por minuto. A pressão positiva ao fim da expiração (PEEP) ajuda a manter alvéolos abertos. A fração inspirada de oxigênio (FiO₂) controla a concentração de O₂ ofertada.',
    'Em crianças previamente saudáveis, uma referência inicial é volume corrente de 6 a 8 mL/kg de peso ideal, frequência na faixa normal baixa para a idade e PEEP de 5 cmH₂O. Ajuste com a equipe conforme doença, pressão, expansão, oxigenação e perfusão. Doença obstrutiva, lesão pulmonar e cardiopatias exigem individualização.',
    'Titule a FiO₂ segundo a meta clínica e evite hiperóxia. Acompanhe a tendência do EtCO₂ e compare com o CO₂ arterial na gasometria assim que possível. Verifique alarmes, pressões, volume expirado e sincronia.',
    '<h3>Se houver deterioração súbita</h3>',
    'Chame ajuda, reavalie via aérea e circulação e restabeleça a ventilação. Se houver suspeita de falha do ventilador, use bolsa com O₂ enquanto outro profissional verifica o sistema. O mnemônico DOPES ajuda a procurar causas em paralelo.',
    clinicalTable('DOPES',['Letra','O que verificar'],[
      ['D · Deslocamento','Reveja marca, capnografia e entrada de ar bilateral.'],
      ['O · Obstrução','Procure secreções, dobra do tubo ou obstrução do circuito.'],
      ['P · Pneumotórax','Avalie assimetria e comprometimento circulatório. Acione tratamento urgente se houver suspeita de pneumotórax hipertensivo.'],
      ['E · Equipamento','Verifique conexões, fonte de O₂, válvulas, circuito e ventilador.'],
      ['S · Outros fatores','Considere distensão gástrica, empilhamento de ciclos e sedação insuficiente.']
    ],'Adaptado de '+sourceLink(12,'Resuscitation Council UK, 2025')+'.'),
    '<h3>Transfira com segurança</h3>',
    'Registre o motivo da IOT, número de tentativas, dispositivos, profundidade, pressão do cuff, confirmação, medicações e horários. Informe à equipe que recebe a criança os parâmetros atuais, a resposta e o plano para complicações. Reavalie depois de toda troca de leito ou circuito.',
    reading(12,13,5)];
}
