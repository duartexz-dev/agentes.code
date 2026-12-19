# Arquitetura do agentes.code

## Objetivo

Manter uma biblioteca de agentes de IA independentes do projeto onde foram criados. A pessoa deve conseguir encontrar um arquivo, compreender sua finalidade e copiá-lo para outro projeto.

## Estrutura

```text
agents/
├── code/
├── automations/
├── ideas/
└── manager/

catalog/
└── agents.json

scripts/
└── copy-agent.mjs
```

Não existem pastas por projeto de origem. Os quatro diretórios são as únicas categorias funcionais.

## Catálogo JSON

`catalog/agents.json` é a única fonte de metadados. Contém uma lista de categorias e uma lista de agentes. Cada entrada futura em `agents` deve incluir:

- `id`: identificador único usado no comando de cópia;
- `name` e `description`: nome e finalidade;
- `category`: `code`, `automations`, `ideas` ou `manager`;
- `file`: caminho relativo ao arquivo `.agent.md`;
- `platform` e `format`: compatibilidade e formato;
- `status`: disponibilidade;
- `origin`: procedência do agente;
- `tags`: termos para organização e busca.

O JSON não armazena o texto completo dos agentes. Cada agente fica em seu próprio arquivo.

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
5. O agente listado como disponível deve ter um arquivo existente.
6. Revise instruções, permissões, dependências e licença antes de aceitar agentes externos.

## Estado inicial

O catálogo começa vazio intencionalmente. As quatro categorias e o mecanismo de cópia são a fundação para a inclusão posterior de novos agentes.
