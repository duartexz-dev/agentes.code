# agentes.code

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

**Estado atual:** o catálogo está vazio intencionalmente. Nenhum agente foi incluído nesta nova versão. As quatro categorias e o mecanismo de cópia estão preparados para receber agentes novos.

## Como um agente será utilizado

Os agentes da primeira versão seguem o formato `.agent.md` do **GitHub Copilot no VS Code**. Para usar um agente, seu arquivo precisa estar no projeto de destino em:

```text
meu-projeto/
└── .github/
    └── agents/
        └── nome-do-agente.agent.md
```

### Opção 1 — Copiar manualmente

Quando houver agentes no catálogo:

1. Abra o arquivo do agente dentro de uma das pastas em `agents/`.
2. Copie o conteúdo do arquivo.
3. No projeto de destino, crie `.github/agents/`, caso ainda não exista.
4. Crie um arquivo com o mesmo nome e cole o conteúdo.
5. Abra o GitHub Copilot Chat e selecione o agente, quando disponível na interface do VS Code.

### Opção 2 — Usar o copiador

O script `scripts/copy-agent.mjs` foi preparado para copiar um agente pelo identificador do JSON.

Clone o repositório:

```bash
git clone -b restart/agent-hub https://github.com/duartexz-dev/agentes.code.git
cd agentes.code
```

Liste os agentes disponíveis:

```bash
node scripts/copy-agent.mjs --list
```

Depois que um agente for cadastrado, copie-o usando o ID exibido na listagem:

```bash
node scripts/copy-agent.mjs <agent-id> ../meu-projeto
```

O script cria `.github/agents/` no destino, não executa as instruções do agente e não sobrescreve arquivos existentes sem a opção `--force`.

**Requisitos:** Node.js 18 ou superior e uma pasta de projeto de destino que já exista.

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

## Como adicionar um agente

1. Escolha uma das quatro categorias.
2. Crie um arquivo `.agent.md` dentro da pasta correspondente.
3. Defina no frontmatter o nome, a descrição, a plataforma e as ferramentas necessárias.
4. Adicione os metadados do agente em `catalog/agents.json`, com um ID único e o caminho correto.
5. Teste a cópia para um projeto de exemplo.
6. Atualize a documentação, se necessário.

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
