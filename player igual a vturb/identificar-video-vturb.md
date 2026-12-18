# Como achar um vídeo da VTurb

## 1. Encontre o player no HTML da página

Abra o código-fonte da página e procure por `</vturb-smartplayer>`. Localize o `<script type="text/javascript">` de incorporação ao lado do elemento.

~~~html
<div class="l-banner__video">
	<vturb-smartplayer id="vid-69358f4ccc4bcb57b295a6fd" style="display: block; margin: 0 auto; width: 100%; "></vturb-smartplayer>
	<script type="text/javascript"> var s=document.createElement("script"); s.src="https://scripts.converteai.net/35072d26-6cd7-4e71-8e4f-5a625bc48a3a/players/69358f4ccc4bcb57b295a6fd/v4/player.js", s.async=!0,document.head.appendChild(s); </script>
</div>
~~~

## 2. Abra o script de incorporação

Copie o endereço definido em `s.src` e abra esse endereço no navegador.

~~~text
https://scripts.converteai.net/35072d26-6cd7-4e71-8e4f-5a625bc48a3a/players/69358f4ccc4bcb57b295a6fd/v4/player.js
~~~

## 3. Localize o endereço da capa

No conteúdo do script, procure por `poster.jpg` e copie a URL completa da capa.

~~~text
https://cdn.converteai.net/35072d26-6cd7-4e71-8e4f-5a625bc48a3a/69358f46e212f51b19a27bea/poster.jpg
~~~

## 4. Monte a URL da playlist

Na URL da capa, substitua apenas o nome do arquivo `poster.jpg` por `main.m3u8`, mantendo o restante do endereço.

~~~text
https://cdn.converteai.net/35072d26-6cd7-4e71-8e4f-5a625bc48a3a/69358f46e212f51b19a27bea/main.m3u8
~~~

## 5. Baixe o vídeo e prepare o arquivo

Para um vídeo que você tenha autorização para baixar, use a URL da playlist na [ferramenta de download citada no README](https://m3u8.dev/download). Se já tiver o vídeo em MP4, vá direto ao [guia de instalação do player](guia-de-instalacao.md), que mostra onde colocar o vídeo e a capa.

O vídeo de demonstração é creditado a [@eyeflyfilms](https://www.youtube.com/watch?v=cRZACArJNEM).
