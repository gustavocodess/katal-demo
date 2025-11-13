import _defineProperty from "@babel/runtime/helpers/esm/defineProperty";
export class AutoWidthAdjustingCellRenderer {
  constructor() {
    _defineProperty(this, "root", document.createElement('span'));
    _defineProperty(this, "renderer", void 0);
    _defineProperty(this, "resizeObserver", void 0);
    _defineProperty(this, "intervalId", void 0);
    return new Proxy(this, this);
  }
  get(target, prop) {
    return this[prop] || this.renderer?.[prop];
  }
  getGui() {
    return this.root;
  }
  init(params) {
    const resizeContainer = document.createElement('span');
    resizeContainer.classList.add('resize-container');
    resizeContainer.style.width = 'min-content';
    if (this.isClassBasedRenderer(params.renderer)) {
      const renderer = new params.renderer();
      renderer.init?.(params);
      resizeContainer.appendChild(renderer.getGui());
      this.renderer = renderer;
    } else {
      const renderResult = params.renderer(params);
      if (typeof renderResult === 'string') {
        resizeContainer.innerHTML = renderResult;
      } else {
        resizeContainer.appendChild(renderResult);
      }
    }
    this.root.appendChild(resizeContainer);
    const handleResize = () => {
      const {
        width
      } = resizeContainer.getBoundingClientRect();
      this.root.style.width = `${width}px`;
    };
    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
    resizeObserver?.observe(resizeContainer);
    this.intervalId = setInterval(handleResize, 250);
    handleResize();
  }
  destroy() {
    this.renderer?.destroy?.();
    this.resizeObserver?.disconnect();
    clearInterval(this.intervalId);
  }
  refresh(params) {
    return this.renderer?.refresh?.(params) ?? true;
  }
  isClassBasedRenderer(renderer) {
    return renderer.prototype?.getGui;
  }
}
//# sourceMappingURL=auto-width-adjusting-cell-renderer.js.map