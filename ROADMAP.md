# Roadmap do simulador de IOT pediátrica

A versão atual tem oito casos, dois modos de decisão, monitor dinâmico, cálculos, laringoscopia ilustrada, ventilador, guia com fluxograma, quiz, histórico e pontuação configurável. Os itens abaixo estão pendentes. A prioridade indica a ordem de trabalho proposta.

## P0 · Antes de usar em uma turma

- [ ] **Revisar os oito casos com especialistas.** Documentar por caso o diagnóstico funcional, as respostas aceitáveis, as alternativas de resgate e as razões para cada penalidade. Revisar especialmente a fraqueza neuromuscular e os cenários de hipoxemia.
- [ ] **Validar medicamentos com farmácia clínica.** Usar [a comparação das fontes](FONTES-DOSES.md), registrar apresentações brasileiras, formulações, limites, arredondamento e protocolo institucional. Aprovar uma planilha de resultados por peso conferida de forma independente.
- [ ] **Validar o banco e o fluxograma.** Revisar o gabarito e os critérios discursivos com dois docentes. Comparar os ramos de resgate com o fluxo institucional de via aérea difícil.
- [ ] **Executar testes reais de interface.** Em Edge, Chrome e Firefox no PC e em Android, concluir ao menos um caso de IOT com resgate e outro sem IOT. Conferir toques na valécula, teclado virtual, leitura do monitor, pausa, tempo esgotado e histórico após reabrir o arquivo.
- [ ] **Avaliar o modo digitado.** Coletar comandos de teste, incluindo negações, ambiguidades e erros de grafia. Uma ordem não compreendida deve permitir reformulação sem penalidade.

## P1 · Próxima versão de treinamento

- [ ] Permitir ao instrutor escolher um protocolo versionado e separar cálculo prescrito, seleção de agente e escolha da dose por kg. Aceitar alternativas justificadas e registrar a regra aplicada.
- [ ] Levar os exercícios de infusão ao pós-IOT das partidas após validação. Incluir concentrações finais locais, conferência da bomba, reavaliação e titulação por objetivos.
- [ ] Modelar tendências temporais de apneia, dessaturação e recuperação por caso. Comparar as curvas com cenários de referência acordados com o instrutor.
- [ ] Ampliar a via aérea com diferentes graus de exposição, técnica com lâmina reta e dispositivo supraglótico interativo. Diferenciar erro de identificação e falha de posicionamento.
- [ ] Adicionar exportação, restauração e exclusão seletiva do histórico, com teste de ida e volta. Separar resultados por versão dos critérios de pontuação.
- [ ] Automatizar testes de navegador em integração contínua, incluindo navegação por teclado e telas estreitas.

## P2 · Avaliação pedagógica e distribuição

- [ ] Pilotar com estudantes e docentes. Comparar acertos por competência antes e depois de repetir um cenário equivalente.
- [ ] Introduzir novos casos a partir das dificuldades observadas. Cada caso deve ter fontes, validação docente e teste automatizado.
- [ ] Avaliar hospedagem HTTPS com uso offline. Definir privacidade, retenção e recuperação de dados antes de oferecer contas ou sincronização.

A lista de [sugestões de produto](SUGESTOES.md) reúne hipóteses para testar. Não há data de lançamento comprometida.
