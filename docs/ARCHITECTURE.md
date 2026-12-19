# Arquitetura do agentes.code

## Objetivo

Manter um catálogo curado de agentes reutilizáveis, separados por função e acompanhados de informações suficientes para avaliar sua origem, compatibilidade e uso.

O repositório não deve depender da leitura automática de todos os projetos do proprietário para descobrir o que disponibilizar.

## Componentes

### 1. Biblioteca — `library/`

Armazena os arquivos de instrução dos agentes. A pasta é definida pela função principal do agente.

### 2. Catálogo — `catalog/agents.json`

É o registro estruturado dos agentes publicados.

Campos planejados por entrada:

| Campo | Finalidade |
| --- | --- |
| `id` | Identificador estável |
| `name` | Nome de exibição |
| `description` | Função resumida |
| `category` | Categoria principal |
| `file` | Caminho do arquivo na biblioteca |
| `source` | Origem e caminho original |
| `platforms` | Plataformas compatíveis verificadas |
| `tags` | Termos para busca e filtros |
| `license` | Licença identificada ou `unknown` |
| `reviewStatus` | Estado da revisão: `pending`, `approved` ou `rejected` |

### 3. Fontes — `catalog/sources.json`

Registra repositórios e outras fontes que podem conter agentes. Uma fonte não significa que todos os seus arquivos foram aprovados para inclusão.

### 4. Validação — `scripts/`

Em uma próxima etapa, scripts verificarão:
- JSON válido;
- campos obrigatórios;
- categorias permitidas;
- existência dos arquivos indicados;
- identificadores duplicados;
- estado de revisão e dados de origem.

## Fluxo de publicação

```text
Fonte externa
    ↓
Inspeção do agente e da licença
    ↓
Revisão de compatibilidade e permissões
    ↓
Cópia para library/<categoria>/
    ↓
Registro em catalog/agents.json
    ↓
Validação
    ↓
Agente disponível para consulta
```

## Decisões importantes

- Começar com curadoria manual; automação só depois de estabilizar o formato.
- Não executar instruções de agentes durante a importação.
- Não presumir que um arquivo funciona em todas as plataformas.
- Preservar a atribuição à fonte original.
- Não publicar como aprovado um agente cuja origem, licença ou comportamento não foram verificados.
- Manter a biblioteca independente dos projetos pessoais do mantenedor.

## Fora do escopo inicial

O primeiro MVP não terá instalador automático, interface web, execução de agentes nem sincronização agendada de repositórios. Essas funções dependem de um catálogo validado e de requisitos bem definidos.
