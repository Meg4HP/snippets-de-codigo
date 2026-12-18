/*
é muito irônico que arquivos em que mexi em 2024 reapareçam agora dois anos depois em arquivos alheios kkkk
pro azar da concorrência, melhorei muito. este trecho será desabilitado. tenho um cloaker melhor agora!

    let cloakerLink = 'https://borainvestir.b3.com.br/objetivos-financeiros/comprei-um-presente-pela-internet-e-nao-recebi-o-que-fazer/';

    // redireciona se não houver parâmetro utm_source ou se fbclid for igual ao valor específico. não lembro pq tinha isso! não tem pq "banir" um fbclid se ele não se repete e identifica apenas aquele id de clique em especifico
    function shouldRedirect() {
        const params = new URLSearchParams(window.location.search);
        const utmSourceExists = params.has('utm_source');

        const fbclidValue = params.get('fbclid');
        const fbclidTarget = 'exemploblablabla';

        if (!utmSourceExists || fbclidValue === fbclidTarget) {
            return true;
        }
        return false;
    }

    if (shouldRedirect()) {
        window.location.href = cloakerLink;
    }
*/

// desabilitar clique com botão direito do mouse
document.addEventListener('contextmenu', function(event) {
    event.preventDefault();
});

// desabilitar atalhos de teclado: Ctrl+S, Ctrl+U, Ctrl+P, Ctrl+C, Ctrl+X, Ctrl+I e Ctrl+Shift+I
document.addEventListener('keydown', function(keyboardEvent) {
    if (keyboardEvent.ctrlKey && (keyboardEvent.key === 's' || keyboardEvent.key === 'u' || keyboardEvent.key === 'p' || keyboardEvent.key === 'c' || keyboardEvent.key === 'x' || keyboardEvent.key === 'i' || (keyboardEvent.shiftKey && keyboardEvent.key === 'I'))) {
        keyboardEvent.preventDefault();
    }
    // F12 e Ctrl+Shift+J (dev tools)
    if (keyboardEvent.key === 'F12' || (keyboardEvent.ctrlKey && keyboardEvent.shiftKey && keyboardEvent.key === 'J')) {
        keyboardEvent.preventDefault();
    }
});

// desabilita a impressão
(function() {
    var hideContentBeforePrint = function() {
        document.body.style.display = 'none';
    };
    var restoreContentAfterPrint = function() {
        document.body.style.display = 'block';
    };

    if (window.matchMedia) {
        var printMediaQuery = window.matchMedia('print');
        printMediaQuery.addListener(function(mql) {
            if (mql.matches) {
                hideContentBeforePrint();
            } else {
                restoreContentAfterPrint();
            }
        });
    }

    window.onbeforeprint = hideContentBeforePrint;
    window.onafterprint = restoreContentAfterPrint;
})();

// Se não for celular redireciona
//nao preciso mais disso :P
/* function verificarLarguraDaTela() {
  const isMobile = /Android|iPhone/i.test(navigator.userAgent);
  const isSmallScreen = window.innerWidth <= 800;
  
  if (!isMobile || !isSmallScreen) {
        window.location.href = cloakerLink;
  }
}
window.addEventListener('load', verificarLarguraDaTela); */

//adicionado à página html, na head
//novos scripts - fecha a página se devtools tiver aberto e n deixa inspecionar
//<script disable-devtool-auto src="https://cdn.jsdelivr.net/npm/disable-devtool@latest"></script>

document.addEventListener("keydown", function (event) {
if (event.key === "F12") {
    event.preventDefault();
    window.close();
}

if (event.ctrlKey && event.shiftKey && event.key === "C") {
    event.preventDefault();
    window.close();
}

if (event.ctrlKey && event.key === "U") {
    event.preventDefault();
    window.close();
    }
});