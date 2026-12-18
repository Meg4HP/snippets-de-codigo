# Guia de instalação do player

## 1. Organize os arquivos

Coloque `player.css`, `player.js` e `sound.svg` ao lado do HTML que vai carregar o player.
Crie a pasta `video` nesse mesmo local e adicione seu vídeo como `video.mp4`, e a imagem de capa como `cover.jpg`.

```text
pagina.html
player.css
player.js
sound.svg
video/
  video.mp4
  cover.jpg
```

## 2. Carregue o CSS

Adicione esta linha antes de fechar o `<head>`.

```html
<link rel="stylesheet" href="player.css">
```

## 3. Insira o player

Cole este bloco no `<body>`, no local em que o player deve aparecer. Preserve os IDs usados pelo JavaScript.

```html
<div class="video-wrap">
    <div id="player-wrap">

      <video id="vid" preload="auto" playsinline webkit-playsinline></video>

      <div id="loading">
        <div class="spinner"></div>
        <div id="load-pct">50%</div>
      </div>

      <div id="poster-wrap"></div>

      <div id="autoplay-overlay" class="hidden">
        <div class="ao-box">
          <div class="ao-title">Seu vídeo já começou</div>
          <img class="ao-icon" src="sound.svg">
          <div class="ao-sub">Clique para ouvir</div>
        </div>
      </div>

      <div id="resume-dialog" class="hidden">
        <div class="rd-box">
          <div class="rd-title">Você já começou a assistir esse vídeo</div>
          <div class="rd-btns">
            <button id="btn-replay">Assistir do início?</button>
            <button id="btn-resume" class="primary">Continuar assistindo?</button>
          </div>
        </div>
      </div>

      <div id="controls">
        <div id="progress-wrap">
          <div id="progress-bg"></div>
          <div id="fake-bar"></div>
          <div id="real-bar"></div>
        </div>

        <div class="ctrl-row">
          <button class="ctrl-btn" id="btn-play" title="Play/Pause">
            <svg id="icon-play" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            <svg id="icon-pause" viewBox="0 0 24 24" style="display:none"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
          </button>

          <div id="vol-wrap">
            <button class="ctrl-btn" id="btn-mute" title="Mute">
              <svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/></svg>
            </button>
            <input type="range" id="vol-slider" min="0" max="1" step="0.05" value="1">
          </div>

          <span id="time-display">0:00 / 0:00</span>
          <div class="spacer"></div>

          <button class="ctrl-btn" id="btn-fs" title="Fullscreen">
            <svg viewBox="0 0 24 24"><path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>
          </button>
        </div>
      </div>

    </div>
</div>
```

## 4. Carregue o JavaScript

Adicione esta linha depois do HTML do player, antes de fechar o `</body>`.

```html
<script src="player.js"></script>
```

## 5. Teste a instalação

Abra a página no navegador e confira se a capa aparece e o vídeo reproduz. Se algum arquivo não carregar, confira os nomes e caminhos da estrutura acima. O [index.html](index.html) mostra uma instalação completa.
