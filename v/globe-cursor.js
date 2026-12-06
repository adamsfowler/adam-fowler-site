/* Adam Fowler – the globe cursor for the turning works (chosen Dec 6 2026): a pale globe that shrinks and turns grey while held.
   Put class "globe" on anything that turns when dragged; model-viewer elements get it inside their own shadow too. */
(function () {
  var UP = 'url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2244%22%20height%3D%2244%22%20viewBox%3D%220%200%2044%2044%22%3E%3Ccircle%20cx%3D%2222%22%20cy%3D%2222%22%20r%3D%2214%22%20fill%3D%22%23fff%22%20fill-opacity%3D%220.45%22%20stroke%3D%22%231d1d1b%22%20stroke-width%3D%221.2%22/%3E%3Cpath%20d%3D%22M8%2022%20Q22%2029%2036%2022%22%20fill%3D%22none%22%20stroke%3D%22%231d1d1b%22%20stroke-width%3D%221.2%22/%3E%3C/svg%3E") 22 22, grab', DOWN = 'url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2244%22%20height%3D%2244%22%20viewBox%3D%220%200%2044%2044%22%3E%3Ccircle%20cx%3D%2222%22%20cy%3D%2222%22%20r%3D%2211%22%20fill%3D%22%238a8a86%22%20fill-opacity%3D%220.55%22%20stroke%3D%22%231d1d1b%22%20stroke-width%3D%221.2%22/%3E%3Cpath%20d%3D%22M11%2022%20Q22%2027.5%2033%2022%22%20fill%3D%22none%22%20stroke%3D%22%231d1d1b%22%20stroke-width%3D%221.2%22/%3E%3C/svg%3E") 22 22, grabbing';
  var css = '.globe{cursor:' + UP + '}.globe.held,.globe:active{cursor:' + DOWN + '}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  function hold(el) {
    el.addEventListener('pointerdown', function () { el.classList.add('held'); });
    var off = function () { el.classList.remove('held'); };
    window.addEventListener('pointerup', off); window.addEventListener('pointercancel', off);
  }
  function mv(el) {                                   // model-viewer sets its own grab cursor inside its shadow DOM
    var put = function () {
      if (!el.shadowRoot || el.shadowRoot.querySelector('style[data-globe]')) return !!el.shadowRoot;
      var s = document.createElement('style'); s.setAttribute('data-globe', '');
      s.textContent = '.userInput,canvas{cursor:' + UP + ' !important}:host(.held) .userInput,:host(.held) canvas{cursor:' + DOWN + ' !important}';
      el.shadowRoot.appendChild(s); return true;
    };
    if (!put()) customElements.whenDefined('model-viewer').then(function () { setTimeout(put, 0); });
  }
  function init() {
    document.querySelectorAll('.globe').forEach(function (el) { hold(el); if (el.tagName === 'MODEL-VIEWER') mv(el); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
