# Organização da biblioteca

Cada agente deve ficar em uma pasta que represente sua **função principal**, não o projeto em que foi encontrado.

## Categorias

| Pasta | Conteúdo |
| --- | --- |
| `design/` | UI/UX, design visual, acessibilidade e revisão de interfaces |
| `automation/` | Automações, workflows e integrações |
| `development/` | Programação, arquitetura e revisão de código |
| `documentation/` | README, documentação e manutenção de conteúdo técnico |
| `research/` | Pesquisa, investigação e análise |
| `productivity/` | Planejamento e organização |
| `security/` | Auditoria, privacidade e boas práticas de segurança |

## Convenção de arquivos

Use nomes curtos em kebab-case e preserve a extensão exigida pela plataforma.

Exemplo para GitHub Copilot:

```text
library/
└── design/
    └── interface-reviewer.agent.md
```

## Regras para adicionar um agente

1. Leia o arquivo inteiro e identifique o que ele pode fazer.
2. Registre a fonte original e o caminho do arquivo.
3. Confira a licença e as condições de reutilização.
4. Identifique a plataforma e os requisitos.
5. Revise comandos, permissões, acesso a arquivos e uso de ferramentas.
6. Adicione os metadados em `catalog/agents.json`.

Não classifique um agente como universal ou reutilizável apenas pelo nome. A compatibilidade depende das instruções e das ferramentas que ele exige.
