# Graph Report - trilha-imd  (2026-12-03)

## Corpus Check
- Large corpus: 424 files · ~871,371 words. Semantic extraction will be expensive (many Claude tokens). Consider running on a subfolder.

## Incremental Update
- Changed files: 199 (178 structural, 21 semantic).
- Sensitive-file filter skipped `src/styles/tokens.css`.
- Two semantic nodes from retired README sections were removed after checking the current README.
- AST parser reported a syntax error in generated/prisma/index.d.ts (first error at line 39953). Extraction for this file may be partial.
- Graph health: 129 self-loops (3 in the changed extraction); zero missing, dangling, or collapsed edges in the merged graph.
- Changed extraction before merge: 415 dangling-endpoint edges, 116 edge pairs collapsed by the undirected graph.
- `graphify-out/` is in the Git working tree. Updated artifacts appear in `git status`.

## Summary
- 8898 nodes · 15641 edges · 360 communities (190 shown, 170 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 453 edges (avg confidence: 0.86)
- Token cost: unmeasured (agent usage unavailable).

## Graph Freshness
- Built from commit: `96097b75`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Prisma Client Model Types
- Prisma Library Type Definitions
- Prisma React Native Runtime
- Edge WASM Compiler Runtime
- Prisma Edge Runtime
- Browser Decimal API
- Prisma Library Decimal API
- Edge WASM Query Engine
- Prisma Library Runtime
- Prisma Edge ESM Runtime
- Dashboard, feedback e navegação
- Conteúdo e ações de aula
- Economia e regras do RPG
- Dashboard and Learning Catalog
- Coleções no compilador WASM
- React Native Query Validation
- WASM Compiler Query Validation
- Transações no compilador WASM
- Experiência interativa de aula
- Prisma Query Utilities
- Edge ESM Runtime Utilities
- Edge Collection Helpers
- Edge Query Validation
- Edge ESM Query Validation
- WASM Query Engine Bindings
- React Native Runtime Utilities
- React Native Collection Utilities
- Prisma Library Query Validation
- Edge WASM Compiler Runtime
- Edge Query Selection Helpers
- Learning and RPG Migrations
- Learning Content and Activities
- Edge Engine Runtime Helpers
- Prisma Library Error Helpers
- React Native Engine Transactions
- WASM Compiler String Utilities
- Browser Regression Harness
- Prisma Browser Runtime
- Erros do motor WASM
- Edge ESM Execution Helpers
- Prisma Client Public API
- Project Build and Tests
- Prisma Client Entry Points
- Administração e coleta analítica
- Prisma Library Transactions
- Prisma Library Runtime Dependencies
- React Native Runtime Helpers
- Edge WASM Transactions
- WASM Compiler Binary Utilities
- Edge WASM Serialization
- Utilitários do Prisma Library
- Edge ESM Query Helpers
- Seleção no Prisma React Native
- Utilitários do motor WASM
- Edge WASM String Utilities
- Edge WASM Request Utilities
- React Native Request Utilities
- Esquema de conteúdo pedagógico
- Prisma WASM Client Exports
- Edge Collection Utilities
- Prisma Edge Client Exports
- Prisma Edge ESM Runtime
- Conversões no Prisma Library
- React Native Request Handling
- Mathematics Sources and Assessment
- WASM Compiler Hashing Utilities
- Browser Prisma Null Types
- Rotinas do compilador WASM
- TypeScript Compiler Settings
- Edge Runtime String Utilities
- Roteadores e validação tRPC
- Contexto e transporte tRPC
- Prisma Browser Client Exports
- Edge ESM Tracing
- Erros no Prisma Edge ESM
- Edge Engine Tracing
- Prisma Library Engine Helpers
- Prisma Library Tracing Helpers
- Prisma Model Operations
- Prisma Model Client Types
- WASM Query Engine Glue
- Prisma Library Runtime
- Edge WASM Output Writer
- Rastreamento do motor WASM
- Project Package Metadata
- Prisma Account Delegate
- Achievement Definition Database Operations
- Prisma Achievement Progress Delegate
- Prisma Currency Transaction Delegate
- Inventory Item Database Operations
- Prisma Item Usage Delegate
- Prisma Learning Activity Delegate
- Learning Entry Database Operations
- Prisma Learning Progress Delegate
- Prisma Learning Trail Delegate
- Material Reading Database Operations
- Prisma Post Delegate
- Prisma RPG Event Delegate
- RPG Question State Operations
- Prisma RPG Wallet Delegate
- Prisma Session Delegate
- Shop Item Database Operations
- Prisma Study Day Delegate
- Prisma Trail Content Delegate
- Trail Point Database Operations
- Prisma User Achievement Delegate
- Prisma User Delegate
- Streak Protection Database Operations
- Prisma Verification Token Delegate
- Prisma Library Output Writer
- Elementary Content Generation
- Escrita no Prisma Edge
- Edge Runtime Request Handling
- Edge ESM String Utilities
- Edge ESM Output Writer
- Prisma SQL Driver Adapters
- Escrita no Prisma React Native
- Edge WASM Binary Writer
- Prisma Package Entry Points
- Rotas e entrega de provas
- Requisições no Prisma Edge ESM
- Project Package Dependencies
- Acervo de Matemática Elementar
- Interface e loja RPG
- Content Import and Learning
- Trilbit Visual System
- Progresso e dados de estudo
- Auditoria de cache e desempenho
- Conversões no compilador WASM
- Next.js and tRPC Integration
- Elementar Reader and Publication
- Global Audits and Reviews
- Prisma CommonJS Exports
- Prisma ESM Exports
- Publicação de conteúdo didático
- Prisma Tracing Span API
- RPG API Regression Tests
- Learning Integrity and Economy
- Lesson Lives and Recovery
- Exportações do pacote Prisma
- Banco e testes de provas
- Trigonometria e matrizes
- Prisma Extension Callback Lists
- Browser Regression Harness
- Geração de conteúdo FMC
- RPG Audits and Persistence
- Prisma Trail Point Client
- Cliente de proteção de sequência
- Funções do motor Prisma
- Prisma Null Value Types
- Prisma Engine Interface
- Development Tool Dependencies
- Essential Question Policy Tests
- Historical Unit One Teaching Notes
- Conjuntos e equações
- Browser Decimal Implementation
- Prisma Library Request Handler
- Edge WASM Buffer Allocation
- Learning Metrics and Achievements
- Polinômios e funções
- Prisma Runtime Client Exports
- Revisões do catálogo de aprendizado
- Product and Journey Contract
- Global Audits and Reviews
- Activity Lives HTTP Tests
- Elementary Unit One Curriculum
- Prisma Batch Error Types
- Operações de credenciais administrativas
- Learning API and Database
- Activity Lives and Assistance
- Learning Trail Overview
- Prisma Achievement Definition Client
- Prisma Achievement Progress Client
- Prisma Inventory Item Client
- Prisma Learning Activity Client
- Prisma Learning Progress Client
- Prisma Material Reading Client
- Prisma Question State Client
- Prisma User Achievement Client
- Prisma Promise Methods
- Prisma Trace Span Kinds
- Prisma SQL Template Type
- Prisma Tracing Helper API
- Affine and Quadratic Graphs
- Operações de métricas diárias
- Prisma Account Client
- Prisma Currency Transaction Client
- Prisma Item Usage Client
- Prisma Learning Entry Client
- Prisma Learning Trail Client
- Prisma Post Client Types
- Prisma RPG Event Client
- Prisma RPG Wallet Client
- Prisma Session Client Types
- Prisma Shop Item Client
- Prisma Study Day Client
- Prisma Trail Content Client
- Prisma Edge Package Exports
- Prisma Extension Package Exports
- Prisma Index Package Exports
- Prisma React Native Exports
- Prisma Binary Package Exports
- Prisma Edge Runtime Exports
- Operações de sessões analíticas
- Prisma Library Runtime Exports
- Prisma React Native Exports
- Prisma WASM Compiler Exports
- Operações de revisão do catálogo
- Prisma WASM Package Exports
- Prisma Trace State API
- Operações de tentativas de prova
- Prisma Context API
- Prisma Data Loader
- Prisma Metrics Client
- Prisma Trace Status Codes
- Prisma Typed SQL API
- Trail Field Illustration
- Exponential Growth and Decay
- Exponential and Logarithmic Inverses
- Ruffini Polynomial Division
- Right Triangle Trigonometric Ratios
- Cinema Debate Venn Diagram
- Desktop Lesson Inventory
- Exhausted Lives and Restart
- Desktop Elementary Trail Map
- Mobile Continuous Learning Map
- Offline Elementar Desktop Reader
- Desktop Unit Circle Reader
- Mobile Unit Circle Reader
- Mobile Final Mission Quiz
- Desktop Lesson Review
- Mobile Question Review
- Bito Shop and Assistance
- Mobile Bito Shop
- Automatic Answer Review
- Prisma Client Initialization Errors
- Prisma Rust Panic Errors
- Prisma Client Validation Errors
- Prisma Field Skip Type
- Bito Mascot Illustration
- Unit Circle Trigonometric Coordinates
- Half Open Interval
- Quadratic Function Maximum
- Sine and Cosine Waves
- Cartesian Product Ordered Pairs
- Piecewise Function Graph
- Function Domain and Codomain
- Even and Odd Symmetry
- Polynomial Sign Chart
- Tangent Domain and Asymptotes
- Currículo de FMC 1
- Desktop Matrix Invertibility Quiz
- Prisma AnyNull Type
- Prisma DbNull Type
- Prisma JSON Null Type
- Prisma Call Site Locations
- Decimal Compatible Value Type
- SQL Driver Error Capture
- Prisma Runtime Error Registry
- Prisma JSON Conversion Interface
- Coleções no Prisma React Native
- Prisma Extension Declaration
- Prisma DMMF Declaration
- Prisma Type Declaration
- Trilbit Typography Licenses
- Trilbit Typography Licenses
- Trilbit Typography Licenses
- Auth.js Route Handlers
- Life Item Type Definitions
- Maximum Activity Lives
- Documentação de provas ME
- Promessas do cliente Prisma
- Testes de matemática discreta
- Funções do compilador WASM
- Persistência de tentativas de prova
- Bito acenando e feliz
- Cliente de tentativas de prova
- Entradas do Prisma Browser
- Bito em dúvida e triste
- Símbolo animado do Trilbit
- Cliente de sessões analíticas
- Cliente de tokens de verificação
- Migração de tabelas analíticas
- Símbolo estático do Trilbit
- Migração de credenciais administrativas

## God Nodes (most connected - your core abstractions)
1. `Decimal` - 117 edges
2. `Decimal` - 117 edges
3. `./query_engine_bg.wasm?module` - 67 edges
4. `n()` - 56 edges
5. `a()` - 52 edges
6. `react` - 51 edges
7. `a()` - 50 edges
8. `a()` - 47 edges
9. `scripts` - 45 edges
10. `next` - 45 edges

## Surprising Connections (you probably didn't know these)
- `Roteiro de 18 módulos de FMC 1` --semantically_similar_to--> `Apostila de FMC 1`  [INFERRED] [semantically similar]
  public/materiais/fmc/leitor.html → conteudos/fmc/APOSTILA.md
- `Justify methods, state domains and verify original conditions` --semantically_similar_to--> `Verified materials, real study days and advance streak protection`  [INFERRED] [semantically similar]
  conteudos/elementar/unidade-1/anotacoes.md → docs/rpg-economia.md
- `Matemática Elementar` --conceptually_related_to--> `Apostila de Matemática Elementar`  [INFERRED]
  README.md → conteudos/elementar/APOSTILA-COMPLETA.md
- `Leitor claro, texto 18px/1.7 e Sora local nos títulos` --conceptually_related_to--> `Leitor independente offline e sem login`  [EXTRACTED]
  .impeccable/surfaces/elementar-60.md → public/materiais/elementar/index.html
- `Atividade perdida: interface móvel` --references--> `Recomeçar do início com cinco vidas`  [EXTRACTED]
  tests/artifacts/elementar-60/failed-mobile.png → docs/vidas-atividades.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Currículo em três unidades de vinte passos** — conteudos_elementar_unidade_1_readme_document, conteudos_elementar_unidade_2_readme_unidade_2, conteudos_elementar_unidade_3_readme_unidade_3, conteudos_elementar_readme_trilha_elementar [EXTRACTED 1.00]
- **Itens de reposição de vidas com teto cinco** — docs_vidas_atividades_gota_vida, docs_vidas_atividades_pocao_vida, docs_vidas_atividades_elixir_folego, docs_vidas_atividades_cinco_vidas [EXTRACTED 1.00]
- **Scoped ship verdicts preserve limits of capture and source review** — tests_global_finish_review_verdict_scope, tests_motion_finish_review_verdict_scope, tests_auto_answer_finish_review_evidence_limits, tests_rpg_finish_review_document [INFERRED 0.95]

## Communities (360 total, 170 thin omitted)

### Community 0 - "Prisma Client Model Types"
Cohesion: 0.00
Nodes (2678): Account, AccountAggregateArgs, AccountAvgAggregateInputType, AccountAvgAggregateOutputType, AccountAvgOrderByAggregateInput, AccountCountAggregateInputType, AccountCountAggregateOutputType, AccountCountArgs (+2670 more)

### Community 1 - "Prisma Library Type Definitions"
Cohesion: 0.01
Nodes (340): AccelerateEngineConfig, AccelerateExtensionFetch, AccelerateExtensionFetchDecorator, AccelerateUtils, Action, ActiveConnectorType, Aggregate, AllModelsToStringIndex (+332 more)

### Community 2 - "Prisma React Native Runtime"
Cohesion: 0.02
Nodes (61): An(), ap(), bo(), bs(), commitTransaction(), disconnect(), ep(), Et() (+53 more)

### Community 3 - "Edge WASM Compiler Runtime"
Cohesion: 0.02
Nodes (66): ac(), Ad(), Af(), Ai(), am(), apiKey(), Bd(), bi() (+58 more)

### Community 4 - "Prisma Edge Runtime"
Cohesion: 0.02
Nodes (56): addItem(), ao(), as(), bn(), bs(), bu(), Ci(), cs() (+48 more)

### Community 7 - "Edge WASM Query Engine"
Cohesion: 0.02
Nodes (54): addItem(), Ai(), as(), L(), Bi(), cn(), ct(), da() (+46 more)

### Community 8 - "Prisma Library Runtime"
Cohesion: 0.02
Nodes (58): Bc(), bf(), bi(), Bm(), Bo(), Bu(), Cm(), Co() (+50 more)

### Community 9 - "Prisma Edge ESM Runtime"
Cohesion: 0.03
Nodes (50): addItem(), bc(), bo(), d(), dr(), du(), ec(), es() (+42 more)

### Community 10 - "Dashboard, feedback e navegação"
Cohesion: 0.06
Nodes (42): @auth/prisma-adapter, next-auth, react-dom, AccountMenu(), ActionButton(), isGoogleAvatar(), nav, TrilbitLogo() (+34 more)

### Community 11 - "Conteúdo e ações de aula"
Cohesion: 0.07
Nodes (68): StageContent, emptyProgress, PublishedLesson(), milliseconds(), POST(), lifeItems, livesOf(), MAX_LIVES (+60 more)

### Community 12 - "Economia e regras do RPG"
Cohesion: 0.07
Nodes (62): failure(), GET(), input, POST(), levelRewardNames(), invalidateRpgHistory(), loadRpgHistory(), Snapshot (+54 more)

### Community 13 - "Dashboard and Learning Catalog"
Cohesion: 0.09
Nodes (49): MePlanPage(), metadata, stagesByTrail, FmcPlanPage(), metadata, StagePage(), AprenderPage(), drawings (+41 more)

### Community 14 - "Coleções no compilador WASM"
Cohesion: 0.17
Nodes (25): cc(), cf(), cn(), concat(), findField(), fr(), getAllQueryCallbacks(), getArgumentName() (+17 more)

### Community 15 - "React Native Query Validation"
Cohesion: 0.11
Nodes (53): ac(), addErrorMessage(), addSuggestion(), asObject(), bc(), _c(), cc(), dc() (+45 more)

### Community 16 - "WASM Compiler Query Validation"
Cohesion: 0.11
Nodes (53): addErrorMessage(), addField(), addSuggestion(), ap(), ar(), asObject(), bp(), Cp() (+45 more)

### Community 17 - "Transações no compilador WASM"
Cohesion: 0.06
Nodes (44): Kn(), nf(), _a(), aa(), constructor(), dc(), dispatchBatches(), dispatchEngineSpans() (+36 more)

### Community 18 - "Experiência interativa de aula"
Cohesion: 0.06
Nodes (62): next, react, AnswerAssessment, AnswerReaction(), AnswerResult(), applyLens(), LessonBag(), applyItem() (+54 more)

### Community 19 - "Prisma Query Utilities"
Cohesion: 0.07
Nodes (40): fe(), bl(), bn(), Ci(), ed(), fn(), fp(), Fs() (+32 more)

### Community 20 - "Edge ESM Runtime Utilities"
Cohesion: 0.07
Nodes (42): cn(), Da(), enabled(), Er(), eu(), Fl(), h(), hi() (+34 more)

### Community 21 - "Edge Collection Helpers"
Cohesion: 0.08
Nodes (33): Ba(), bi(), cn(), cr(), Da(), de(), ea(), Ei() (+25 more)

### Community 22 - "Edge Query Validation"
Cohesion: 0.09
Nodes (55): addErrorMessage(), addField(), addSuggestion(), ap(), asObject(), at(), Do(), ec() (+47 more)

### Community 23 - "Edge ESM Query Validation"
Cohesion: 0.09
Nodes (52): addErrorMessage(), addField(), addSuggestion(), asObject(), bu(), Do(), Fr(), fu() (+44 more)

### Community 24 - "WASM Query Engine Bindings"
Cohesion: 0.05
Nodes (22): ./query_engine_bg.wasm?module, ae(), ce(), E(), et(), ft(), g(), ge() (+14 more)

### Community 25 - "React Native Runtime Utilities"
Cohesion: 0.07
Nodes (16): a(), ar(), bi(), fromContent(), gl(), hn(), Je(), K() (+8 more)

### Community 26 - "React Native Collection Utilities"
Cohesion: 0.07
Nodes (42): st(), z(), An(), n(), ae(), ai(), be(), br() (+34 more)

### Community 27 - "Prisma Library Query Validation"
Cohesion: 0.14
Nodes (44): ad(), addErrorMessage(), addField(), addItem(), addSuggestion(), asObject(), bd(), cd() (+36 more)

### Community 28 - "Edge WASM Compiler Runtime"
Cohesion: 0.08
Nodes (38): bc(), bf(), commitTransaction(), convertProtocolErrorsToClientError(), ct(), execute(), Fd(), Fo() (+30 more)

### Community 29 - "Edge Query Selection Helpers"
Cohesion: 0.09
Nodes (39): bc(), be(), bo(), dc(), Ep(), Er(), fc(), findField() (+31 more)

### Community 30 - "Learning and RPG Migrations"
Cohesion: 0.09
Nodes (39): "Account", Account_provider_providerAccountId_key, "Post", Post_name_idx, "Session", Session_sessionToken_key, "User", User_email_key (+31 more)

### Community 31 - "Learning Content and Activities"
Cohesion: 0.12
Nodes (22): ActivityPanel(), ActivitySlots(), renderControls(), ContentBlocks(), ContentPanel(), Formula(), Association(), MultipleChoice() (+14 more)

### Community 32 - "Edge Engine Runtime Helpers"
Cohesion: 0.07
Nodes (15): a(), Ai(), Ga(), l(), Le(), re(), Ri(), $s() (+7 more)

### Community 33 - "Prisma Library Error Helpers"
Cohesion: 0.09
Nodes (42): ar(), Ea(), em(), eo(), Et(), findField(), ga(), getArgumentName() (+34 more)

### Community 34 - "React Native Engine Transactions"
Cohesion: 0.06
Nodes (43): applyPendingMigrations(), buildQueryError(), connect(), constructor(), consumeError(), deref(), dispatchBatches(), dispatchEngineSpans() (+35 more)

### Community 35 - "WASM Compiler String Utilities"
Cohesion: 0.08
Nodes (45): Ae(), alloc(), allocUnsafeSlow(), Au(), Bo(), br(), byteLength(), Cm() (+37 more)

### Community 36 - "Browser Regression Harness"
Cohesion: 0.13
Nodes (14): PrismaClient, openBrowser(), until(), db, students, db, db, consumables (+6 more)

### Community 37 - "Prisma Browser Runtime"
Cohesion: 0.07
Nodes (28): b(), be(), bn(), ce(), constructor(), De(), F(), Fn() (+20 more)

### Community 38 - "Erros do motor WASM"
Cohesion: 0.12
Nodes (57): addErrorMessage(), addField(), addSuggestion(), al(), asObject(), bl(), cl(), co() (+49 more)

### Community 39 - "Edge ESM Execution Helpers"
Cohesion: 0.09
Nodes (10): a(), bi(), Ei(), l(), Le(), ns(), S(), re() (+2 more)

### Community 41 - "Project Build and Tests"
Cohesion: 0.04
Nodes (45): scripts, build, check, check:unsafe, check:write, conteudo:gerar:elementar, conteudo:gerar:fmc, conteudo:importar (+37 more)

### Community 42 - "Prisma Client Entry Points"
Cohesion: 0.06
Nodes (7): config, fs, path, Prisma, {
  PrismaClientKnownRequestError,
  PrismaClientUnknownRequestError,
  PrismaClientRustPanicError,
  PrismaClientInitializationError,
  PrismaClientValidationError,
  getPrismaClient,
  sqltag,
  empty,
  join,
  raw,
  skip,
  Decimal,
  Debug,
  objectEnumValues,
  makeStrictEnum,
  Extensions,
  warnOnce,
  defineDmmfProperty,
  Public,
  getRuntime,
  createParam,
}, { warnEnvConflicts }, db

### Community 43 - "Administração e coleta analítica"
Cohesion: 0.05
Nodes (83): completeAdminSetup(), cookieOptions, enterAdmin(), leaveAdmin(), AdminSetup(), AdminSignIn(), LearningMetrics(), ranked() (+75 more)

### Community 44 - "Prisma Library Transactions"
Cohesion: 0.11
Nodes (32): Aa(), buildQueryError(), consumeError(), convertProtocolErrorsToClientError(), df(), dispatchBatches(), dr(), Ft() (+24 more)

### Community 45 - "Prisma Library Runtime Dependencies"
Cohesion: 0.09
Nodes (28): Zc(), an(), ap(), cl(), fl(), getCurrentBinaryTarget(), getURLAndAPIKey(), Gt() (+20 more)

### Community 46 - "React Native Runtime Helpers"
Cohesion: 0.10
Nodes (26): _e(), un(), Aa(), Ca(), Ce(), ci(), Da(), di() (+18 more)

### Community 47 - "Edge WASM Transactions"
Cohesion: 0.08
Nodes (39): wu(), Be(), buildQueryError(), consumeError(), convertProtocolErrorsToClientError(), Cu(), deref(), dispatchBatches() (+31 more)

### Community 48 - "WASM Compiler Binary Utilities"
Cohesion: 0.13
Nodes (31): addMarginSymbol(), afterNextNewline(), compare(), copy(), de(), ee(), getCurrentLineLength(), getPrintWidth() (+23 more)

### Community 49 - "Edge WASM Serialization"
Cohesion: 0.09
Nodes (37): C(), aa(), Ae(), byteLength(), enabled(), eo(), equals(), Er() (+29 more)

### Community 50 - "Utilitários do Prisma Library"
Cohesion: 0.08
Nodes (38): Af(), ai(), append(), dp(), e(), ec(), empty(), fromContent() (+30 more)

### Community 51 - "Edge ESM Query Helpers"
Cohesion: 0.11
Nodes (33): ac(), au(), be(), bn(), cc(), findField(), Ft(), getArgumentName() (+25 more)

### Community 52 - "Seleção no Prisma React Native"
Cohesion: 0.19
Nodes (19): De(), dr(), getArgumentName(), getArgumentPath(), getGlobalOmit(), _getName(), getSelectionPath(), ht() (+11 more)

### Community 53 - "Utilitários do motor WASM"
Cohesion: 0.07
Nodes (35): append(), at(), empty(), eu(), fn(), getAllClientExtensions(), getAllComputedFields(), getAllModelExtensions() (+27 more)

### Community 54 - "Edge WASM String Utilities"
Cohesion: 0.10
Nodes (28): Vl(), $l(), an(), ao(), au(), e(), getAllQueryCallbacks(), hr() (+20 more)

### Community 55 - "Edge WASM Request Utilities"
Cohesion: 0.10
Nodes (26): zl(), Sa(), dm(), et(), fm(), getAllClientExtensions(), getAllComputedFields(), getAllModelExtensions() (+18 more)

### Community 56 - "React Native Request Utilities"
Cohesion: 0.12
Nodes (20): as(), bp(), fs(), ge(), getAllClientExtensions(), getAllComputedFields(), getAllModelExtensions(), Gn() (+12 more)

### Community 57 - "Esquema de conteúdo pedagógico"
Cohesion: 0.07
Nodes (34): entryData(), importPoint(), main(), modes, savePoint(), types, activity, assembly (+26 more)

### Community 58 - "Prisma WASM Client Exports"
Cohesion: 0.07
Nodes (4): config, Prisma, PrismaClient, {
  PrismaClientKnownRequestError,
  PrismaClientUnknownRequestError,
  PrismaClientRustPanicError,
  PrismaClientInitializationError,
  PrismaClientValidationError,
  getPrismaClient,
  sqltag,
  empty,
  join,
  raw,
  skip,
  Decimal,
  Debug,
  objectEnumValues,
  makeStrictEnum,
  Extensions,
  warnOnce,
  defineDmmfProperty,
  Public,
  getRuntime,
  createParam,
}

### Community 59 - "Edge Collection Utilities"
Cohesion: 0.11
Nodes (24): br(), co(), d(), di(), enabled(), g(), h(), I() (+16 more)

### Community 60 - "Prisma Edge Client Exports"
Cohesion: 0.08
Nodes (4): config, Prisma, PrismaClient, {
  PrismaClientKnownRequestError,
  PrismaClientUnknownRequestError,
  PrismaClientRustPanicError,
  PrismaClientInitializationError,
  PrismaClientValidationError,
  getPrismaClient,
  sqltag,
  empty,
  join,
  raw,
  skip,
  Decimal,
  Debug,
  objectEnumValues,
  makeStrictEnum,
  Extensions,
  warnOnce,
  defineDmmfProperty,
  Public,
  getRuntime,
  createParam,
}

### Community 61 - "Prisma Edge ESM Runtime"
Cohesion: 0.12
Nodes (21): At(), Bt(), _c(), cs(), dc(), Ee(), fc(), getAllClientExtensions() (+13 more)

### Community 62 - "Conversões no Prisma Library"
Cohesion: 0.09
Nodes (29): yn(), Cn(), ba(), Cs(), Ds(), getOrCreate(), Hd(), hp() (+21 more)

### Community 63 - "React Native Request Handling"
Cohesion: 0.10
Nodes (25): Ba(), cp(), Do(), getOrCreate(), Hs(), ja(), jn(), ka() (+17 more)

### Community 64 - "Mathematics Sources and Assessment"
Cohesion: 0.09
Nodes (22): O1–O10 and D1–D2 mapped to prerequisite skills and trail points, Analysis of the 2025.2 P1 syllabus, exercise lists and assessment, IMD1001 Programa da Prova P1 — 2025.2, Assessed linear, quadratic and biquadratic equations and inequalities, Excluded identities, periodic decimals, formula derivations and modular equations, Assessed sets, real powers, Euler base and logarithms, IMD1001 Unit 1 assessment — 2025.2, D1 parameterized double root: a=2 and x=2 (+14 more)

### Community 65 - "WASM Compiler Hashing Utilities"
Cohesion: 0.13
Nodes (20): nt(), allocUnsafe(), Cd(), destroy(), digest(), digestInto(), ed(), finish() (+12 more)

### Community 66 - "Browser Prisma Null Types"
Cohesion: 0.10
Nodes (18): AnyNull, Args, Config, Constructor, DbNull, Exact, GetRuntimeOutput, Instance (+10 more)

### Community 67 - "Rotinas do compilador WASM"
Cohesion: 0.08
Nodes (37): append(), ba(), #c(), Ca(), connect(), disconnect(), e(), empty() (+29 more)

### Community 68 - "TypeScript Compiler Settings"
Cohesion: 0.08
Nodes (23): compilerOptions, allowJs, baseUrl, checkJs, esModuleInterop, incremental, isolatedModules, jsx (+15 more)

### Community 69 - "Edge Runtime String Utilities"
Cohesion: 0.11
Nodes (25): $c(), cc(), Ee(), getAllClientExtensions(), getAllComputedFields(), getAllModelExtensions(), getOrCreate(), gs() (+17 more)

### Community 70 - "Roteadores e validação tRPC"
Cohesion: 0.33
Nodes (8): zod, postRouter, createCallerFactory, createTRPCRouter, protectedProcedure, publicProcedure, t, timingMiddleware

### Community 71 - "Contexto e transporte tRPC"
Cohesion: 0.12
Nodes (15): config, @t3-oss/env-nextjs, @trpc/react-query, createContext(), handler(), env, AppRouter, createCaller (+7 more)

### Community 72 - "Prisma Browser Client Exports"
Cohesion: 0.09
Nodes (3): {
  Decimal,
  objectEnumValues,
  makeStrictEnum,
  Public,
  getRuntime,
  skip
}, Prisma, PrismaClient

### Community 73 - "Edge ESM Tracing"
Cohesion: 0.11
Nodes (22): append(), constructor(), dispatchEngineSpans(), e(), empty(), getActiveContext(), getAllBatchQueryCallbacks(), getGlobalTracingHelper() (+14 more)

### Community 74 - "Erros no Prisma Edge ESM"
Cohesion: 0.07
Nodes (34): Aa(), ai(), l(), ap(), ar(), Ca(), dispatchBatches(), En() (+26 more)

### Community 75 - "Edge Engine Tracing"
Cohesion: 0.12
Nodes (20): al(), append(), constructor(), dispatchEngineSpans(), e(), empty(), getActiveContext(), getAllBatchQueryCallbacks() (+12 more)

### Community 76 - "Prisma Library Engine Helpers"
Cohesion: 0.16
Nodes (19): am(), Fr(), getAllClientExtensions(), getAllComputedFields(), getAllModelExtensions(), he(), ja(), Lm() (+11 more)

### Community 77 - "Prisma Library Tracing Helpers"
Cohesion: 0.10
Nodes (21): constructor(), dispatchEngineSpans(), ff(), fi(), getActiveContext(), getAllBatchQueryCallbacks(), getGlobalTracingHelper(), _getNamespace() (+13 more)

### Community 78 - "Prisma Model Operations"
Cohesion: 0.10
Nodes (20): ModelAction, aggregate, aggregateRaw, count, create, createMany, createManyAndReturn, delete (+12 more)

### Community 81 - "Prisma Library Runtime"
Cohesion: 0.13
Nodes (17): A(), ca(), cp(), get(), Kl(), lp(), lt(), mp() (+9 more)

### Community 82 - "Edge WASM Output Writer"
Cohesion: 0.24
Nodes (17): ze(), addMarginSymbol(), afterNextNewline(), getCurrentLineLength(), getPrintWidth(), indent(), newLine(), setColor() (+9 more)

### Community 83 - "Rastreamento do motor WASM"
Cohesion: 0.07
Nodes (33): Bo(), br(), Ce(), constructor(), dispatchEngineSpans(), ds(), Fe(), fs() (+25 more)

### Community 84 - "Project Package Metadata"
Cohesion: 0.08
Nodes (23): ct3aMetadata, initVersion, name, postcss, overrides, next, packageManager, private (+15 more)

### Community 109 - "Prisma Library Output Writer"
Cohesion: 0.13
Nodes (26): Cr(), addMarginSymbol(), afterNextNewline(), eu(), getCurrentLineLength(), getPrintWidth(), handleAndLogRequestError(), handleRequestError() (+18 more)

### Community 110 - "Elementary Content Generation"
Cohesion: 0.13
Nodes (20): escapeXml(), generateFigures(), label(), plot(), svg(), studyPage(), roteiro(), rows (+12 more)

### Community 111 - "Escrita no Prisma Edge"
Cohesion: 0.08
Nodes (38): addMarginSymbol(), afterNextNewline(), bp(), dispatchBatches(), getCurrentLineLength(), getPrintWidth(), gl(), handleAndLogRequestError() (+30 more)

### Community 112 - "Edge Runtime Request Handling"
Cohesion: 0.15
Nodes (21): convertProtocolErrorsToClientError(), cp(), handleError(), Hr(), ip(), je(), json(), metrics() (+13 more)

### Community 113 - "Edge ESM String Utilities"
Cohesion: 0.20
Nodes (14): an(), ba(), de(), di(), Ea(), fi(), hc(), ln() (+6 more)

### Community 114 - "Edge ESM Output Writer"
Cohesion: 0.22
Nodes (17): addMarginSymbol(), afterNextNewline(), getCurrentLineLength(), getPrintWidth(), indent(), newLine(), setColor(), su() (+9 more)

### Community 115 - "Prisma SQL Driver Adapters"
Cohesion: 0.12
Nodes (7): AdapterInfo, DriverAdapterFactory, Queryable, SqlDriverAdapter, SqlDriverAdapterFactory, SqlQueryable, $transaction()

### Community 116 - "Escrita no Prisma React Native"
Cohesion: 0.11
Nodes (30): addField(), addItem(), addMarginSymbol(), afterNextNewline(), bn(), es(), getAllBatchQueryCallbacks(), getCurrentLineLength() (+22 more)

### Community 117 - "Edge WASM Binary Writer"
Cohesion: 0.29
Nodes (13): compare(), copy(), J(), K(), re(), readIntBE(), readIntLE(), readUIntBE() (+5 more)

### Community 118 - "Prisma Package Entry Points"
Cohesion: 0.13
Nodes (14): browser, imports, #main-entry-point, #wasm-engine-loader, main, default, name, sideEffects (+6 more)

### Community 119 - "Rotas e entrega de provas"
Cohesion: 0.07
Nodes (33): ExamPage(), metadata, Page(), POST(), metadata, Page(), POST(), metadata (+25 more)

### Community 120 - "Requisições no Prisma Edge ESM"
Cohesion: 0.09
Nodes (29): convertProtocolErrorsToClientError(), ep(), Fa(), getURLAndAPIKey(), handleError(), He(), ht(), isPreviewFeatureOn() (+21 more)

### Community 121 - "Project Package Dependencies"
Cohesion: 0.12
Nodes (17): dependencies, @auth/prisma-adapter, next, next-auth, pg, @prisma/adapter-pg, @prisma/client, react (+9 more)

### Community 122 - "Acervo de Matemática Elementar"
Cohesion: 0.13
Nodes (18): Apostila de Matemática Elementar, Exclusões curriculares de 2025.2, Matriz de cobertura curricular P1/P2/P3, Acervo IMD1001 — recorte curricular 2025.2, Fontes editoriais scripts/autoria e geração de artefatos, Matemática Elementar — 60 passos e 1.020 telas, Funções afim e quadrática: gráficos, vértice e imagem, Operações, fatoração, Ruffini e raízes racionais (+10 more)

### Community 123 - "Interface e loja RPG"
Cohesion: 0.09
Nodes (33): pending, recentlyLoaded(), warmImages(), next(), LessonLives(), QuestionHelp(), InventoryGrid(), LevelBar() (+25 more)

### Community 124 - "Content Import and Learning"
Cohesion: 0.24
Nodes (10): Banco de conteúdos e atividades, Importação validada e transacional em PostgreSQL, JSON por ponto: conteúdo, atividades e entradas, Ofensiva em America/Sao_Paulo, PostgreSQL, Primeira conclusão, Publicação de etapas, Diagramas, MathML e recursos pedagógicos (+2 more)

### Community 125 - "Trilbit Visual System"
Cohesion: 0.20
Nodes (12): Bito, Design system do Trilbit, Estados das etapas, Aprendizagem guiada, Mapa de estudo conectado, Mapa de etapas, Linguagem de movimento, Navegação responsiva (+4 more)

### Community 126 - "Progresso e dados de estudo"
Cohesion: 0.11
Nodes (27): server-only, POST(), metadata, ProgressoPage(), CourseEvolution(), Insights, LearningHistory(), ReviewRecommendations() (+19 more)

### Community 127 - "Auditoria de cache e desempenho"
Cohesion: 0.07
Nodes (30): Análise inicial de otimização, Cache de catálogo entre requisições, Índices para eventos e históricos, Escopo das verificações de qualidade, Acoplamento inicial de leitura e gravação de RPG, Fonte de tokens e cascata CSS, Provedor global de tRPC, Auditoria de componentes e cache (+22 more)

### Community 128 - "Conversões no compilador WASM"
Cohesion: 0.07
Nodes (31): ou(), addItem(), At(), Bl(), bs(), bt(), Df(), Dt() (+23 more)

### Community 129 - "Next.js and tRPC Integration"
Cohesion: 0.23
Nodes (11): superjson, @tanstack/react-query, @trpc/client, @trpc/server, createQueryClient(), api, getBaseUrl(), getQueryClient() (+3 more)

### Community 130 - "Elementar Reader and Publication"
Cohesion: 0.25
Nodes (4): Contrato local da extensão Matemática Elementar, Publicação idempotente dos 60 JSONs, Catálogo arquivado elementar-v1-20261112, Navegação por unidade, passo e tela

### Community 131 - "Global Audits and Reviews"
Cohesion: 0.13
Nodes (8): Global learning surface contract, Current learning experience and navigation behavior, Sequential local integration suites and six-width global browser coverage, Global redesign audit — final validation 12 November 2026, Reported production build, typecheck and 20 passing tests across eight files, 55 layout pairs pass; map CTA contrast 8.93:1 dark and 8.35:1 light, Historical navigation refinement review — scoped ship, Historical same-lesson native snapshots description later superseded

### Community 132 - "Prisma CommonJS Exports"
Cohesion: 0.26
Nodes (12): default, require, ./client, require, browser, default, edge-light, node (+4 more)

### Community 133 - "Prisma ESM Exports"
Cohesion: 0.26
Nodes (12): import, ./sql, browser, default, edge-light, node, types, worker (+4 more)

### Community 134 - "Publicação de conteúdo didático"
Cohesion: 0.07
Nodes (16): directory, modes, types, directory, modes, types, db, directory (+8 more)

### Community 136 - "RPG API Regression Tests"
Cohesion: 0.19
Nodes (8): action(), answer(), db, learner(), post(), reach(), state(), students

### Community 137 - "Learning Integrity and Economy"
Cohesion: 0.22
Nodes (5): Shield and cosmetic inventory criteria, Measured compatibility across 129 questions, Published item availability audit, Item audit regression verification, Trilbit RPG economy and integrity rules

### Community 138 - "Lesson Lives and Recovery"
Cohesion: 0.24
Nodes (10): Zero vidas bloqueia respostas, itens, conclusão e recompensa, RpgEvent preserva histórico da rodada perdida, Atividades começam com cinco vidas, Elixir de Fôlego — 95 Bits, completa até cinco vidas, Gota de Vida — 25 Bits, repõe uma vida, Poção de Vida — 65 Bits, repõe até três vidas, Recomeçar do início com cinco vidas, Atividade perdida: interface móvel (+2 more)

### Community 139 - "Exportações do pacote Prisma"
Cohesion: 0.18
Nodes (11): exports, ./generator-build, ./package.json, ./runtime/wasm-engine-edge, default, import, require, default (+3 more)

### Community 140 - "Banco e testes de provas"
Cohesion: 0.10
Nodes (14): fmcExamRows, answersSchema, examSchema, examVersion, fmcBanks, getExamDefinition(), questionSchema, rows (+6 more)

### Community 141 - "Trigonometria e matrizes"
Cohesion: 0.08
Nodes (22): Ciclo unitário e ângulos notáveis, Determinantes 2×2 e 3×3, Exponenciais: crescer, decair e nunca tocar zero, Funções por partes: escolha o ramo antes da conta, Identidades: provar sem apagar o domínio, A(t)=[[1,t],[2,1]] invertível para t diferente de 1/2, Inversas 2×2 e 3×3: conferir é parte da solução, Logarítmica: o gráfico de volta (+14 more)

### Community 143 - "Browser Regression Harness"
Cohesion: 0.17
Nodes (7): args, artifacts, dbPath, env, exec, run(), restart()

### Community 144 - "Geração de conteúdo FMC"
Cohesion: 0.14
Nodes (11): lesson(), investigations, redistribution, checks, content(), directory, formulas, lessons (+3 more)

### Community 145 - "RPG Audits and Persistence"
Cohesion: 0.20
Nodes (11): Examples and variants cover the first skill of each Unit 1 point, RPG implementation audit — 11 November 2026, Real PostgreSQL coverage of concurrency, idempotency, eligibility and historical import, Reported 19 tests in seven suites plus build, typecheck, Prisma and selected Biome checks, Historical RPG documentation pass — 11 November 2026, Additive documentation of RPG rarity, rewards and saved assistance, Historical detector advisories and sidecar breakpoint drift preserved outside RPG scope, Resolved restored selection, removed alternatives, hint and example after reload (+3 more)

### Community 148 - "Funções do motor Prisma"
Cohesion: 0.24
Nodes (12): a(), at(), be(), dt(), ee(), gt(), l(), lt() (+4 more)

### Community 149 - "Prisma Null Value Types"
Cohesion: 0.20
Nodes (5): AnyNull, DbNull, JsonNull, NullTypesEnumValue, ObjectEnumValue

### Community 151 - "Development Tool Dependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @biomejs/biome, postcss, prisma, tailwindcss, @tailwindcss/postcss, @types/node, @types/pg (+3 more)

### Community 152 - "Essential Question Policy Tests"
Cohesion: 0.22
Nodes (8): isEssentialQuestion(), Question, lesson, material, practice, theory, verification, walkthrough

### Community 153 - "Historical Unit One Teaching Notes"
Cohesion: 0.22
Nodes (7): Teaching notes for Unit 1 points 1–10, Simultaneous inequalities, product signs and quotient domains, Linear equations and classification of 2×2 systems, Real powers, radicals, Euler's number and logarithm domains, Discriminant, root relations and biquadratic substitution, Membership, inclusion and numerical universes, Set operations, interval endpoints and power-set cardinality

### Community 154 - "Conjuntos e equações"
Cohesion: 0.10
Nodes (21): A régua dos sinais, Biquadradas: a troca que precisa voltar, Coleções, pistas e linguagem matemática, Desigualdades: virando o sinal com motivo, Discriminante e o parâmetro suspeito, Equações: a balança e suas condições, Intervalos: quem pode entrar?, Logaritmo nasce de uma pergunta (+13 more)

### Community 155 - "Browser Decimal Implementation"
Cohesion: 0.33
Nodes (9): Fe(), Ge(), r(), i(), j(), le(), mn(), pn() (+1 more)

### Community 157 - "Edge WASM Buffer Allocation"
Cohesion: 0.28
Nodes (9): alloc(), allocUnsafe(), allocUnsafeSlow(), construct(), fill(), from(), ho(), zn() (+1 more)

### Community 158 - "Learning Metrics and Achievements"
Cohesion: 0.39
Nodes (7): achievementDefinitions, calendar, Completion, dayNumber(), earnedAchievements(), newAchievementsAt(), summarizeCompletions()

### Community 159 - "Polinômios e funções"
Cohesion: 0.10
Nodes (21): Composição: a ordem muda o resultado, Divisão polinomial, passo a passo, Domínio, contradomínio e imagem, Fatorar é enxergar as peças, Função afim: duas informações desenham uma reta, Injetora, sobrejetora e bijetora, Inversa: voltar pelo mesmo caminho, Missão P2: da regra ao gráfico (+13 more)

### Community 160 - "Prisma Runtime Client Exports"
Cohesion: 0.25
Nodes (8): ./runtime/client, default, require, default, import, node, require, types

### Community 161 - "Revisões do catálogo de aprendizado"
Cohesion: 0.13
Nodes (18): CurrencyTransaction, ItemUsage, LearningActivity, LearningEntry, LearningTrail, RpgEvent, TrailPoint, TrailPointContent (+10 more)

### Community 162 - "Product and Journey Contract"
Cohesion: 0.25
Nodes (6): Acessibilidade e temas, Catálogo de aprendizagem, Trilbit product definition, Progresso autenticado, Trilbit for IMD/UFRN BTI students, Historical mission-preparation status superseded by implemented daily missions

### Community 163 - "Global Audits and Reviews"
Cohesion: 0.18
Nodes (10): Reported automatic answer, revision, recovery and manual map-return regression coverage, Historical motion and feedback audit — 11 November 2026, Chrome emulation with network faults and reduced motion; physical and other browsers untested, Central motion durations and native animation APIs, Global finish review — final ship after four resolved findings, Final verdict resolves all four original findings, Historical fix verdict: CTA contrast, Home ground, Bito overlap and stale documentation, Resolved Bito animation cascade conflict with two bounded breathing cycles (+2 more)

### Community 165 - "Elementary Unit One Curriculum"
Cohesion: 0.33
Nodes (6): Missão P1 no passo 20: defender uma solução, Conjuntos, números e intervalos — passos 1–6, Unidade 1 — fundamentos e álgebra, passos 1–20, Equações, sistemas e inequações — passos 11–20, Potências e logaritmos — passos 7–10, Unidade 1: 20 passos, 340 telas, 200 questões e 20 exemplos guiados

### Community 166 - "Prisma Batch Error Types"
Cohesion: 0.29
Nodes (3): ErrorWithBatchIndex, PrismaClientKnownRequestError, PrismaClientUnknownRequestError

### Community 168 - "Learning API and Database"
Cohesion: 0.29
Nodes (3): database, db, local

### Community 169 - "Activity Lives and Assistance"
Cohesion: 0.29
Nodes (7): Atividade de conjuntos com 4 de 5 vidas, Mochila para usar recurso durante atividade, Cada erro retira uma vida da rodada, Atividade móvel com quatro de cinco vidas, Acesso à mochila durante a atividade, Cada erro na rodada tira uma vida, Questão de pertinência ao conjunto A={1,3,5}

### Community 170 - "Learning Trail Overview"
Cohesion: 0.29
Nodes (7): Acesso Ler a trilha completa — 60 passos, Topo do mapa desktop da trilha Matemática Elementar, Percurso de 60 passos com progresso 0 de 60 lições, Próxima lição: Coleções, pistas e linguagem matemática, Topo do mapa de trilhas no celular, Matemática Elementar: percurso de 60 passos, progresso 0/60, Combinatória e Cálculo 1 em preparação

### Community 180 - "Prisma Trace Span Kinds"
Cohesion: 0.33
Nodes (6): SpanKind, CLIENT, CONSUMER, INTERNAL, PRODUCER, SERVER

### Community 183 - "Affine and Quadratic Graphs"
Cohesion: 0.33
Nodes (6): Parábola f(x) = x² − 4x + 3, Raízes x = 1 e x = 3, Vértice (2, −1), Reta f(x) = 2x + 3, Intercepto em y = 3, Taxa de variação constante: 2

### Community 197 - "Prisma Edge Package Exports"
Cohesion: 0.40
Nodes (5): default, import, require, types, ./edge

### Community 198 - "Prisma Extension Package Exports"
Cohesion: 0.40
Nodes (5): ./extension, default, import, require, types

### Community 199 - "Prisma Index Package Exports"
Cohesion: 0.40
Nodes (5): ./index, default, import, require, types

### Community 200 - "Prisma React Native Exports"
Cohesion: 0.40
Nodes (5): ./react-native, default, import, require, types

### Community 201 - "Prisma Binary Package Exports"
Cohesion: 0.40
Nodes (5): ./runtime/binary, default, import, require, types

### Community 202 - "Prisma Edge Runtime Exports"
Cohesion: 0.40
Nodes (5): ./runtime/edge, default, import, require, types

### Community 204 - "Prisma Library Runtime Exports"
Cohesion: 0.40
Nodes (5): ./runtime/library, default, import, require, types

### Community 205 - "Prisma React Native Exports"
Cohesion: 0.40
Nodes (5): ./runtime/react-native, default, import, require, types

### Community 206 - "Prisma WASM Compiler Exports"
Cohesion: 0.40
Nodes (5): ./runtime/wasm-compiler-edge, default, import, require, types

### Community 208 - "Prisma WASM Package Exports"
Cohesion: 0.40
Nodes (5): ./wasm, default, import, require, types

### Community 214 - "Prisma Trace Status Codes"
Cohesion: 0.50
Nodes (4): SpanStatusCode, ERROR, OK, UNSET

### Community 216 - "Trail Field Illustration"
Cohesion: 0.50
Nodes (4): Cloud Gradient, Distant Gradient, Trail Field, Violet Dots

### Community 217 - "Exponential Growth and Decay"
Cohesion: 0.67
Nodes (4): Crescimento e decaimento, Crescimento exponencial: 2ˣ, Decaimento exponencial: (1/2)ˣ, Interseção das exponenciais em (0, 1)

### Community 218 - "Exponential and Logarithmic Inverses"
Cohesion: 0.50
Nodes (4): Exponencial e logarítmica são inversas, Função exponencial 2ˣ, Função logarítmica log₂ x, Simetria em relação a y = x

### Community 219 - "Ruffini Polynomial Division"
Cohesion: 0.50
Nodes (4): Dispositivo de Ruffini: divisão por x−2, Usar a = 2 para o divisor x−2, Quociente x²+2x+2, Resto 8

### Community 220 - "Right Triangle Trigonometric Ratios"
Cohesion: 0.50
Nodes (4): cosθ = 4/5, senθ = 3/5, tanθ = 3/4, Triângulo retângulo 3-4-5

### Community 221 - "Cinema Debate Venn Diagram"
Cohesion: 0.67
Nodes (4): Cinema: 12 exclusivamente e 6 na interseção, 13 participantes fora dos dois conjuntos, Debate: 9 exclusivamente e 6 na interseção, Diagrama de Venn de cinema e debate em universo de 40 participantes

### Community 222 - "Desktop Lesson Inventory"
Cohesion: 0.50
Nodes (4): Elixir de Fôlego: uma unidade, completa até cinco sem reviver atividade perdida, Gota de Vida: uma unidade, repõe uma vida com limite cinco, Mochila da lição em painel lateral desktop, Poção de Vida: uma unidade, repõe até três vidas sem ultrapassar cinco

### Community 223 - "Exhausted Lives and Restart"
Cohesion: 0.50
Nodes (4): Atividade perdida após esgotar 5 vidas, Próxima etapa continua bloqueada, Erros, outras etapas e saldo permanecem salvos, Recomeçar com 5 vidas

### Community 224 - "Desktop Elementary Trail Map"
Cohesion: 0.50
Nodes (4): Acesso à leitura completa da trilha, Mapa desktop de Matemática Elementar com 60 passos, Missões nos passos 20, 40 e 60, Progresso de 0 de 60 lições concluídas

### Community 225 - "Mobile Continuous Learning Map"
Cohesion: 0.50
Nodes (4): Conexões contínuas 20→21 e 40→41 no mesmo percurso, Leitura completa de 60 passos após o mapa, Mapa móvel contínuo de Matemática Elementar com 60 passos, Missões de integração nos passos 20, 40 e 60

### Community 226 - "Offline Elementar Desktop Reader"
Cohesion: 0.50
Nodes (4): Representar conjuntos, elementos, vazio e conjunto unitário, Três unidades, 60 passos e 1.020 telas, Leitor desktop de Matemática Elementar, Estudo offline com autocorreção e posição local

### Community 227 - "Desktop Unit Circle Reader"
Cohesion: 0.50
Nodes (4): Passo 49: ciclo unitário e ângulos notáveis, Coordenadas do ponto no círculo: (cos θ, sen θ), Estudo e autocorreção offline sem registrar XP ou notas no aplicativo, Leitor independente: diagrama do ciclo unitário no desktop

### Community 228 - "Mobile Unit Circle Reader"
Cohesion: 0.50
Nodes (4): Ciclo unitário: ponto com coordenadas (cosθ,senθ), Leitor móvel do passo 49: ciclo unitário e ângulos notáveis, Seletores empilhados de unidade e passo e botões Voltar/Continuar, Triângulos especiais justificam valores de 30°, 45° e 60°

### Community 229 - "Mobile Final Mission Quiz"
Cohesion: 0.50
Nodes (4): Escolher alternativa e conferir resposta, Questão: inversa da matriz [[1,0],[2,1]], Passo 60: ligar as três unidades e concluir leitura, Leitor móvel: quiz da missão final

### Community 230 - "Desktop Lesson Review"
Cohesion: 0.50
Nodes (4): Questão de múltipla escolha sobre conjunto de temas sem repetição, Questões pendentes voltam com mais uma tentativa, Revisão desktop da lição Coleções, pistas e linguagem matemática, Quatro de cinco vidas: erros na revisão não tiram vidas

### Community 231 - "Mobile Question Review"
Cohesion: 0.50
Nodes (4): Questão sobre conjuntos sem repetição de elementos, Uma tentativa adicional por questão pendente, Revisão mobile de questões pendentes, Erros na revisão não retiram vidas

### Community 232 - "Bito Shop and Assistance"
Cohesion: 0.50
Nodes (4): 40 Bits disponíveis, ganhos estudando sem dinheiro real, Consumíveis de ajuda e itens permanentes de personalização, Auxílios interrompem sequência de acertos e retiram elegibilidade de lição perfeita, Loja do Bito no desktop: catálogo de 13 itens

### Community 233 - "Mobile Bito Shop"
Cohesion: 0.50
Nodes (4): Bits ganhos estudando, sem dinheiro real; todas as lições podem ser concluídas sem itens, Loja do Bito móvel com 13 itens e saldo de 40 Bits, Gota de Vida 25 Bits, Poção de Vida 65 Bits, Elixir de Fôlego 95 Bits, Comprar disponível com saldo; Saldo insuficiente nos itens mais caros

### Community 240 - "Bito Mascot Illustration"
Cohesion: 0.67
Nodes (3): Bito, Emblema de três nós, Mochila laranja

### Community 241 - "Unit Circle Trigonometric Coordinates"
Cohesion: 0.67
Nodes (3): Ângulos 0, π/2, π e 3π/2, Ciclo unitário, Coordenadas (cosθ, senθ)

### Community 242 - "Half Open Interval"
Cohesion: 0.67
Nodes (3): Extremo aberto: 1 não pertence ao intervalo, Extremo fechado: 4 pertence ao intervalo, Intervalo semiaberto: 1 < x ≤ 4

### Community 243 - "Quadratic Function Maximum"
Cohesion: 0.67
Nodes (3): Parábola com concavidade para baixo, R(x) = −(x−3)² + 16, Máximo global em (3, 16)

### Community 244 - "Sine and Cosine Waves"
Cohesion: 0.67
Nodes (3): Cosseno: curva verde tracejada com valores de −1 a 1, Seno e cosseno em uma volta de 0 a 2π rad, Seno: curva roxa contínua com valores de −1 a 1

### Community 245 - "Cartesian Product Ordered Pairs"
Cohesion: 0.67
Nodes (3): Pares ordenados (1,3), (1,4), (2,3), (2,4), Representação de pares ordenados no plano cartesiano, Produto cartesiano {1,2} × {3,4}

### Community 246 - "Piecewise Function Graph"
Cohesion: 0.67
Nodes (3): Função por partes: x+1 para x<0 e x² para x≥0, Ramo x² em x≥0 com ponto fechado em (0,0), Ramo x+1 em x<0 com ponto aberto em (0,1)

### Community 247 - "Function Domain and Codomain"
Cohesion: 1.00
Nodes (3): Contradomínio com os elementos a e b, Diagrama de função: 1 e 2 em a, 3 em b, Domínio com os elementos 1, 2 e 3

### Community 248 - "Even and Odd Symmetry"
Cohesion: 0.67
Nodes (3): Simetria de funções pares e ímpares, Função ímpar x³, Função par x²

### Community 249 - "Polynomial Sign Chart"
Cohesion: 0.67
Nodes (3): Sinal negativo entre 1 e 3 e positivo fora, Quadro de sinais com zeros 1 e 3, Para ≤ 0, solução S = [1,3] inclui os zeros

### Community 250 - "Tangent Domain and Asymptotes"
Cohesion: 0.67
Nodes (3): Assíntotas verticais em −π/2 e π/2, Exclusões do domínio: π/2 + kπ, Função tangente: ramos e assíntotas

### Community 251 - "Currículo de FMC 1"
Cohesion: 0.06
Nodes (46): Verificação de saúde com pg_isready, Porta PostgreSQL vinculada ao loopback, PostgreSQL 16 no Docker Compose, Volume persistente postgres_data, Apostila de FMC 1, Bases numéricas: o valor de cada posição, Bits, sinais e aproximações, Ciclos, códigos e missão dos inteiros (+38 more)

### Community 252 - "Desktop Matrix Invertibility Quiz"
Cohesion: 0.67
Nodes (3): Autocorreção explica resposta incorreta, Matriz quadrada invertível quando det A ≠ 0, Quiz desktop sobre invertibilidade de matrizes

### Community 261 - "Coleções no Prisma React Native"
Cohesion: 0.15
Nodes (13): Ip(), Op(), Ct(), ds(), gi(), gp(), hi(), isPreviewFeatureOn() (+5 more)

### Community 344 - "Documentação de provas ME"
Cohesion: 0.19
Nodes (12): Integração de Matemática Elementar em novembro de 2026, Login local restrito a desenvolvimento, Pausas na primeira rodada de estudo, Prova 1 de ME com versão 2, Verificação local da integração de ME, Liberação após concluir a unidade, Migração 20261124000100 e snapshots de prova, Prova 1 de ME — etapas 1–20 (+4 more)

### Community 345 - "Promessas do cliente Prisma"
Cohesion: 0.15
Nodes (4): Prisma__AdminCredentialClient, Prisma__AnalyticsDailyClient, Prisma__LearningCatalogRevisionClient, PrismaPromise

### Community 346 - "Testes de matemática discreta"
Cohesion: 0.21
Nodes (9): answer(), choose(), factorial(), files, gcd(), json(), lessons, manifest (+1 more)

### Community 347 - "Funções do compilador WASM"
Cohesion: 0.22
Nodes (11): D(), Dd(), Eo(), Ft(), Hn(), ic(), Ld(), Md() (+3 more)

### Community 348 - "Persistência de tentativas de prova"
Cohesion: 0.29
Nodes (5): User, "MeExamAttempt", MeExamAttempt_userId_createdAt_idx, MeExamAttempt_userId_unit_createdAt_idx, MeExamAttempt_userId_trail_unit_createdAt_idx

### Community 349 - "Bito acenando e feliz"
Cohesion: 0.33
Nodes (6): Animação de aceno, Bito acenando, Animação de salto, Bito feliz, Corações e estrelas em movimento, Preferência por movimento reduzido

### Community 351 - "Entradas do Prisma Browser"
Cohesion: 0.40
Nodes (5): ./index-browser, default, import, require, types

### Community 352 - "Bito em dúvida e triste"
Cohesion: 0.40
Nodes (5): Bito em dúvida, Gestos e expressões de dúvida, Movimento reduzido, Animação de lágrimas, Bito triste

### Community 353 - "Símbolo animado do Trilbit"
Cohesion: 0.40
Nodes (5): Animação de entrada, Nós violeta, laranja e menta, Pulsos de luz, Símbolo Trilbit, T de três nós

### Community 356 - "Migração de tabelas analíticas"
Cohesion: 0.67
Nodes (3): "AnalyticsDaily", "AnalyticsSession", AnalyticsSession_startedAt_idx

### Community 357 - "Símbolo estático do Trilbit"
Cohesion: 0.67
Nodes (3): Centros brancos, Marca Trilbit, T de três nós coloridos

## Knowledge Gaps
- **302 isolated node(s):** `CLIENT`, `CONSUMER`, `INTERNAL`, `PRODUCER`, `SERVER` (+297 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 5403 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **170 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `n()` connect `React Native Collection Utilities` to `Conversões no compilador WASM`, `Coleções no Prisma React Native`, `WASM Compiler Query Validation`, `Transações no compilador WASM`, `Prisma Query Utilities`, `Funções do motor Prisma`, `Edge Collection Helpers`, `Edge Query Validation`, `Edge ESM Query Validation`, `WASM Query Engine Bindings`, `React Native Runtime Utilities`, `Prisma Library Query Validation`, `Browser Decimal Implementation`, `Edge Query Selection Helpers`, `React Native Engine Transactions`, `WASM Compiler String Utilities`, `Prisma Browser Runtime`, `Prisma Library Transactions`, `Prisma Library Runtime Dependencies`, `React Native Runtime Helpers`, `Edge WASM Transactions`, `Edge WASM Serialization`, `Edge WASM String Utilities`, `Edge WASM Request Utilities`, `Edge Collection Utilities`, `Conversões no Prisma Library`, `React Native Request Handling`, `Rotinas do compilador WASM`, `Edge Runtime String Utilities`, `Edge ESM Tracing`, `Erros no Prisma Edge ESM`, `Edge Engine Tracing`, `Prisma Library Tracing Helpers`, `Rastreamento do motor WASM`, `Escrita no Prisma Edge`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Are the 54 inferred relationships involving `n()` (e.g. with `request()` and `constructor()`) actually correct?**
  _`n()` has 54 INFERRED edges - model-reasoned connections that need verification._
- **What connects `CLIENT`, `CONSUMER`, `INTERNAL` to the rest of the system?**
  _302 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Prisma Client Model Types` be split into smaller, more focused modules?**
  _Cohesion score 0.0007465472191116088 - nodes in this community are weakly interconnected._
- **Why does `kr()` connect `Prisma Library Error Helpers` to `Prisma Library Runtime`, `Edge ESM Runtime Utilities`, `Prisma Edge Runtime`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `a()` (e.g. with `n()` and `_e()`) actually correct?**
  _`a()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **Should `Prisma Library Type Definitions` be split into smaller, more focused modules?**
  _Cohesion score 0.0055248618784530384 - nodes in this community are weakly interconnected._
