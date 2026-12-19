# agentes.code

**Agentes de IA prontos para serem usados em outros projetos.**

Encontre um agente, entenda sua função e copie-o para o seu projeto. Os arquivos ficam organizados por finalidade, e um único catálogo JSON mantém os metadados de todos eles.

> **Os agentes não são separados por projeto de origem.** A organização é sempre por função.

## Categorias

| Categoria | Conteúdo |
| --- | --- |
| [Code](agents/code/) | Desenvolvimento, implementação, revisão e qualidade de código. |
| [Automations](agents/automations/) | Automações, workflows e integrações. |
| [Ideas](agents/ideas/) | Ideação, exploração e avaliação de propostas. |
| [Manager](agents/manager/) | Planejamento, coordenação e gerenciamento de tarefas. |

## Catálogo de agentes

O arquivo **[`catalog/agents.json`](catalog/agents.json)** é o índice central. Ele registra o nome, a descrição, a categoria, o caminho do arquivo, a plataforma, a origem e as tags de cada agente.

### Code

| Agente | Descrição | Arquivo |
| --- | --- | --- |
| **Code Reviewer** | Revisa alterações de código, identifica defeitos e apresenta recomendações baseadas em evidências. | [Abrir](agents/code/code-reviewer.agent.md) |
| **Design QA/Repair** | Investiga e corrige bugs confirmados de funcionamento, responsividade, acessibilidade e integração sem redesenhar o produto. | [Abrir](agents/code/design-qa-repair.agent.md) |
| **Design Security Auditor** | Audita riscos de segurança e privacidade com análise independente somente leitura, evidências, severidade e limitações explícitas. | [Abrir](agents/code/design-security-auditor.agent.md) |
| **Editorial Designer** | Estrutura experiências orientadas a conteúdo com direção tipográfica, grid, ritmo de leitura e hierarquia editorial. | [Abrir](agents/code/editorial-designer.agent.md) |
| **Glassmorphism Designer** | Cria interfaces em camadas com transparência e desfoque, preservando contraste, legibilidade e alternativas acessíveis. | [Abrir](agents/code/glassmorphism-designer.agent.md) |
| **Maximalism Designer** | Cria interfaces expressivas com composição, cor e tipografia de personalidade, sem sacrificar legibilidade ou usabilidade. | [Abrir](agents/code/maximalism-designer.agent.md) |
| **Minimalism Designer** | Implementa interfaces minimalistas com hierarquia clara, tipografia consistente, espaços intencionais e navegação simples. | [Abrir](agents/code/minimalism-designer.agent.md) |
| **Motion Designer** | Implementa microinterações, feedback, estados e transições de interface funcionais, responsivos e acessíveis. | [Abrir](agents/code/motion-designer.agent.md) |
| **Motion Graphics Designer** | Cria movimento gráfico e narrativas animadas com tipografia, ilustração e transições de cena, distintos das microinterações de interface. | [Abrir](agents/code/motion-graphics-designer.agent.md) |
| **Neobrutalism Designer** | Cria interfaces neo-brutalistas com geometria, bordas, contraste e personalidade sem comprometer acessibilidade ou usabilidade. | [Abrir](agents/code/neobrutalism-designer.agent.md) |
| **Neumorphism Designer** | Projeta superfícies e controles táteis com profundidade suave, limites reconhecíveis, contraste e acessibilidade. | [Abrir](agents/code/neumorphism-designer.agent.md) |

### Automations

| Agente | Descrição | Arquivo |
| --- | --- | --- |
| **Workflow Architect** | Desenha automações e workflows confiáveis, documentando gatilhos, etapas, permissões e tratamento de falhas. | [Abrir](agents/automations/workflow-architect.agent.md) |

### Ideas

| Agente | Descrição | Arquivo |
| --- | --- | --- |
| **Idea Strategist** | Transforma ideias iniciais em propostas claras, avalia problemas, público, riscos e próximos experimentos. | [Abrir](agents/ideas/idea-strategist.agent.md) |

### Manager

| Agente | Descrição | Arquivo |
| --- | --- | --- |
| **Designer Orchestrator** | Coordena a descoberta do produto, identidade visual e especialistas de design. | [Abrir](agents/manager/design-orchestrator.agent.md) |
| **JavaSage** | Mantém o BuildJava.ln, registra exercícios Java e revisa catálogo e documentação. | [Abrir](agents/manager/JavaSage.agent.md) |
| **Project Manager** | Organiza objetivos, divide tarefas, acompanha decisões e coordena o trabalho. | [Abrir](agents/manager/project-manager.agent.md) |

## Como usar um agente

Os agentes atuais seguem o formato `.agent.md` do **GitHub Copilot no VS Code**. Para usar um deles, o arquivo precisa estar dentro da pasta `.github/agents/` do projeto de destino.

### Opção 1 — Copiar pelo GitHub

1. Abra o agente na tabela acima.
2. Clique em **Raw** no GitHub.
3. Copie o conteúdo com `Ctrl + A` e `Ctrl + C`.
4. No projeto de destino, crie `.github/agents/`, caso ainda não exista.
5. Crie um arquivo com o mesmo nome e cole o conteúdo.

### Opção 2 — Copiar com um comando

O repositório inclui um instalador simples. Ele copia o arquivo escolhido para o projeto indicado, sem executar o agente.

**1. Clone o repositório:**

```bash
git clone -b restart/agent-hub https://github.com/duartexz-dev/agentes.code.git
cd agentes.code
```

**2. Liste os agentes:**

```bash
node scripts/copy-agent.mjs --list
```

**3. Copie um agente para outro projeto:**

```bash
node scripts/copy-agent.mjs code-reviewer ../meu-projeto
```

O resultado será:

```text
meu-projeto/
└── .github/
    └── agents/
        └── code-reviewer.agent.md
```

Requisitos: **Node.js 18 ou superior**. O caminho do projeto pode ser relativo ou absoluto. O script cria a pasta de destino e não sobrescreve arquivos existentes, a menos que você adicione `--force`.

## Estrutura do repositório

```text
agentes.code/
├── agents/
│   ├── code/
│   ├── automations/
│   ├── ideas/
│   └── manager/
├── catalog/
│   └── agents.json
├── docs/
│   ├── ARCHITECTURE.md
│   └── ROADMAP.md
└── scripts/
    └── copy-agent.mjs
```

## Adicionar um agente

1. Crie um arquivo `.agent.md` na categoria correspondente.
2. Inclua nome e descrição no frontmatter.
3. Registre o agente em `catalog/agents.json`, usando um `id` único.
4. Informe plataforma, formato, origem e tags.
5. Teste a cópia para um projeto de exemplo.
6. Inclua o agente nesta lista.

## Compatibilidade e segurança

- A coleção atual é voltada ao GitHub Copilot no VS Code.
- Um arquivo de agente contém instruções; não é uma extensão universal.
- Leia as ferramentas e permissões declaradas antes de utilizar um agente.
- Não execute comandos sugeridos por agentes sem entender o que fazem.
- O instalador apenas copia arquivos. Ele não executa instruções, instala dependências ou altera configurações do projeto.

## Próximas etapas

Consulte [`docs/ROADMAP.md`](docs/ROADMAP.md).

---

Mantido por [@duartexz-dev](https://github.com/duartexz-dev).
