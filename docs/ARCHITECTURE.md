# Arquitetura do agentes.code

## Estrutura

O projeto possui quatro categorias funcionais e um único índice JSON.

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

Não existem pastas separadas por projeto de origem. Cada agente fica na categoria correspondente à sua função.

## Catálogo central

`catalog/agents.json` é a única fonte de metadados dos agentes. Cada entrada possui:

- `id`: identificador único usado pelo instalador;
- `name` e `description`: nome e finalidade;
- `category`: `code`, `automations`, `ideas` ou `manager`;
- `file`: caminho do arquivo de instruções;
- `platform` e `format`: compatibilidade declarada;
- `status`: disponibilidade no catálogo;
- `origin`: origem do agente;
- `tags`: termos de busca e organização.

O JSON é o índice. O prompt completo fica no arquivo correspondente, permitindo leitura e cópia individual.

## Cópia para um projeto

O script `scripts/copy-agent.mjs` localiza o agente pelo ID, consulta seu caminho no JSON e copia o arquivo para:

```text
<projeto>/.github/agents/<nome>.agent.md
```

O instalador não tem dependências externas e não executa instruções. Ele exige que o projeto de destino já exista e não sobrescreve arquivos sem a opção `--force`.

## Regras

1. Cada agente deve ter uma categoria principal.
2. Não crie subpastas por projeto de origem.
3. Preserve a atribuição e a origem no catálogo.
4. Não declare compatibilidade sem verificar o formato.
5. Só liste como disponível um agente cujo arquivo exista.
6. Ao importar agentes externos, revise instruções, ferramentas, permissões e licença.

## Compatibilidade inicial

Os arquivos atuais seguem o formato `.agent.md` para GitHub Copilot no VS Code. Outros ambientes poderão ser adicionados com formatos e instruções de instalação próprios.
