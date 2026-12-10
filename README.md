# Neon Star Defender 4.0.0-alpha.1 — Core Engine Prototype
Protótipo experimental independente. Não homologado para publicação.

## Demonstração experimental

[Acessar demonstração do Neon Star Defender Reborn](https://ricardoappsbr.github.io/neon-star-defender-reborn/)

Versão experimental destinada à avaliação técnica.
Não representa uma versão comercial homologada.
## Requisitos técnicos

### Execução do jogo

- Navegador moderno com suporte a HTML5.
- Suporte a Canvas 2D.
- Suporte a JavaScript e módulos ES.
- Servidor HTTP local ou hospedagem web.
- Teclado ou dispositivo com suporte a Pointer Events.

### Ambiente de desenvolvimento e testes

- Node.js 22 para os testes automatizados.
- Python para execução do servidor HTTP local.
- Playwright e Chromium para os testes de navegador.

### Compatibilidade e desempenho

O protótipo foi projetado para execução em
navegadores desktop e dispositivos móveis.

Os requisitos mínimos de processador, memória RAM,
resolução e desempenho ainda não foram homologados.

A compatibilidade definitiva depende da conclusão
dos testes técnicos e funcionais.

## Executar
Extraia o ZIP em uma pasta nova. No Windows, com Python instalado, abra o terminal nessa pasta e execute `python -m http.server 8000`. Abra http://localhost:8000 no Chrome. Alternativamente publique os arquivos em um repositório GitHub Pages separado, com index.html na raiz. Não substitua o repositório de produção 3.3.3. Módulos ES exigem servidor HTTP; abrir index.html diretamente pode falhar. No Android, acesse a URL do ambiente de teste pelo Chrome.

## Controles
WASD/setas ou pressione e arraste no campo de combate; disparo automático. Pause/Resume interrompe a simulação; perda de foco pausa. Três pontos de vida; 100 pontos por inimigo destruído por disparo. Retry reinicia a partida.

## Arquitetura
- core.js: estado, relógio fixo 60 Hz, movimentação com velocidade 345 (valor reaproveitado da configuração Vanguard 3.3.3), colisão segmento-círculo, inimigos, projéteis e pool de 240 partículas.
- input.js: teclado e Pointer Events convertidos em alvo comum; velocidade limitada no núcleo.
- render.js: Canvas 2D, nave geométrica original desenhada por código, estrelas em paralaxe simples, cenário único, resolução ajustada à tela e DPR limitado a 2.
- main.js: ciclo requestAnimationFrame, pausa, interface e diagnóstico de FPS médio em janelas de aproximadamente 0,5 s.
- Clock limita recuperação a 6 passos por quadro; sob carga a simulação pode ficar mais lenta. Colisão varrida considera alvo na posição atual, não movimento relativo contínuo. Área lógica varia de 300 a 1600 de largura, altura 800; equilíbrio entre telas ainda não validado.

## Testes
Node 22: `npm test` (sem dependências externas). 12 testes passaram; log em tests/node-results.txt. Browser: `python tests/browser.py` exige Playwright e Chromium; ajuste caminho do executável conforme instalação. Tentativa bloqueada pelo ambiente (ERR_BLOCKED_BY_ADMINISTRATOR); nenhum teste de navegador concluído. Não há medições reais de FPS, latência ou memória.

## Preservação e escopo
ZIP 3.3.3 original não alterado: SHA-256 antes e depois 546267eb3dea7bc79e4167ef306b89854e405136ab4a25ad67bec1023ce43154. Inspecionada configuração original de nave e Canvas. Reconstrução do núcleo; reaproveitamento de serviços antigos adiado. Sem áudio, SDK, persistência, Overdrive, chefes ou migração nesta alpha. Interface em inglês; documentação em português. Nenhum recurso gráfico externo. Não é garantia de exclusividade artística ou aprovação comercial.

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

### Validações pendentes

- Testes automatizados de navegador.
- Compatibilidade entre dispositivos.
- Medições de desempenho.
- Avaliação da experiência dos jogadores.
- Auditoria técnica e de segurança.
- Homologação comercial.

## Capturas de tela

Imagens reais do protótipo experimental.

### Tela inicial

![Tela inicial](./neon-star-defender-reborn/docs/screenshots/tela-inicial.png)

### Combate

![Combate](./neon-star-defender-reborn/docs/screenshots/combate.png)

### Sistema de pausa

![Pausa](./neon-star-defender-reborn/docs/screenshots/pausa.png)

### Execução no Android

![Android](./neon-star-defender-reborn/docs/screenshots/android.png)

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

