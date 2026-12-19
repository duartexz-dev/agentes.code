# agentes.code

**Uma biblioteca organizada de agentes de IA para descobrir, avaliar e reutilizar em diferentes projetos.**

O objetivo do `agentes.code` é reunir agentes úteis encontrados em repositórios e fontes confiáveis, organizá-los por função e facilitar seu uso em outros projetos.

> **Nova direção:** este repositório deixa de ser principalmente um coletor dos agentes presentes nos projetos do proprietário. Ele passa a ser um catálogo curado de agentes reutilizáveis.

## O que você encontra aqui

- **Design:** UI/UX, identidade visual, revisão de interfaces e acessibilidade.
- **Automações:** tarefas repetitivas, workflows e integrações.
- **Desenvolvimento:** programação, arquitetura e revisão de código.
- **Documentação:** README, documentação técnica e organização.
- **Pesquisa:** investigação, comparação e análise.
- **Produtividade:** planejamento e organização de tarefas.
- **Segurança:** análise de riscos e boas práticas.

As categorias podem crescer conforme novos agentes forem avaliados.

## Como funciona

1. Encontramos um agente em um repositório ou fonte.
2. Conferimos a origem, a licença, as instruções e os requisitos.
3. Registramos seus metadados no catálogo.
4. Organizamos o arquivo na categoria correspondente.
5. A pessoa escolhe o agente e o adapta ao próprio projeto.

A primeira etapa prioriza agentes do **GitHub Copilot** no formato `.agent.md`. A estrutura registra a plataforma de cada agente para que outros formatos possam ser adicionados sem misturar instruções incompatíveis.

## Estrutura do repositório

```text
agentes.code/
├── catalog/
│   ├── agents.json       # Registro dos agentes disponíveis
│   └── sources.json      # Repositórios e fontes consultadas
├── library/
│   ├── design/
│   ├── automation/
│   ├── development/
│   ├── documentation/
│   ├── research/
│   ├── productivity/
│   └── security/
├── docs/
│   ├── ARCHITECTURE.md
│   └── ROADMAP.md
└── scripts/              # Validação e manutenção do catálogo
```

Consulte [a arquitetura](docs/ARCHITECTURE.md), [a organização da biblioteca](library/README.md) e [o roadmap](docs/ROADMAP.md).

## Como utilizar um agente

Para um agente compatível com GitHub Copilot:

1. Abra a definição do agente na biblioteca.
2. Leia as instruções e confira a origem e a licença.
3. Copie o arquivo para `.github/agents/` no seu projeto.
4. Revise as instruções e ajuste o contexto antes de utilizá-lo.

**Importante:** um arquivo de agente contém instruções. Leia-o antes de usar, especialmente quando houver comandos, acesso a arquivos, ferramentas externas ou alterações no projeto.

## Estado atual

<sub>Reinício em andamento — fase 1: estrutura e regras do catálogo.</sub>

O catálogo novo começa vazio de propósito. Os agentes antigos serão avaliados e migrados por função; eles não serão considerados reutilizáveis automaticamente só porque já estavam neste repositório.

## Histórico da versão anterior

A estrutura antiga de sincronização e os arquivos em `agents/Projects/` foram preservados temporariamente nesta branch para consulta durante a migração. Eles não são a fonte oficial do novo catálogo.

---

Projeto mantido por [@duartexz-dev](https://github.com/duartexz-dev).
