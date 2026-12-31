# Arquitetura do agentes.code

## Objetivo

Manter uma biblioteca manual de agentes de IA independentes do projeto onde foram criados. A pessoa deve conseguir encontrar um arquivo, compreender sua finalidade e copiá-lo para outro projeto quando estiver aprovado.

## Estrutura

```text
.github/
├── copilot-instructions.md
└── workflows/
    └── validate-catalog.yml

agents/
├── code/
├── automations/
│   └── arquiteto-de-agentes.agent.md
├── ideas/
│   └── designer-ui-ux.agent.md
└── manager/

catalog/
└── agents.json

docs/
├── ARCHITECTURE.md
└── ROADMAP.md

scripts/
└── copy-agent.mjs

tests/
└── agent-catalog.test.mjs
```

As quatro pastas dentro de `agents/` são categorias funcionais, não pastas por projeto de origem. Os arquivos `.agent.md` são as definições completas; o JSON guarda apenas os metadados.

## Catálogo JSON

`catalog/agents.json` é a única fonte de metadados. Cada entrada deve incluir:

- `id`: identificador único usado no comando de cópia;
- `name` e `description`: nome e finalidade;
- `category`: `code`, `automations`, `ideas` ou `manager`;
- `file`: caminho relativo ao arquivo `.agent.md`;
- `platform` e `format`: compatibilidade e formato;
- `status`: `draft`, `available` ou `archived`;
- `origin`: procedência;
- `tags`: termos para organização e busca.

O copiador aceita somente agentes com `status: "available"`. Rascunhos e agentes arquivados aparecem na listagem, mas não podem ser instalados.

## Estado atual

Há dois agentes registrados: `designer-ui-ux` na categoria Ideas, marcado como `available`, e `arquiteto-de-agentes` na categoria Automations, marcado como `draft`. O primeiro pode ser copiado; o segundo permanece bloqueado até que sua rubrica e seus cenários de validação tenham resultados registrados.

A descoberta automática foi pausada no reinício de 19/12/2026: o workflow agendado anterior foi removido. O catálogo é mantido manualmente. O workflow `validate-catalog.yml` verifica apenas a integridade do catálogo e não faz descoberta ou sincronização.

## Cópia para um projeto

`scripts/copy-agent.mjs` localiza o agente pelo ID no JSON e copia o arquivo para:

```text
<projeto>/.github/agents/<nome>.agent.md
```

O script não executa o conteúdo copiado. Exige que o diretório de destino exista e não sobrescreve arquivos sem a opção `--force`.

## Regras de publicação

1. Um agente deve ter uma única categoria principal.
2. Não crie pastas vinculadas ao projeto de origem.
3. Preserve a atribuição e a procedência no JSON.
4. Verifique formato e compatibilidade antes de publicar.
5. Todo arquivo `.agent.md` em `agents/` deve ter exatamente uma entrada no catálogo.
6. Todo agente marcado como disponível deve ter arquivo existente e passar pelas validações definidas para ele.
7. Revise instruções, permissões, dependências e licença antes de aceitar agentes externos.
