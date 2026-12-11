# Neon Star Defender 4.0.0-alpha.1 — Core Engine Prototype

Protótipo experimental independente de um jogo de combate
espacial desenvolvido com tecnologias web.

Não homologado para publicação comercial.

## Demonstração experimental

[Acessar demonstração do Neon Star Defender Reborn](https://ricardoappsbr.github.io/neon-star-defender-reborn/)

Versão experimental destinada à avaliação técnica.
Não representa uma versão comercial homologada.

A demonstração pública utiliza a branch main.
As alterações arquiteturais e técnicas são desenvolvidas
separadamente na branch refactor/modular.

## Requisitos técnicos

### Execução do jogo

- Navegador moderno com suporte a HTML5.
- Suporte a Canvas 2D.
- Suporte a JavaScript e módulos ES.
- Servidor HTTP local ou hospedagem web.
- Teclado ou dispositivo com suporte a Pointer Events.

### Ambiente de desenvolvimento e testes

Ambiente utilizado na validação técnica de 11/12/2026:

| Componente | Versão testada |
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

Node.js 22 foi indicado na documentação original.
A validação mais recente foi realizada com Node.js 26.14.0.

As versões acima representam o ambiente testado,
não requisitos mínimos de compatibilidade.

### Compatibilidade e desempenho

O protótipo foi projetado para execução em
navegadores desktop e dispositivos móveis.

Os requisitos mínimos de processador, memória RAM,
resolução e desempenho ainda não foram homologados.

A compatibilidade definitiva depende da conclusão
dos testes técnicos e funcionais.

## Estrutura do projeto

```text
neon-star-defender-reborn/
├── docs/
│   ├── CHECKLIST.md
│   └── screenshots/
├── src/
│   ├── core.js
│   ├── input.js
│   ├── main.js
│   └── render.js
├── tests/
│   ├── browser.py
│   ├── browser-results.txt
│   ├── core.test.js
│   └── node-results.txt
├── .gitignore
├── index.html
├── LICENSE
├── package.json
├── README.md
├── requirements-dev.txt
└── style.css
```

## Executar localmente

Abra o terminal na pasta raiz do projeto.

No Windows, com Python instalado, execute:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Abra no navegador:

```text
http://127.0.0.1:8000
```

Para encerrar o servidor, pressione Ctrl+C.

Módulos ES exigem servidor HTTP ou hospedagem adequada.
Abrir index.html diretamente pode falhar.

O servidor acima é restrito ao próprio computador.

Para validar a branch refactor/modular em Android real,
utilize um ambiente de teste autorizado que disponibilize
os arquivos dessa branch.

A demonstração pública utiliza a branch main e não
substitui a validação da versão modular.

Não substitua o repositório de produção 3.3.3.

## Controles

- WASD ou setas direcionais: movimentação.
- Mouse pressionado e arrastado: controle da nave.
- Toque arrastado: controle em dispositivos móveis.
- Disparo automático.
- Pause/Resume: pausa e retomada.
- Perda de foco: pausa da simulação.
- Retry: reinício da partida.

A nave possui três pontos de vida.
Cada inimigo destruído por disparo soma 100 pontos.

## Arquitetura

### src/core.js

Responsável pelo estado do jogo, relógio fixo de 60 Hz,
movimentação com velocidade 345, colisões, inimigos,
projéteis e pool de 240 partículas.

O valor de velocidade foi reaproveitado da configuração
Vanguard da versão 3.3.3.

### src/input.js

Responsável pelos controles de teclado e Pointer Events,
convertidos em um alvo comum.

A velocidade é limitada pelo núcleo de simulação.

### src/render.js

Responsável pela renderização Canvas 2D, nave geométrica
desenhada por código, estrelas em paralaxe simples,
cenário único e adaptação da resolução.

O DPR é limitado a 2.

### src/main.js

Responsável pelo ciclo requestAnimationFrame,
pausa, interface e diagnóstico de FPS médio em
janelas de aproximadamente 0,5 segundo.

### Limitações arquiteturais

- Clock limita a recuperação a seis passos por quadro.
- Sob carga, a simulação pode ficar mais lenta.
- A colisão varrida considera o alvo na posição atual,
  não o movimento relativo contínuo.
- A área lógica varia de 300 a 1600 de largura,
  com altura de 800.
- O equilíbrio entre diferentes telas ainda não
  foi homologado.

## Testes automatizados

### Testes unitários Node.js

Não exigem dependências externas do NPM.

Execute:

```powershell
npm.cmd test
```

Em ambientes compatíveis, também pode ser utilizado:

```text
npm test
```

O uso de npm.cmd no Windows permite executar o NPM
sem alterar a política de execução do PowerShell.

### Preparação dos testes de navegador

Crie um ambiente virtual Python:

```powershell
python -m venv .venv
```

Instale as dependências de desenvolvimento nas versões
registradas no manifesto requirements-dev.txt:

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements-dev.txt
```

Instale o Chromium gerenciado pelo Playwright:

```powershell
.\.venv\Scripts\python.exe -m playwright install chromium
```

Verifique as dependências:

```powershell
.\.venv\Scripts\python.exe -m pip check
```

Execute os testes:

```powershell
.\.venv\Scripts\python.exe .\tests\browser.py
```

Não é necessário ativar manualmente o ambiente virtual
para executar esses comandos.

O script utiliza Chromium gerenciado pelo Playwright,
servidor HTTP local em loopback, porta dinâmica,
solicitação de ativação do sandbox e encerramento
estruturado dos recursos.

Não é necessário configurar um caminho fixo para
o executável do Chromium.

## Resultados da validação técnica

Data: 11/12/2026.

Branch: refactor/modular.

Commit da correção dos testes:

`20042bd99533a8fe7d663418c9f81fe372f41ddf`

Os testes foram executados antes da criação desse commit,
com a correção presente no ambiente local.

| Categoria | Executados | Aprovados | Falhas |
|---|---:|---:|---:|
| Testes unitários Node.js | 12 | 12 | 0 |
| Cenários desktop | 3 | 3 | 0 |
| Cenários mobile emulados | 3 | 3 | 0 |
| Total | 18 | 18 | 0 |

Também foram relatadas 12 respostas HTTP 200
durante o carregamento dos recursos do jogo.

Esses registros foram consolidados a partir dos resultados
relatados, sem transcrição literal homologada.
O script verifica automaticamente a resposta da navegação
principal, mas não cada resposta HTTP dos recursos.

### Cenários de navegador aprovados

- Inicialização e diagnóstico em desktop.
- Pausa e retomada em desktop.
- Evento de teclado sem exceção JavaScript detectada.
- Inicialização e diagnóstico em mobile emulado.
- Pausa e retomada em mobile emulado.
- Evento de toque sem exceção JavaScript detectada.

### Registros de evidências

- [Testes de navegador](./tests/browser-results.txt)
- [Testes Node.js](./tests/node-results.txt)
- [Checklist de validação manual](./docs/CHECKLIST.md)

Os registros históricos serão preservados e complementados
com as evidências da validação mais recente.

### Histórico dos testes de navegador

Uma tentativa anterior foi bloqueada pelo ambiente
com o erro ERR_BLOCKED_BY_ADMINISTRATOR.

Em 11/12/2026, os testes de navegador foram concluídos
com sucesso no ambiente Windows validado.

### Limitações da validação

- A posição efetiva da nave após os comandos de entrada
  não foi verificada pelos testes de navegador.
- A emulação mobile não substitui testes em Android real.
- O encerramento dos recursos em situações excepcionais
  ainda não foi testado deliberadamente.
- Não existem medições homologadas de FPS, latência
  ou consumo de memória.
- A aprovação dos testes não representa garantia
  de ausência de defeitos ou vulnerabilidades.

## Preservação e escopo

ZIP 3.3.3 original não alterado.

SHA-256 histórico registrado antes e depois da intervenção original:

```text
546267eb3dea7bc79e4167ef306b89854e405136ab4a25ad67bec1023ce43154
```

Esse valor constitui evidência histórica e não foi
recalculado nesta revisão documental.

Foi inspecionada a configuração original de nave e Canvas.

Esta versão representa uma reconstrução do núcleo.
O reaproveitamento de serviços antigos foi adiado.

Não estão incluídos nesta alpha:

- Áudio.
- SDK de plataformas.
- Persistência.
- Overdrive.
- Chefes.
- Migração de dados.

Interface em inglês e documentação em português.

Nenhum recurso gráfico externo foi utilizado,
conforme o registro original do projeto.

Isso não constitui garantia de exclusividade
artística ou aprovação comercial.

## Status do desenvolvimento

- Versão: 4.0.0-alpha.1.
- Estágio: protótipo experimental.
- Arquitetura: Core Engine Prototype.
- Situação comercial: não homologado.

### Recursos implementados

- Núcleo de simulação.
- Movimentação da nave.
- Disparos automáticos.
- Sistema de colisões.
- Renderização Canvas 2D.
- Controles por teclado e toque.
- Sistema de pausa e reinício.

### Validações concluídas

- Reorganização modular dos arquivos.
- Validação sintática dos módulos JavaScript.
- Verificação das importações locais.
- Testes unitários Node.js.
- Testes automatizados de navegador em Windows.
- Testes desktop e mobile emulados.

### Validações pendentes

- Validação manual completa em desktop.
- Validação em dispositivos Android reais.
- Compatibilidade entre diferentes dispositivos.
- Medições de desempenho.
- Avaliação da experiência dos jogadores.
- Auditoria técnica e de segurança completa.
- Homologação arquitetural definitiva.
- Integração controlada com a branch principal.
- Homologação comercial.

## Capturas de tela

Imagens reais do protótipo experimental.

### Tela inicial

![Tela inicial](./docs/screenshots/tela-inicial.png)

### Combate

![Combate](./docs/screenshots/combate.png)

### Sistema de pausa

![Pausa](./docs/screenshots/pausa.png)

### Execução no Android

![Android](./docs/screenshots/android.png)

## Licenciamento e propriedade intelectual

Copyright © 2026 Ricardo (RicardoAppsBr).

Todos os direitos reservados sobre os componentes
originais de titularidade do autor.

Este projeto adota uma estratégia de licenciamento
proprietário e não é disponibilizado sob uma
licença de código aberto.

Consulte o arquivo [LICENSE](./LICENSE) para
informações sobre as condições de utilização.

Componentes de terceiros permanecem sujeitos
às respectivas licenças.

O repositório público destina-se à apresentação
profissional, avaliação técnica e demonstração
experimental.

O projeto ainda não está homologado para
distribuição comercial.