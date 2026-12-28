// Código do favorito "📋 Copiar letra" (usado na página da música no letras.mus.br).
// O app transforma esta função em um link "javascript:" para arrastar à barra de favoritos.
window.COPIAR_LETRA = function () {
  var u = location.href;
  function aviso(msg, cor) {
    var d = document.createElement('div');
    d.textContent = msg;
    d.style.cssText = 'position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:2147483647;' +
      'background:' + cor + ';color:#fff;font:600 18px system-ui,sans-serif;padding:14px 22px;border-radius:12px;' +
      'box-shadow:0 6px 24px rgba(0,0,0,.35)';
    document.body.appendChild(d);
    setTimeout(function () { d.remove(); }, 2600);
  }
  if (!/letras\.mus\.br/.test(location.hostname)) { alert('Abra a página da música no letras.mus.br e clique de novo.'); return; }
  if (/traducao\.html/.test(u)) {
    aviso('Esta é a tradução. Abrindo a letra original… clique no favorito de novo.', '#b7791f');
    setTimeout(function () { location.href = u.replace(/traducao\.html.*$/, ''); }, 900);
    return;
  }
  var box = document.querySelector('.lyric-original');
  if (!box) { aviso('Não achei a letra nesta página.', '#c0392b'); return; }
  var estrofes = [].map.call(box.querySelectorAll('p'), function (p) {
    var c = p.cloneNode(true);
    [].forEach.call(c.querySelectorAll('br'), function (b) { b.replaceWith('\n'); });
    return c.textContent.trim();
  }).filter(Boolean);
  var titulo = ((document.querySelector('h1') || {}).innerText || '').trim();
  var txt = '[letras.mus.br] ' + titulo + '\n' + estrofes.join('\n\n');
  function ok() { aviso('✔ Letra copiada! Volte ao app e toque em Colar.', '#1e8e3e'); }
  function plano_b() {
    var t = document.createElement('textarea'); t.value = txt; document.body.appendChild(t);
    t.select(); document.execCommand('copy'); t.remove(); ok();
  }
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, plano_b);
  else plano_b();
};

// Código do favorito "🎸 Copiar cifra" (usado na página da música no cifraclub.com.br).
window.COPIAR_CIFRA = function () {
  function aviso(msg, cor) {
    var d = document.createElement('div');
    d.textContent = msg;
    d.style.cssText = 'position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:2147483647;' +
      'background:' + cor + ';color:#fff;font:600 18px system-ui,sans-serif;padding:14px 22px;border-radius:12px;' +
      'box-shadow:0 6px 24px rgba(0,0,0,.35)';
    document.body.appendChild(d);
    setTimeout(function () { d.remove(); }, 2600);
  }
  if (!/cifraclub\.com\.br/.test(location.hostname)) { alert('Abra a página da música no cifraclub.com.br e clique de novo.'); return; }
  var pre = document.querySelector('pre');
  if (!pre || !pre.querySelector('b')) { aviso('Não achei a cifra nesta página. Abra a música.', '#c0392b'); return; }
  var tudo = document.body.innerText;
  var tom = tudo.match(/Tom:?\s*([A-G][#b]?m?)(?![A-Za-zà-ú])/), capo = tudo.match(/capotraste[^\d\n]{0,12}(\d+)/i);
  var txt = '[cifraclub.com.br] ' + document.title.replace(/\s*[-|]\s*Cifra Club.*$/i, '').trim() +
    (tom ? ' | tom ' + tom[1] : '') + (capo ? ' | capo ' + capo[1] : '') + '\n' + pre.textContent.replace(/[\u200b-\u200d\u2060\ufeff]/g, '');
  function ok() { aviso('✔ Cifra copiada! Volte à música no HQ e toque em Colar cifra.', '#1e8e3e'); }
  function plano_b() {
    var t = document.createElement('textarea'); t.value = txt; document.body.appendChild(t);
    t.select(); var foi = document.execCommand('copy'); t.remove();
    if (foi) ok(); else aviso('Não consegui copiar. Selecione a cifra e copie com Ctrl+C.', '#c0392b');
  }
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, plano_b);
  else plano_b();
};
