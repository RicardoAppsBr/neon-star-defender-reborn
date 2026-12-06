# Rastreabilidade proposta — PLAN-NSD-ALPHA-003
IDs de requisitos reconstruídos pela ordem do planejamento; confirmar contra documento aprovado. Evidências manuais permanecem pendentes.
|RF|Requisito|Evidência prevista|
|---|---|---|
|RF1|Energia inicial|Overdrive unitário + homologação|
|RF2|Limite|Overdrive unitário + homologação|
|RF3|Eliminações|Overdrive unitário + homologação|
|RF4|Bônus combo|Overdrive unitário + homologação|
|RF5|Dano|Overdrive unitário + homologação|
|RF6|Gate|Overdrive unitário + homologação|
|RF7|Toque|Overdrive unitário + homologação|
|RF8|Teclado|Overdrive unitário + homologação|
|RF9|Mouse|Overdrive unitário + homologação|
|RF10|Duração|Overdrive unitário + homologação|
|RF11|Cooldown|Overdrive unitário + homologação|
|RF12|Multiplicadores|Overdrive unitário + homologação|
|RF13|Restauração|Overdrive unitário + homologação|
|RF14|Duplicação|Overdrive unitário + homologação|
|RF15|Pausa|Overdrive unitário + homologação|
|RF16|Reset|Overdrive unitário + homologação|
|RF17|Barra|Combate + navegador + homologação|
|RF18|Timer|Combate + navegador + homologação|
|RF19|Visual|Combate + navegador + homologação|
|RF20|Áudio|Combate + navegador + homologação|
|RF21|Combo|Combate + navegador + homologação|
|RF22|Score|Combate + navegador + homologação|
|RF23|Flutuantes|Combate + navegador + homologação|
|RF24|Classes|Combate + navegador + homologação|
|RF25|Padrões|Combate + navegador + homologação|
|RF26|Tutorial|Combate + navegador + homologação|
|RF27|Percentuais|Áudio + navegador + homologação|
|RF28|Defaults|Áudio + navegador + homologação|
|RF29|Preferências|Áudio + navegador + homologação|
|RF30|Regressão|Áudio + navegador + homologação|

Suite principal: 20 Overdrive, 15 combate, 10 áudio, 15 navegador. quality-a3.test.js preservado como regressão suplementar, não contado nos 60.

## Requisitos adicionais (IDs reconstruídos, validar com plano original)
|ID|Requisito|Evidência prevista|Estado|
|---|---|---|---|
|RNF1|60 FPS ideal|A45|Pendente de homologação|
|RNF2|30 FPS mínimo desejável|A45|Pendente de homologação|
|RNF3|Impacto áudio ≤10%|A45|Pendente de homologação|
|RNF4|32 vozes|voice cap|Pendente de homologação|
|RNF5|240 partículas|particle cap|Pendente de homologação|
|RNF6|48 inimigos|inspeção e teste cap|Pendente de homologação|
|RNF7|160 tiros|inspeção e teste cap|Pendente de homologação|
|RNF8|320 hostis|particle and hostile caps|Pendente de homologação|
|RNF9|15 min por plataforma|A44|Pendente de homologação|
|RNF10|Zero falhas críticas|A50|Pendente de homologação|
|RNF11|Testes obrigatórios|A46|Pendente de homologação|
|RNF12|Chrome Android e desktop|A40–41|Pendente de homologação|
|RNF13|Retrato e paisagem|A42–43|Pendente de homologação|
|RNF14|SHA256|A48|Pendente de homologação|
|RNF15|Sem dependência runtime nova|package.json|Pendente de homologação|
|RNF16|Preservar referências|A49|Pendente de homologação|
|RNF17|FX Low|A45|Pendente de homologação|
|RNF18|Reprodutibilidade|npm ci|Pendente de homologação|
|RA1|Master|T51/T54|Pendente de homologação|
|RA2|Music|T52/T55|Pendente de homologação|
|RA3|Effects|T53|Pendente de homologação|
|RA4|Mute|T57|Pendente de homologação|
|RA5|Percentuais|T51–54|Pendente de homologação|
|RA6|Defaults|T56|Pendente de homologação|
|RA7|Persistência|T55/T57|Pendente de homologação|
|RA8|Preview|A34 escuta|Pendente de homologação|
|RA9|Cues Overdrive|A34 e testes cue|Pendente de homologação|
|RA10|Limite e limpeza de vozes|voice cap, cleanup and limiter|Pendente de homologação|
## Vínculos específicos adicionais
RF3 → X65 (três classes); RF4 → X68–70; RF7 → X62; RF8 → X61; RF15 → X63–64; RF22 → X68–69. Acesso ao objeto Game via export ES module para preparar carga em testes; sem alteração de regras. Teste de toque em Chromium emulado não substitui Android real.

## Complemento de auditoria — baseline 6ccc494
RNF6 → X71; RNF7 → X72/X73; RNF8 → X74; RF13 → X75; RF9 → X76. Resultados novos pendentes de CI. Baseline: 106/106 no run 47597374805. Identificadores originais do plano ainda não conferidos com documento integral. Evidências físicas, qualidade perceptiva e homologação manual continuam pendentes.
