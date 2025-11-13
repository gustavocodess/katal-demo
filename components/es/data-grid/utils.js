import _defineProperty from "@babel/runtime/helpers/esm/defineProperty";
const _stringToBoolean = value => {
  if (value !== '' && (!value || value.toLowerCase() === 'false')) return false;
  return true;
};
const _stringToArray = value => {
  try {
    return JSON.parse(value);
  } catch (e) {
    console.log(e);
    return [];
  }
};
const _stringToNumber = value => parseInt(value, 10);
class _Emitter {
  constructor() {
    _defineProperty(this, "listeners", new Set());
    _defineProperty(this, "emit", t => {
      for (const subscription of this.listeners.values()) subscription(t);
      return true;
    });
  }
  addListener(listener) {
    this.listeners.add(listener);
  }
  removeListener(listener) {
    this.listeners.delete(listener);
  }
}
export { _stringToBoolean, _stringToArray, _stringToNumber, _Emitter };
//# sourceMappingURL=utils.js.map