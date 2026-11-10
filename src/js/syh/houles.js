/**
 * Namespace Houlès, exposé globalement en `window.Houles` (voir syh.js) — pont entre la feature
 * SYH et le JS hors JS Toolkit du client (panier, pricing réel...), qui reste hors périmètre SYH.
 */
const Houles = {
  /**
   * Exemple de méthode exposée. Essaie `window.Houles.hello()` en console.
   *
   * @param {string} [name]
   */
  hello(name = 'Houlès') {
    console.log(`[window.Houles] Hello, ${name} !`);
  },
};

console.log('[SYH] window.Houles est prêt — essaie window.Houles.hello() dans la console.');

export default Houles;
