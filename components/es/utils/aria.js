const ANNOUNCE_TIMEOUT = 2000;
export function createAnnouncer(el) {
  let timeout = null;
  return msg => {
    el.innerText = msg;
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      el.innerText = '';
    }, ANNOUNCE_TIMEOUT);
  };
}
//# sourceMappingURL=aria.js.map