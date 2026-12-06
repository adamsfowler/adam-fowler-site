/* Adam Fowler – the globe cursor for the turning works (chosen Dec 6 2026): a pale globe that shrinks and turns grey while held.
   Put class "globe" on anything that turns when dragged; model-viewer elements get it inside their own shadow too. */
(function () {
  var UP = "grab", DOWN = "grabbing";   // Adam (Dec 6): keep the standard hand for now. The globe was: pale globe that shrinks and turns grey (see git history)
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
