# agentes.code

[![Sincronização de agentes](https://github.com/duartexz-dev/agentes.code/actions/workflows/sync-agents.yml/badge.svg)](https://github.com/duartexz-dev/agentes.code/actions/workflows/sync-agents.yml)

> **FALHANDO — última verificação: 15/12/2026.**
>
> As três execuções agendadas mais recentes falharam durante **Discover agents from owned repositories**:
> - [Run #49484838634](https://github.com/duartexz-dev/agentes.code/actions/runs/49484838634), 15/12/2026 às 07:05 UTC.
> - [Run #49256066863](https://github.com/duartexz-dev/agentes.code/actions/runs/49256066863), 14/12/2026 às 09:37 UTC.
> - [Run #49165412706](https://github.com/duartexz-dev/agentes.code/actions/runs/49165412706), 13/12/2026 às 21:20 UTC.
>
> Nos três runs, o checkout do catálogo e os testes de catálogo passaram; a descoberta falhou. Os logs detalhados de cada execução mostram que a chamada `GET /user/repos?affiliation=owner&per_page=100&page=1&sort=full_name` respondeu **HTTP 401**. Essa chamada usa `SOURCE_READ_TOKEN`. Isso confirma que o GitHub rejeitou a autenticação ao listar os repositórios durante a descoberta; não identifica se o valor configurado está ausente, expirado, revogado, incorreto ou sem o escopo necessário. Nenhum valor secreto foi consultado.
>
> **Impacto:** no run #49484838634, a descoberta encontrou 0 repositórios e coletou 0 definições; o snapshot foi marcado como incompleto. A criação de arquivos categorizados, a geração do README e o push foram ignorados. Os mesmos estágios falharam/foram ignorados nos runs #49256066863 e #49165412706. O catálogo anterior foi preservado e não foi sincronizado. A última sincronização agendada confirmada como bem-sucedida continua sendo o [run #46640834986](https://github.com/duartexz-dev/agentes.code/actions/runs/46640834986), em 01/12/2026: 11 repositórios analisados, 12 definições coletadas e nenhum erro de repositório.
>
> A etapa **Check out the catalog** passou nos três runs recentes; a falha anteriormente documentada no checkout não se repetiu. Isso não comprova a configuração ou o escopo completo de `CATALOG_WRITE_TOKEN`, e nenhum valor secreto foi inspecionado.
>
> A comparação estática da branch padrão encontra 11 definições em Avocrypto e uma em BuildJava.ln, correspondentes às 12 entradas de `agents/catalog.json` e aos 12 arquivos materializados. Todas continuam em **Projects**; **Universals=0** e **Automations=0**. O PR #4 foi mesclado e o gerador em main já produz **Específicos por projeto**, mas o bloco gerado deste README ainda mostra **Project-specific** porque a sincronização não conseguiu regenerá-lo.
>
> O workflow permanece **ativo**, com `schedule: */5 * * * *` e `workflow_dispatch`; não foi desativado. Os horários observados estão separados por horas, portanto o histórico não comprova execução a cada cinco minutos.
>
> **Para corrigir e validar:** confira em Settings → Secrets and variables → Actions se `SOURCE_READ_TOKEN` está configurado, válido e não revogado, com Metadata: Read para listar os repositórios e Contents: Read nos repositórios de origem. Não compartilhe nem grave o valor do token. Depois, execute Actions → Synchronize Copilot agents → Run workflow e confirme checkout, testes, descoberta, coleta, materialização, geração do README e conclusão do commit.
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
