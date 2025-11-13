const idPrefix = 'katal-id-';
let num = 0;
export function nextUniqueId() {
  return `${idPrefix}${num++}`;
}
//# sourceMappingURL=unique-id.js.map