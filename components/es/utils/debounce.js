export const debounce = wait => proto => {
  const fn = proto.descriptor.value;
  const timeout = new WeakMap();
  function debounced(...args) {
    clearTimeout(timeout.get(this));
    timeout.set(this, setTimeout(() => {
      timeout.delete(this);
      fn.apply(this, args);
    }, wait));
  }
  proto.descriptor.value = debounced;
  return proto;
};
//# sourceMappingURL=debounce.js.map