const getPrivateLightDom = element => {
  let span = element.querySelector("span[slot='private-light-dom']");
  if (!span) {
    span = document.createElement('span');
    span.setAttribute('slot', 'private-light-dom');
    span.style.maxWidth = '0px';
    span.style.maxHeight = '0px';
    span.style.overflow = 'hidden';
    element.appendChild(span);
  }
  return span;
};
const isNeeded = (component, mapping) => typeof mapping.isNeeded === 'function' ? mapping.isNeeded(component) : mapping.isNeeded;
const getName = (component, mapping) => typeof mapping.name === 'function' ? mapping.name(component) : mapping.name;
const createFormInputElement = (component, mapping, spanDom) => {
  const input = document.createElement(mapping.tag);
  input.setAttribute('hidden', 'true');
  input.setAttribute('name', getName(component, mapping));
  spanDom.appendChild(input);
  return input;
};
const setupFormInputMappings = (component, formInputMapConfigs) => {
  const spanDom = getPrivateLightDom(component);
  spanDom.innerHTML = '';
  formInputMapConfigs.forEach(mapping => {
    isNeeded(component, mapping) && mapping.setup(component, createFormInputElement(component, mapping, spanDom));
  });
};
export const formInputMap = formInputMapConfigs => proto => {
  const fn = proto.descriptor.value;
  function doMapping(...args) {
    fn.apply(this, args);
    setupFormInputMappings(this, formInputMapConfigs);
  }
  proto.descriptor.value = doMapping;
  return proto;
};
//# sourceMappingURL=form-input-map.js.map