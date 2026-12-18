nlo-params.js serve para repassar todos os parâmetros da página atual nos links <a> - basta carregá-lo na página. utmify faz algo parecido também (para quem a usa) mas podem perder alguns parâmetros e modificar outros (normalmente fazem isso com utm_source).

utmify também não repassa parâmetros através de redirecionamentos.

com este script, você pode utilizar redirectWithParams(<url aqui>) ao invés de window.location.href(<url aqui>) para repassar parâmetros nos redirecionamentos.
muito importante: não simplesmente substitua, às vezes têm alguma variável ou coisa do tipo na url, e vc precisa adaptar isso direito pra não quebrar seu funil.

parâmetros não são repassados em botões submit de formulários. se você tiver algum parâmetro do tipo "?produto=abcde" que é pode ser alterado durante a navegação, o filtre para que o repasse não sobrescreva (o repasse causaria problemas do tipo ?produto=abcde-produto1&produto=produto2&produto=produto3-la-vem-problema)