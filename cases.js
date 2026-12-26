'use strict';
// Vitals in order: HR, SpO2, RR, systolic, diastolic, ETCO2 (null = unavailable).
const cases = [
  {
    inducers:['ketamine'],pump:'fentanyl',
    inductionGoal:'Após a crise, a equipe selecionou um perfil dissociativo com analgesia. Acompanhe secreções e perfusão.',
    name:'Lucas', age:4, kg:16, title:'Crise convulsiva', level:'Intermediário',
    story:'Após uma crise prolongada, Lucas chega sonolento, com respiração superficial e pausas frequentes.',
    vitals:[142,88,8,94,58,null],
    exam:['Secreção em orofaringe. Tosse ineficaz.','Excursão mínima e pausas recorrentes, mesmo após abrir a via aérea.','Pulso presente. Perfusão preservada.','Não obedece a comandos. Crise cessou após benzodiazepínico. Glicemia normal.','Sem trauma aparente. Equipe investiga a causa.'],
    reason:'As pausas persistem e a tosse não protege a via aérea. Há necessidade de ventilação assistida prolongada, mesmo com melhora da saturação sob suporte.',
    event:'secretions'
  },
  {
    name:'Marina', age:6, kg:20, title:'Chiado no peito', level:'Básico',
    story:'Marina chega com tosse e chiado após dois dias de coriza. Está alerta e conversa em frases curtas.',
    vitals:[126,93,34,105,62,null],
    exam:['Fala e protege a via aérea.','Sibilos difusos, entrada de ar bilateral, esforço moderado sem exaustão.','Boa perfusão.','Alerta, interage com a mãe.','Asma conhecida, sem sinais de anafilaxia.'],
    care:'asthma', reason:'A ventilação está preservada e há resposta ao tratamento da asma. Continue a vigilância. Exaustão, alteração de consciência ou piora da entrada de ar exigem escalada.'
  },
  {
    inducers:['ketamine'],pump:'midazolam',
    inductionGoal:'Em pneumonia com reserva respiratória baixa, a meta do roteiro é indução dissociativa com analgesia. Reveja a hemodinâmica antes de induzir.',
    name:'Davi',age:2,kg:12,title:'Pneumonia grave',level:'Avançado',
    story:'Febre há quatro dias. Apesar de oxigênio em alta concentração, Davi está cada vez menos responsivo e o esforço respiratório diminuiu.',
    vitals:[165,84,13,90,53,null],
    exam:['Pouca resposta a secreções.','Crepitações bilaterais. Respiração irregular e exaustão após falha do suporte não invasivo.','Extremidades aquecidas, pulsos palpáveis.','Sonolento, reage ao estímulo. Glicemia normal.','Antibiótico já iniciado pela equipe.'],
    reason:'A queda do esforço com hipoxemia persistente indica exaustão. É preciso sustentar a ventilação e planejar suporte prolongado.',
    event:'disconnect', lung:true
  },
  {
    name:'Clara',age:4,kg:17,title:'Tosse noturna',level:'Básico',
    story:'Clara acordou rouca e com tosse metálica. Há um ruído inspiratório quando chora, que desaparece no colo do pai.',
    vitals:[115,97,25,99,61,null],
    exam:['Estridor apenas ao choro. Sem salivação excessiva.','Sem tiragens em repouso, boa entrada de ar.','Perfusão normal.','Alerta e consolável.','Aceita líquidos. Sem história de engasgo.'],
    care:'croup',reason:'Neste quadro leve de crupe, a criança está confortável em repouso. Evite agitação e reavalie estridor em repouso, fadiga e consciência.'
  },
  {
    inducers:['propofol'],pump:'fentanyl',specialist:true,
    inductionGoal:'Após estabilização e avaliação anestésica, o exercício solicita um hipnótico IV de ação breve, sem efeito analgésico. A equipe assegura analgesia e monitora a pressão.',
    name:'Miguel',age:8,kg:26,title:'Fraqueza progressiva',level:'Intermediário',
    story:'Miguel está internado com fraqueza ascendente. Agora não consegue eliminar secreções e tem dificuldade para terminar frases.',
    vitals:[123,91,10,107,63,null],
    exam:['Disfagia e tosse muito fraca.','Movimento paradoxal do tórax, retenção crescente de CO₂ confirmada na gasometria.','Pulso regular e perfusão adequada.','Acordado, flacidez progressiva.','Equipe de neurologia acompanha suspeita de doença neuromuscular aguda.'],
    reason:'A falência da bomba ventilatória e a disfunção bulbar exigem suporte prolongado. O bloqueio neuromuscular pode ter duração alterada e requer avaliação especializada.',
    event:'clear'
  },
  {
    name:'Bia',age:2,kg:12,title:'Crise em casa',level:'Básico',
    story:'Após uma crise breve já encerrada, Bia parece sonolenta. A família relata febre desde ontem.',
    vitals:[129,97,27,94,54,null],
    exam:['Tosse eficaz, sem acúmulo de secreções.','Movimentos regulares, boa entrada de ar.','Perfusão adequada.','Desperta ao chamado, melhora progressiva, glicemia normal.','Sem nova crise. Equipe avalia a causa da febre.'],
    care:'watch', reason:'A consciência melhora e a ventilação permanece eficaz. O antecedente de convulsão isoladamente não indica IOT. Mantenha observação e investigue a causa.'
  },
  {
    inducers:['ketamine'],pump:'midazolam',
    inductionGoal:'Após a submersão, o operador solicita um agente dissociativo com efeito broncodilatador. Mantenha aspiração e vigilância hemodinâmica.',
    name:'Rafael',age:6,kg:22,title:'Submersão',level:'Avançado',
    story:'Resgatado de uma piscina, Rafael mantém pulso, mas apresenta respiração irregular e hipoxemia apesar de oxigênio.',
    vitals:[136,82,9,100,61,null],
    exam:['Tosse ineficaz, secreção espumosa.','Estertores difusos e expansão torácica mínima.','Pulso central palpável. Perfusão preservada.','Reage à dor, sem recuperação da ventilação efetiva.','Sem indício de trauma. Equipe inicia aquecimento.'],
    reason:'Há falência respiratória e perda de proteção. Priorize ventilação imediata com bolsa e máscara enquanto a equipe prepara a via aérea definitiva.',
    event:'deep', lung:true
  },
  {
    inducers:['ketamine'],pump:'fentanyl',
    inductionGoal:'Após discussão com toxicologia, o exercício pede indução dissociativa sob supervisão. Reavalie depressão residual e efeito aditivo antes de qualquer manutenção.',
    name:'Nina',age:4,kg:15,title:'Sonolência súbita',level:'Avançado',
    story:'Após possível ingestão de sedativos, Nina evolui com pausas respiratórias. O suporte inicial não restabeleceu ventilação espontânea eficaz.',
    vitals:[112,87,7,92,58,null],
    exam:['Roncos e acúmulo de secreções.','Hipoventilação persistente mesmo após manobras de abertura.','Pulso presente, enchimento capilar normal.','Reage ao estímulo doloroso. Glicemia normal.','Centro de toxicologia acionado. Sem causa rapidamente reversível identificada.'],
    reason:'A depressão ventilatória persiste e a proteção é insuficiente. O suporte à ventilação não deve aguardar identificação do agente.',
    event:'blind'
  }
];
if(typeof module!=='undefined') module.exports=cases;
