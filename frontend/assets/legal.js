// Language for the policy pages: the same 5 languages and the same saved choice (gsp_lang) as the home page.
(function () {
  var ok = ['ta', 'en', 'kn', 'te', 'hi'], sel = document.getElementById('langSel'), saved = 'ta';
  try { saved = localStorage.getItem('gsp_lang') || 'ta'; } catch (e) {}
  function show(l) {
    if (ok.indexOf(l) < 0) l = 'ta';
    document.documentElement.lang = l;
    sel.value = l;
    var t = document.querySelector('title');
    if (t && t.dataset[l]) t.textContent = t.dataset[l];
  }
  show(saved);
  sel.addEventListener('change', function () {
    show(sel.value);
    try { localStorage.setItem('gsp_lang', sel.value); } catch (e) {}
  });
})();
