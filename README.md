# agentes.code

> **SINCRONIZAÇÃO AUTOMÁTICA: PAUSADA — última verificação em 31/12/2026.** O workflow de descoberta agendada foi removido no reinício do repositório ([PR #7](https://github.com/duartexz-dev/agentes.code/pull/7)). A biblioteca agora é mantida manualmente; não há descoberta nem materialização automática na branch padrão. A última execução agendada anterior à remoção, [run #50466567246](https://github.com/duartexz-dev/agentes.code/actions/runs/50466567246), falhou durante a descoberta: a listagem autenticada de repositórios retornou HTTP 401 ao usar `SOURCE_READ_TOKEN`. O valor do secret não foi lido e não é possível determinar se a causa é validade, configuração ou permissões. A árvore `main` verificada em 31/12/2026 continua sem workflow de descoberta/sincronização; o workflow de validação proposto neste PR não substitui essa automação. Para reativá-la, restaure um workflow, verifique os acessos dos tokens sem compartilhar seus valores, execute `workflow_dispatch` e confirme descoberta, materialização, geração do README e commit.

**Uma biblioteca de agentes de IA para reutilizar em diferentes projetos.**

O `agentes.code` reúne agentes independentes do projeto onde foram criados. A ideia é simples: encontrar um agente, entender o que ele faz e copiá-lo para o projeto em que será utilizado.

Os agentes ficam em arquivos próprios dentro de `agents/`. Um único JSON mantém o índice e os metadados.

## Categorias

| Pasta | Conteúdo |
| --- | --- |
| [`code/`](agents/code/) | Desenvolvimento, programação, revisão e qualidade de código. |
| [`automations/`](agents/automations/) | Automações, workflows e integrações. |
| [`ideas/`](agents/ideas/) | Ideias, pesquisa, planejamento e criação de propostas. |
| [`manager/`](agents/manager/) | Coordenação, organização e gerenciamento de tarefas. |

## Catálogo

O catálogo oficial é [`catalog/agents.json`](catalog/agents.json).

Ele contém:
- as categorias disponíveis;
- o identificador único de cada agente;
- nome e descrição;
- categoria e caminho do arquivo;
- plataforma e formato compatíveis;
- origem e tags.

**Estado atual:** há **2 agentes registrados**: `designer-ui-ux` (Ideas, disponível para instalação) e `arquiteto-de-agentes` (Automations, em rascunho e não instalável).

### Agentes registrados

| ID | Agente | Categoria | Estado |
| --- | --- | --- | --- |
| `designer-ui-ux` | Designer UI/UX | Ideas | Available — instalável |
| `arquiteto-de-agentes` | Arquiteto de Agentes | Automations | Draft — não instalável |

## Como um agente será utilizado

Os agentes da primeira versão seguem o formato `.agent.md` do **GitHub Copilot no VS Code**. Para usar um agente, seu arquivo precisa estar no projeto de destino em:

```text
meu-projeto/
└── .github/
    └── agents/
        └── nome-do-agente.agent.md
```

### Opção 1 — Copiar manualmente

Quando um agente estiver marcado como `available` no catálogo:

1. Abra o arquivo de um agente marcado como `available` dentro de uma das pastas em `agents/`.
2. Copie o conteúdo do arquivo.
3. No projeto de destino, crie `.github/agents/`, caso ainda não exista.
4. Crie um arquivo com o mesmo nome e cole o conteúdo.
5. Abra o GitHub Copilot Chat e selecione o agente, quando disponível na interface do VS Code.

### Opção 2 — Usar o copiador

O script `scripts/copy-agent.mjs` foi preparado para copiar um agente pelo identificador do JSON.

Clone o repositório:

```bash
git clone https://github.com/duartexz-dev/agentes.code.git
cd agentes.code
```

Liste os agentes registrados:

```bash
node scripts/copy-agent.mjs --list
```

Depois que um agente for marcado como `available`, copie-o usando o ID exibido na listagem:

```bash
node scripts/copy-agent.mjs <agent-id> ../meu-projeto
```

O script cria `.github/agents/` no destino, não executa as instruções do agente e não sobrescreve arquivos existentes sem a opção `--force`. Apenas agentes com `status: "available"` podem ser copiados; rascunhos e agentes arquivados são recusados.

**Requisitos:** Node.js 18 ou superior e uma pasta de projeto de destino que já exista.

## Estrutura do repositório

```text
agentes.code/
├── .github/
│   ├── copilot-instructions.md
│   └── workflows/
│       └── validate-catalog.yml
├── agents/
│   ├── code/
│   ├── automations/
│   │   └── arquiteto-de-agentes.agent.md
│   ├── ideas/
│   │   └── designer-ui-ux.agent.md
│   └── manager/
├── catalog/
│   └── agents.json
├── docs/
│   ├── ARCHITECTURE.md
│   └── ROADMAP.md
├── scripts/
│   └── copy-agent.mjs
└── tests/
    └── agent-catalog.test.mjs
```

## Validar o catálogo

Com Node.js 22 ou superior, execute:

```bash
node --check scripts/copy-agent.mjs
node --test tests/agent-catalog.test.mjs
```

O GitHub Actions executa as mesmas verificações em pull requests e pushes na `main`. Elas validam metadados, categorias, caminhos, correspondência entre arquivos e catálogo e o bloqueio de agentes em rascunho.

## Como adicionar um agente

1. Escolha uma das quatro categorias.
2. Crie um arquivo `.agent.md` dentro da pasta correspondente.
3. Defina no frontmatter o nome, a descrição, a plataforma e as ferramentas necessárias.
4. Adicione os metadados do agente em `catalog/agents.json`, com um ID único e o caminho correto.
5. Teste a cópia para um projeto de exemplo.
6. Execute `node --test tests/agent-catalog.test.mjs`.
7. Mude o estado para `available` somente depois de concluir a revisão e as validações específicas do agente.

Não classifique um agente como universal apenas por seu nome. Revise suas instruções, dependências, permissões, compatibilidade e licença antes de publicá-lo.

## Princípios

- Agentes são organizados por função, nunca por projeto de origem.
- O arquivo do agente contém as instruções completas; o JSON contém apenas os metadados.
- Um agente deve poder ser copiado sem depender do repositório onde foi criado.
- O copiador apenas transfere arquivos: não executa código nem as instruções do agente.
- A compatibilidade deve ser declarada com honestidade. Formatos de outras plataformas exigirão suporte próprio.

## Documentação

- [Arquitetura](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)

---

Mantido por [@duartexz-dev](https://github.com/duartexz-dev).


## Atualização de verificação — 24/12/2026

- A branch padrão `main` continua sem diretório `.github/` e sem workflow de sincronização. A ausência foi confirmada pela árvore recursiva da branch padrão; o workflow `validate-catalog.yml` existe apenas nesta branch do PR e valida metadados/copiador, sem descobrir ou materializar agentes.
- Não houve novo run de sincronização após a remoção documentada no PR #7. O último run agendado continua sendo [#50466567246](https://github.com/duartexz-dev/agentes.code/actions/runs/50466567246), de 19/12/2026. O log confirma HTTP 401 em `GET /user/repos` durante a descoberta com `SOURCE_READ_TOKEN`; checkout e 9/9 testes passaram, mas coleta, materialização, geração do README e commit não ocorreram. Nenhum valor secreto foi consultado.
- O CI de validação desta branch, [run #51300405079](https://github.com/duartexz-dev/agentes.code/actions/runs/51300405079), passou em 23/12: checkout, Node.js, sintaxe e 5/5 testes do catálogo. Isso não comprova sincronização automática.
- O estado permanece **PAUSADO** até que um workflow de sincronização seja restaurado e uma execução manual/agendada complete todas as etapas esperadas.


## Atualização de verificação — 25/12/2026

- A branch padrão `main` continua sem `.github/` e sem workflow de descoberta/sincronização; a ausência foi confirmada pela árvore recursiva atual. O workflow de validação desta branch continua limitado à integridade do catálogo e do copiador.
- O último run agendado anterior à remoção do workflow continua sendo [#50466567246](https://github.com/duartexz-dev/agentes.code/actions/runs/50466567246), de 19/12/2026. O log confirma HTTP 401 em `GET /user/repos` durante a descoberta com `SOURCE_READ_TOKEN`; a varredura analisou zero repositórios e preservou o catálogo anterior. Nenhum valor secreto foi consultado; não é possível determinar a causa subjacente do 401.
- Não houve novos runs de sincronização depois da remoção do workflow no PR #7. O último run de validação desta branch, [#51554810094](https://github.com/duartexz-dev/agentes.code/actions/runs/51554810094), passou em 24/12 com sintaxe e 5/5 testes; isso não comprova sincronização automática.
- O estado permanece **PAUSADO** até que um workflow de sincronização seja restaurado e uma execução manual/agendada conclua descoberta, materialização, geração do README e commit.


## Atualização de verificação — 26/12/2026

- A branch padrão `main` permanece em `1cd7a442e0adc319606d8bcc7f0c9f2905af7b54`. A árvore recursiva atual tem 20 caminhos e não contém `.github/` nem workflow de validação ou sincronização. A descoberta automática continua pausada desde a remoção do workflow no PR #7; não há schedule nem `workflow_dispatch` ativos na branch padrão.
- A main ainda contém `agents/manager/arquiteto-de-agentes.agent.md`, mas `catalog/agents.json` tem `agents: []`; o README principal ainda afirma que o catálogo está vazio e a documentação de arquitetura não registra o agente. O PR #8 corrige a paridade: registra o agente como `draft`, atualiza README/arquitetura/roadmap, adiciona testes e um workflow de validação do catálogo. Esse workflow não reativa a sincronização automática.
- O último run agendado antes da remoção continua sendo [#50466567246](https://github.com/duartexz-dev/agentes.code/actions/runs/50466567246), em 19/12/2026. O log confirma HTTP 401 em `GET /user/repos` durante a descoberta com `SOURCE_READ_TOKEN`; checkout e 9/9 testes passaram, mas foram analisados zero repositórios e coletadas zero definições. Materialização, geração e commit foram ignorados. Nenhum valor secreto foi consultado; a causa subjacente do HTTP 401 permanece desconhecida.
- Não há runs de sincronização após a remoção do workflow. O último CI do PR #8 disponível nesta verificação, [#51762160085](https://github.com/duartexz-dev/agentes.code/actions/runs/51762160085), passou em 25/12: checkout, sintaxe e 5/5 testes do catálogo. Ele valida o código da branch do PR, não a sincronização automática.
- O PR #8 permanece aberto e mergeável, baseado na main atual. Não foi aprovado nem mesclado.
