// Approve unlocks only after that prompt was on screen from the top and scrolled to its end.
(function (root) {
  function createApproveGate(textEl) {
    let shownId = null;
    let readId = null;
    return function canApprove(id) {
      // A hidden card measures 0 and must not count as read.
      if (id === null || textEl.clientHeight === 0) return false;
      if (shownId !== id) {
        textEl.scrollTop = 0;
        shownId = id;
      }
      if (textEl.scrollHeight - textEl.clientHeight - textEl.scrollTop <= 2) readId = id;
      return readId === id;
    };
  }
  if (typeof module !== "undefined") module.exports = { createApproveGate };
  else root.createApproveGate = createApproveGate;
})(this);
