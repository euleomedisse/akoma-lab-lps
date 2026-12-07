/* Akoma · e-mail de empresa
   Um só lugar pra todas as páginas com formulário de lead.
   Bloqueia provedor grátis (gmail, hotmail, uol e por aí) e domínio temporário.
   Trata maiúsculas e subdomínio: GMAIL.com e foo.mailinator.com caem fora.
   A lista temporária grande mora em dominios-descartaveis.js.
   Não há servidor neste repositório: quem desliga o JavaScript, ou abre o PDF direto, passa. */
(function (root) {
  'use strict';

  var LIVRES = [
    'gmail.com', 'googlemail.com',
    'hotmail.com', 'hotmail.com.br', 'hotmail.co.uk', 'hotmail.fr', 'hotmail.es', 'hotmail.it', 'hotmail.de',
    'outlook.com', 'outlook.com.br', 'outlook.pt', 'outlook.fr', 'outlook.es', 'outlook.de', 'outlook.it',
    'live.com', 'live.com.br', 'live.fr', 'live.co.uk', 'msn.com',
    'yahoo.com', 'yahoo.com.br', 'yahoo.co.uk', 'yahoo.fr', 'yahoo.es', 'yahoo.de', 'yahoo.it', 'yahoo.ca',
    'yahoo.com.ar', 'yahoo.com.mx', 'yahoo.co.jp', 'ymail.com', 'rocketmail.com',
    'icloud.com', 'me.com', 'mac.com',
    'bol.com.br', 'uol.com.br', 'uol.com', 'terra.com.br', 'terra.com',
    'ig.com.br', 'globo.com', 'globomail.com', 'r7.com', 'zipmail.com.br',
    'oi.com.br', 'pop.com.br', 'ibest.com.br', 'superig.com.br', 'brturbo.com.br',
    'click21.com.br', 'veloxmail.com.br',
    'aol.com', 'aol.com.br',
    'proton.me', 'protonmail.com', 'pm.me', 'protonmail.ch',
    'gmx.com', 'gmx.net', 'gmx.de', 'gmx.at', 'gmx.ch',
    'mail.com', 'email.com', 'inbox.com',
    'zoho.com', 'yandex.com', 'yandex.ru', 'ya.ru', 'mail.ru',
    'qq.com', '163.com', '126.com', 'naver.com',
    'tutanota.com', 'tuta.com',
    'sapo.pt', 'clix.pt'
  ];

  /* Famosos, mesmo se a lista grande não carregar. A lista grande entra por cima. */
  var TEMP_BASE = [
    'mailinator.com', '10minutemail.com', '10minutemail.net', '10minutemail.de',
    'guerrillamail.com', 'guerrillamailblock.com', 'guerrillamail.info', 'guerrillamail.biz',
    'guerrillamail.de', 'guerrillamail.net', 'guerrillamail.org', 'sharklasers.com', 'grr.la',
    'yopmail.com', 'yopmail.fr', 'yopmail.net', 'trashmail.com', 'temp-mail.org',
    'tempmail.com', 'dispostable.com', 'maildrop.cc', 'getnada.com', 'throwaway.email',
    'mailnesia.com', 'moakt.com', 'spamgourmet.com', 'fakeinbox.com'
  ];

  function mapa(lista) {
    var o = Object.create(null);
    for (var i = 0; i < lista.length; i++) o[lista[i]] = 1;
    return o;
  }

  var livres = mapa(LIVRES);
  var temps = mapa(TEMP_BASE);
  var extra = root.AKOMA_DOMINIOS_TEMP;
  if (extra && extra.length) {
    for (var i = 0; i < extra.length; i++) temps[String(extra[i]).toLowerCase()] = 1;
  }

  function dominioDe(email) {
    var s = String(email || '').trim().toLowerCase();
    if (!s || /\s/.test(s)) return '';
    var at = s.lastIndexOf('@');
    if (at <= 0 || at !== s.indexOf('@') || at === s.length - 1) return '';
    var local = s.slice(0, at);
    if (!local || local.charAt(0) === '.' || local.charAt(local.length - 1) === '.') return '';
    var dom = s.slice(at + 1).replace(/\.+$/, '').replace(/^\.+/, '');
    if (!dom || dom.indexOf('..') >= 0) return '';
    try { dom = new URL('http://' + dom).hostname; } catch (e) { return ''; }
    dom = String(dom || '').replace(/\.$/, '');
    if (!dom || dom.indexOf('.') < 0) return '';
    return dom;
  }

  function listado(dominio, tabela) {
    var partes = dominio.split('.');
    for (var i = 0; i < partes.length - 1; i++) {
      if (tabela[partes.slice(i).join('.')]) return true;
    }
    return false;
  }

  function motivo(email) {
    var dom = dominioDe(email);
    if (!dom) return 'invalido';
    if (listado(dom, livres)) return 'livre';
    if (listado(dom, temps)) return 'temporario';
    return '';
  }

  root.AkomaEmail = {
    mensagem: 'Esse e-mail é pessoal ou temporário. A gente precisa do e-mail da sua empresa.',
    motivo: motivo,
    dominio: dominioDe
  };
})(typeof window !== 'undefined' ? window : globalThis);
