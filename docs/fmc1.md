# FMC 1: conteúdo e publicação

FMC 1 tem três unidades de 20 pontos. Cada ponto contém seis telas de estudo, um exemplo guiado em três momentos e dez questões comentadas. São 1.020 telas, 600 questões e 60 exemplos ao todo. As provas têm 20 questões cada e abrem após concluir os pontos 1–20, 21–40 e 41–60, respectivamente.

1. Representar e justificar: linguagem matemática, conjuntos e lógica introdutória, sistemas de numeração, representação computacional, demonstrações, indução e recursão.
2. Entender os números inteiros: divisibilidade, divisão euclidiana, MDC/MMC, primos, congruências, inversos e aplicações.
3. Contar e reconhecer padrões: princípios de contagem, permutações, combinações, inclusão-exclusão, gavetas e recorrências.

A divisão é uma proposta editorial do Trilbit. Os pontos 20, 40 e 60 são missões que integram os assuntos das unidades. A prática combina situações cotidianas, aplicações em TI, fórmulas legíveis, quadros de comparação e autocorreção. Questões sobre demonstrações verificam etapas e argumentos.

## Fonte e autoria

Consulte [FONTES.md](../conteudos/fmc/FONTES.md). Os textos, exemplos e exercícios são autorais, baseados no recorte indicado do Rosen, com complemento específico de representação computacional. O PDF do livro não é distribuído pelo aplicativo. Recomenda-se revisão pedagógica por docente antes de uso em turma.

Edite `scripts/autoria/fmc/roteiro-unidade-{1,2,3}.txt` para ajustar a trilha de 60 pontos. Os módulos anteriores em `scripts/autoria/fmc/unidade-{1,2,3}.mjs` fornecem questões de revisão e a base das referências. Para regenerar os materiais, execute os comandos abaixo.

```sh
npm run conteudo:gerar:fmc
npm run conteudo:validar:fmc
npm run test:fmc
```

O gerador atualiza os JSONs, o manifesto, a apostila, o leitor público e as verificações dos materiais. As provas ficam em `src/server/fmc-exam-rows.mjs`.

## Banco e implantação

Valide primeiro em PostgreSQL local. O build novo reconhece o catálogo ativo de 18 ou de 60 pontos. Implante o build novo antes de publicar o catálogo expandido. Para publicar o conteúdo no Supabase, use uma rede que alcance o banco e confirme o destino em `DATABASE_URL`.

```sh
npm run conteudo:publicar:fmc
```

Esta expansão usa as tabelas existentes. A implantação original de FMC 1 já inclui o campo `trail` nas tentativas. FMC e ME têm históricos separados por estudante, trilha e unidade. A versão e as questões de cada tentativa ficam salvas.

O publicador valida os 60 pontos antes de escrever, faz backup local e grava em transação. Se houver progresso no catálogo de 18 pontos, ele arquiva os pontos anteriores com os mesmos IDs, mantendo respostas, conclusões, XP, leituras e auxílios. O percurso de 60 pontos começa com progresso próprio. A republicação do mesmo material é idempotente. Backups ficam fora do Git.

## Validação local

```sh
npm run verify
npm run build
# Em outro terminal: npm start -- -p 3337
# PowerShell, antes de iniciar o servidor local de produção: $env:AUTH_TRUST_HOST='true'
$env:TRILBIT_TEST_URL='http://localhost:3337'
npm run test:fmc:http
npm run test:fmc:browser
npm run test:prova:http
```

Os testes HTTP e de navegador exigem banco e servidor locais, criam usuários temporários e removem esses usuários ao terminar. Publique o conteúdo de ME no banco de testes para a verificação de isolamento entre disciplinas. O leitor está em `/materiais/fmc/leitor.html`; o plano em `/aprender/fmc/plano`. O acesso às etapas usa o progresso normal, sem atalhos de teste.
