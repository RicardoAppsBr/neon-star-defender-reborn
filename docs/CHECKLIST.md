# Validação manual — todos pendentes
Registre dispositivo, navegador, resolução, duração, resultado obtido e evidência. Marque aprovado somente após executar.

- [ ] M01 Carregar por HTTP sem erro de console.
- [ ] M02 Iniciar partida e observar disparos automáticos.
- [ ] M03 WASD e setas movimentam em quatro direções.
- [ ] M04 Diagonal não acelera a nave.
- [ ] M05 Mouse pressionado e arrastado controla a nave.
- [ ] M06 Toque arrastado controla a nave sem rolar página.
- [ ] M07 Nave respeita limites da arena.
- [ ] M08 Inimigos aparecem, deslocam e disparam.
- [ ] M09 Dois acertos destroem inimigo e somam 100 pontos.
- [ ] M10 Colisão inimiga reduz vida e ativa imunidade temporária.
- [ ] M11 Fim de jogo após três danos separados; Retry reinicia.
- [ ] M12 Pausa congela tempo e retomada não salta simulação.
- [ ] M13 Trocar aba pausa o combate.
- [ ] M14 Redimensionar/rotacionar sem cortes impeditivos.
- [ ] M15 FPS e contadores atualizam; partículas nunca acima de 240.
- [ ] M16 Jogar 5 minutos em desktop; registrar FPS e falhas.
- [ ] M17 Jogar 5 minutos em Android; registrar FPS e falhas.
- [ ] M18 Verificar legibilidade, resposta e diversão inicial.

Metas exploratórias: 60 FPS desejável, 30 FPS sustentado mínimo; não comprovadas. Não enviar à CrazyGames.


---

# Registro complementar de validacao tecnica

## Identificacao

- Projeto: Neon Star Defender Reborn.
- Versao: 4.0.0-alpha.1.
- Responsavel: RicardoAppsBr.
- Auditoria: AUD-GITHUB-001.
- Data: 11/12/2026.
- Branch: refactor/modular.
- Situacao comercial: nao homologado.

## Commit de referencia

Commit que incorporou a correcao dos testes de navegador:

`20042bd99533a8fe7d663418c9f81fe372f41ddf`

Os testes foram executados antes da criacao desse commit,
com a correcao presente no ambiente local.

## A. Validacao automatizada Node.js

- [x] A01 - Speed limit and diagonal.
- [x] A02 - Bounds.
- [x] A03 - Swept hit and miss.
- [x] A04 - Stationary collision.
- [x] A05 - Fixed step.
- [x] A06 - Catchup cap.
- [x] A07 - Pool bounded and reused.
- [x] A08 - Damage immunity and end.
- [x] A09 - Spawn and autofire.
- [x] A10 - Reset.
- [x] A11 - Resize.
- [x] A12 - Deterministic simulation finite.

Resultado: 12/12 aprovados.

Evidencia: [node-results.txt](../tests/node-results.txt).

## B. Validacao automatizada de navegador

### Desktop

- [x] B01 - Inicializacao e diagnostico.
- [x] B02 - Pausa e retomada.
- [x] B03 - Evento de teclado sem excecao JavaScript detectada.

### Mobile emulado

- [x] B04 - Inicializacao e diagnostico.
- [x] B05 - Pausa e retomada.
- [x] B06 - Evento de toque sem excecao JavaScript detectada.

Resultado: 6/6 aprovados.

Evidencia: [browser-results.txt](../tests/browser-results.txt).

A posicao efetiva da nave apos os eventos de entrada
nao foi verificada.

A emulacao mobile nao substitui testes em Android real.

## C. Validacao do carregamento HTTP

- [x] C01 - Documento HTML carregado.
- [x] C02 - Folha de estilos carregada.
- [x] C03 - Modulo main.js carregado.
- [x] C04 - Modulo core.js carregado.
- [x] C05 - Modulo input.js carregado.
- [x] C06 - Modulo render.js carregado.

Os seis recursos foram carregados nos dois perfis testados.

Total de respostas HTTP 200 relatadas: 12.

Os registros HTTP foram consolidados a partir dos resultados
relatados durante a auditoria, sem transcricao literal homologada.

O script verifica automaticamente a resposta da navegacao
principal, mas nao cada resposta HTTP dos recursos.

Essas verificacoes complementam os cenarios de navegador
e nao constituem testes funcionais independentes.

## D. Ambiente tecnico

| Componente | Versao testada |
|---|---|
| Sistema operacional | Windows 11 |
| Git | 2.56.1.windows.2 |
| Node.js | 26.14.0 |
| NPM | 11.21.3 |
| Python | 3.15.2 |
| PIP | 26.2.2 |
| Playwright | 1.66.0 |
| Greenlet | 3.5.6 |
| Chromium | 160.0.8195.19 |

Manifesto de dependencias:

[requirements-dev.txt](../requirements-dev.txt).

## E. Consolidacao dos resultados

| Categoria | Executados | Aprovados | Falhas |
|---|---:|---:|---:|
| Testes unitarios Node.js | 12 | 12 | 0 |
| Desktop automatizado | 3 | 3 | 0 |
| Mobile emulado | 3 | 3 | 0 |
| Total | 18 | 18 | 0 |

Taxa de aprovacao automatizada: 100%.

Validacao manual homologada: 0/18.

Os resultados automatizados nao substituem os
criterios manuais M01 a M18.

## F. Validacoes complementares pendentes

- [ ] F01 - Executar validacao manual completa em desktop.
- [ ] F02 - Executar validacao em Android real.
- [ ] F03 - Verificar movimentacao efetiva por teclado.
- [ ] F04 - Verificar movimentacao efetiva por toque.
- [ ] F05 - Medir desempenho e estabilidade.
- [ ] F06 - Medir consumo de memoria.
- [ ] F07 - Avaliar cobertura dos testes automatizados.
- [ ] F08 - Testar encerramento dos recursos em situacoes excepcionais.
- [ ] F09 - Reproduzir o ambiente Python em ambiente virtual novo.
- [ ] F10 - Concluir auditoria de seguranca.
- [ ] F11 - Concluir homologacao arquitetural.
- [ ] F12 - Avaliar integracao controlada com a branch main.

Os itens complementares podem compartilhar evidencias
com os criterios manuais originais.

## G. Metas de desempenho

Metas exploratorias preservadas:

- FPS desejavel: 60.
- FPS sustentado minimo: 30.

Essas metas ainda nao foram comprovadas.

Nao existem medicoes homologadas de FPS, latencia
ou consumo de memoria.

## H. Parecer tecnico

A validacao automatizada foi aprovada no escopo testado.

A validacao manual permanece pendente de homologacao.

A aprovacao dos testes nao constitui garantia de
ausencia de defeitos ou vulnerabilidades.

As evidencias foram consolidadas a partir dos registros
tecnicos apresentados durante a auditoria.

Este complemento nao representa uma nova execucao
dos testes.

Nao enviar esta versao a CrazyGames.

Nao realizar merge com a branch main sem autorizacao.

Situacao comercial: NAO HOMOLOGADO.