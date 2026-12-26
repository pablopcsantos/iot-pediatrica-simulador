'use strict';
// Each group is a tray label, a bedside check and a set of independent concepts.
// Match whole words, never the presence of a shared substring such as "tubo".
const airwayKit=(()=>{
  const groups=[
    ['Bolsa, máscara facial, O₂ e reservatório','Conecte o oxigênio, confira fluxo e válvula e teste a bolsa. Escolha máscara que vede nariz e boca sem cobrir os olhos.',[
      ['bolsa',/bolsa|ambu|bvm|reanimador|ressuscitador/],['máscara facial',/mascaras?(?: facial)?|bvm/],
      ['oxigênio',/oxigenio|o2/],['reservatório',/reservatorios?/]]],
    ['Aspirador e sondas de aspiração','Monte o sistema e teste a sucção. Prepare uma ponta rígida para a boca e sondas de calibre compatível com o tubo.',[
      ['aspiração',/aspirador|aspiracao|succao|vacuo/],['sondas',/sondas?|cateter(?:es)? de aspiracao|yankauer/]]],
    ['Laringoscópio com lâmina','Acople a lâmina, teste luz, bateria e, se houver, tela e câmera. Deixe uma alternativa acessível.',[
      ['laringoscópio',/(?:video ?)?laringoscopio|vl/]]],
    ['Tubos de reserva e guia','Confira o tubo escolhido e os calibres adjacentes, em geral 0,5 mm abaixo e acima. Se usar estilete, verifique se a ponta fica dentro do tubo.',[
      ['reservas de tubo',/(?:tubos?|tots?|calibres?|canulas?)(?: orotraqueais| endotraqueais| orotraqueal| endotraqueal)?(?: de)? (?:reservas?|adjacentes|extras?|maior e menor|menor e maior)|reservas? de (?:tubos?|tot)/],
      ['guia',/guias?|estiletes?|mandril|mandrim|fio guia/]]],
    ['Capnógrafo, monitor e estetoscópio','Conecte o sensor de CO₂ e confira a curva. Verifique eletrodos, oxímetro e manguito adequado. Use o estetoscópio na avaliação bilateral.',[
      ['capnografia',/capnografo|capnografia|capnograma|etco2/],['monitor',/monitor|monitorizacao|monitoramento|multiparametrico/],
      ['estetoscópio',/estetoscopio|esteto/]]],
    ['Supraglótico e cânula orofaríngea','Confira o dispositivo supraglótico pela faixa de peso do fabricante. Separe cânula orofaríngea adequada para ventilação por máscara quando indicada.',[
      ['supraglótico',/supraglotic[ao]s?|mascara laringea|i ?gel|dsg|lma/],
      ['cânula orofaríngea',/guedel|orofaringeas?|canula de mayo|opa/]]],
    ['Seringa, manômetro e fixação','Teste o balonete conforme o fabricante e esvazie antes de introduzir. Deixe o manômetro de cuff e as fitas ou o fixador à mão.',[
      ['seringa',/seringas?/],['manômetro',/manometro|cufometro|cuffometro/],['fixação',/fixacao|fixador|fitas?|esparadrapo|cadarco/]]],
    ['Acesso, medicamentos e ventilador','Confirme acesso pérvio, seringas rotuladas, fármacos de resgate e manutenção. Teste o ventilador, o circuito e os alarmes. Mantenha ventilação manual disponível.',[
      ['acesso',/acessos?|avp|intraosseo|venoclise/],['medicamentos',/drogas?|medicacoes|medicacao|medicamentos?|farmacos?|remedios?|indutor(?:es)? e bloqueador(?:es)?/],
      ['ventilador',/ventilador|respirador|ventilacao mecanica/]]]
  ];
  const extras=[
    ['Otoscópio e espéculos auriculares',/otoscopio|especulos? auriculares?/],
    ['Sonda vesical e coletor de urina',/sonda vesical|foley|coletor de urina/],
    ['Agulha para punção lombar',/puncao lombar|agulha espinhal/],
    ['Tala para imobilização de punho',/tala|imobilizacao de punho/],
    ['Oftalmoscópio para exame de fundo de olho',/oftalmoscopio|fundo de olho/]
  ];
  const names=groups.map(g=>g[0]),labels=names.concat(extras.map(e=>e[0]));
  const normalize=value=>String(value??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('₂','2').replace(/[^a-z0-9]+/g,' ').trim();
  const has=(s,re)=>new RegExp('\\b(?:'+re.source+')\\b').test(s);
  function shuffled(){
    const list=labels.map((_,i)=>i);
    for(let i=list.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [list[i],list[j]]=[list[j],list[i]];
    }
    return list;
  }
  function parse(fields){
    const b=normalize(fields.blade),c=normalize(fields.cuff);
    const curved=has(b,/macintosh|mac|curva|mcintosh/),straight=has(b,/miller|reta/);
    const blade=has(b,/sem|nao|exceto/)||curved===straight?'':curved?'mac':'miller';
    const cuff=/^(?:(?:tubo(?: orotraqueal| endotraqueal)?|tot) )?(?:(?:com|c) )?(?:cuff|balonete|balon|balao|cuffado|cuffed)$/.test(c)?'with':
      has(c,/sem|uncuffed|s cuff|s balonete/)?'without':'';
    const mm=String(fields.tube??'').trim().replace(/\s*mm$/i,'').replace(',','.');
    const tube=/^\d(?:\.\d{1,2})?$/.test(mm)?Number(mm):0;
    const raw=normalize(fields.list);
    const text=raw.replace(/\bmascaras? laringeas?\b/g,'supraglotico').replace(/\bsonda vesical\b/g,'foley');
    const missing=[],items=[];
    groups.forEach((g,i)=>{
      const absent=g[2].filter(([,re])=>!has(text,re));
      if(!absent.length)items.push(i);
      else missing.push(...absent.map(([label])=>label));
    });
    extras.forEach(([,re],i)=>{if(has(raw,re))items.push(names.length+i);});
    return {items,blade,cuff,tube,missing,ambiguous:has(raw,/sem|nao|exceto|dispenso|excluir|menos/)};
  }
  return {groups,names,labels,shuffled,parse};
})();
if(typeof module!=='undefined')module.exports=airwayKit;
