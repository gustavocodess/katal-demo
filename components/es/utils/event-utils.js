import { Keys } from '../shared/base';
export function isActionableEvent(e) {
  if (e.type === 'click') {
    return true;
  }
  if (e.type === 'keydown') {
    if (Keys.Confirm.includes(e.keyCode)) {
      return true;
    }
  }
  return false;
}
export function isTabNext(e) {
  return e.keyCode === Keys.Tab && !e.shiftKey;
}
export function isTabPrevious(e) {
  return e.keyCode === Keys.Tab && e.shiftKey;
}
export function createEventManager(events) {
  const targets = new Set();
  return {
    on(target) {
      if (!targets.has(target)) {
        targets.add(target);
        events.forEach(e => target.addEventListener(...e));
      }
    },
    off(target) {
      if (targets.has(target)) {
        events.forEach(e => target.removeEventListener(...e));
        targets.delete(target);
      }
    },
    set(target, val) {
      if (val) {
        this.on(target);
      } else {
        this.off(target);
      }
    }
  };
}
//# sourceMappingURL=event-utils.js.map