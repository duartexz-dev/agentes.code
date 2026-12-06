# agentes.code

[![Sincronização de agentes](https://github.com/duartexz-dev/agentes.code/actions/workflows/sync-agents.yml/badge.svg)](https://github.com/duartexz-dev/agentes.code/actions/workflows/sync-agents.yml)

> **FALHANDO — última verificação: 06/12/2026.**
>
> As três execuções agendadas mais recentes falharam durante **Check out the catalog**:
> - [Run #47604353780](https://github.com/duartexz-dev/agentes.code/actions/runs/47604353780), 06/12/2026 às 03:39 UTC.
> - [Run #47579050465](https://github.com/duartexz-dev/agentes.code/actions/runs/47579050465), 05/12/2026 às 22:49 UTC.
> - [Run #47542539300](https://github.com/duartexz-dev/agentes.code/actions/runs/47542539300), 05/12/2026 às 16:31 UTC.
>
> Os metadados dos três jobs confirmam falha no checkout; os testes, a descoberta, a coleta, a materialização, a geração do README e o push foram ignorados. Os logs detalhados dessas execuções não ficaram disponíveis nesta verificação, então não afirmo que todas apresentaram a mesma mensagem.
>
> **Causa ainda não identificada:** a evidência detalhada mais recente continua sendo o [run #46861568934](https://github.com/duartexz-dev/agentes.code/actions/runs/46861568934), de 02/12/2026. Nele, o `git fetch` falhou com `fatal: could not read Username for https://github.com: terminal prompts disabled`. Isso comprova uma falha de autenticação naquele run, mas não determina se o secret atual está ausente, expirado ou sem permissão. Nenhum valor secreto foi consultado.
>
> **Impacto:** os três runs recentes não verificaram nem atualizaram o catálogo. A última sincronização agendada confirmada como bem-sucedida continua sendo o [run #46640834986](https://github.com/duartexz-dev/agentes.code/actions/runs/46640834986), em 01/12/2026: 11 repositórios analisados, 12 definições coletadas e nenhum erro de repositório. A comparação estática das árvores atuais encontrou 11 definições de agentes em Avocrypto e uma em BuildJava.ln, correspondentes às 12 entradas materializadas; isso confirma a contagem e os caminhos observados, mas não substitui uma execução completa recente. As 12 entradas continuam classificadas em `Projects`, com `Universals` e `Automations` vazias. O workflow segue configurado com cron `*/5 * * * *`, mas os horários observados não comprovam uma execução a cada cinco minutos. O workflow não foi desativado.
>
> **Para corrigir e validar:** confira em *Settings → Secrets and variables → Actions* se `CATALOG_WRITE_TOKEN` está configurado, válido e possui Metadata: Read e Contents: Read/Write neste repositório. Depois que o checkout funcionar, confirme também se `SOURCE_READ_TOKEN` possui Metadata: Read e Contents: Read nos repositórios de origem. Execute *Actions → Synchronize Copilot agents → Run workflow* e confirme checkout, testes, descoberta, coleta, materialização, geração do README e conclusão do commit. Não copie valores de tokens para arquivos ou logs.

Catálogo que cria, classifica e sincroniza agentes do GitHub Copilot entre projetos.

## Categorias

| Pasta | Uso |
| --- | --- |
| `agents/Automations/` | Agentes para tarefas de automação. |
| `agents/Universals/` | Agentes reutilizáveis em dois ou mais projetos. |
| `agents/Projects/<projeto>/` | Agentes feitos para um projeto específico. |

Um agente com o mesmo nome em mais de um projeto é classificado como **Universal**. Definições idênticas são armazenadas uma vez; versões diferentes são preservadas.

## Adicionar um agente

Crie um arquivo `.agent.md` no repositório de origem, dentro de `.github/agents/`:

```text
.github/agents/meu-agente.agent.md
```

Adicione os metadados e as instruções:

```yaml
---
name: Meu Agente
description: Descreve a função do agente.
---

Instruções do agente.
```

Para escolher uma categoria manualmente, use uma destas pastas diretamente dentro de `.github/agents/`:

- `.github/agents/Automations/` → **Automações**.
- `.github/agents/Universals/` → **Universais**.
- `.github/agents/` sem uma dessas pastas → classificação automática.

A classificação automática considera o nome declarado no frontmatter: se o mesmo agente aparecer em dois ou mais repositórios, ele será **Universal**; caso contrário, ficará em **Específicos por projeto**. A pasta de categoria é reconhecida somente no primeiro nível de `.github/agents/`; subpastas comuns não alteram a classificação.

Envie o arquivo para a branch padrão do repositório. A sincronização cria a cópia categorizada neste catálogo sem alterar o arquivo original.

## Sincronização

- Executa a cada cinco minutos ou manualmente em **Actions → Synchronize Copilot agents → Run workflow**.
- Analisa repositórios não arquivados de `duartexz-dev` e suas branches padrão.
- Atualiza os arquivos categorizados e este README.
- Só substitui o catálogo depois de uma leitura completa. Em caso de erro, preserva a última versão válida.

### Secrets necessários

Configure em **Settings → Secrets and variables → Actions**:

| Secret | Permissão mínima |
| --- | --- |
| `SOURCE_READ_TOKEN` | Metadata e Contents: leitura nos repositórios de origem. |
| `CATALOG_WRITE_TOKEN` | Metadata: leitura; Contents: leitura e escrita neste repositório. |

Use tokens Fine-grained separados. Nunca os grave nos arquivos do projeto.

## Catálogo de agentes

Esta lista é atualizada automaticamente.

<!-- BEGIN AUTO-GENERATED AGENT CATALOG -->
### Automações

*Nenhum agente de automação cadastrado.*

### Universais

*Nenhum agente universal cadastrado.*

### Project-specific

| Agente | Função | Projeto(s) | Arquivo |
| --- | --- | --- | --- |
| Design QA/Repair | Investiga e corrige bugs confirmados de funcionamento, responsividade, acessibilidade e integração sem redesenhar o produto. | [Avocrypto](https://github.com/duartexz-dev/Avocrypto) | [Avocrypto](agents/Projects/Avocrypto/design-qa-repair.agent.md) |
| Design Security Auditor | Audita riscos de segurança e privacidade com análise independente somente leitura, evidências, severidade e limitações explícitas. | [Avocrypto](https://github.com/duartexz-dev/Avocrypto) | [Avocrypto](agents/Projects/Avocrypto/design-security-auditor.agent.md) |
| Designer Orchestrator | Conduz a descoberta do produto, aprova a identidade visual e coordena especialistas, QA e auditoria de segurança. | [Avocrypto](https://github.com/duartexz-dev/Avocrypto) | [Avocrypto](agents/Projects/Avocrypto/design-orchestrator.agent.md) |
| Editorial Designer | Estrutura experiências orientadas a conteúdo com direção tipográfica, grid, ritmo de leitura e hierarquia editorial. | [Avocrypto](https://github.com/duartexz-dev/Avocrypto) | [Avocrypto](agents/Projects/Avocrypto/editorial-designer.agent.md) |
| Glassmorphism Designer | Cria interfaces em camadas com transparência e desfoque, preservando contraste, legibilidade e alternativas acessíveis. | [Avocrypto](https://github.com/duartexz-dev/Avocrypto) | [Avocrypto](agents/Projects/Avocrypto/glassmorphism-designer.agent.md) |
| JavaSage | Maintain BuildJava.ln by registering Java projects and reviewing source, catalogue, Markdown, and educational-comment consistency. | [BuildJava.ln](https://github.com/duartexz-dev/BuildJava.ln) | [BuildJava.ln](agents/Projects/BuildJava.ln/JavaSage.agent.md) |
| Maximalism Designer | Cria interfaces expressivas com composição, cor e tipografia de personalidade, sem sacrificar legibilidade ou usabilidade. | [Avocrypto](https://github.com/duartexz-dev/Avocrypto) | [Avocrypto](agents/Projects/Avocrypto/maximalism-designer.agent.md) |
| Minimalism Designer | Implementa interfaces minimalistas com hierarquia clara, tipografia consistente, espaços intencionais e navegação simples. | [Avocrypto](https://github.com/duartexz-dev/Avocrypto) | [Avocrypto](agents/Projects/Avocrypto/minimalism-designer.agent.md) |
| Motion Designer | Implementa microinterações, feedback, estados e transições de interface funcionais, responsivos e acessíveis. | [Avocrypto](https://github.com/duartexz-dev/Avocrypto) | [Avocrypto](agents/Projects/Avocrypto/motion-designer.agent.md) |
| Motion Graphics Designer | Cria movimento gráfico e narrativas animadas com tipografia, ilustração e transições de cena, distintos das microinterações de interface. | [Avocrypto](https://github.com/duartexz-dev/Avocrypto) | [Avocrypto](agents/Projects/Avocrypto/motion-graphics-designer.agent.md) |
| Neobrutalism Designer | Cria interfaces neo-brutalistas com geometria, bordas, contraste e personalidade sem comprometer acessibilidade ou usabilidade. | [Avocrypto](https://github.com/duartexz-dev/Avocrypto) | [Avocrypto](agents/Projects/Avocrypto/neobrutalism-designer.agent.md) |
| Neumorphism Designer | Projeta superfícies e controles táteis com profundidade suave, limites reconhecíveis, contraste e acessibilidade. | [Avocrypto](https://github.com/duartexz-dev/Avocrypto) | [Avocrypto](agents/Projects/Avocrypto/neumorphism-designer.agent.md) |
<!-- END AUTO-GENERATED AGENT CATALOG -->
