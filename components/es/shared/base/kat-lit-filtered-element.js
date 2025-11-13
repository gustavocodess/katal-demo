import _defineProperty from "@babel/runtime/helpers/esm/defineProperty";
import { html } from 'lit-html';
import { KatLitElement } from './kat-lit-element';
export class KatLitFilteredElement extends KatLitElement {
  constructor(slot, allowedTags) {
    super();
    _defineProperty(this, "allowedTags", void 0);
    _defineProperty(this, "_slot", void 0);
    _defineProperty(this, "_allowedTags", void 0);
    this._slot = slot;
    this._allowedTags = allowedTags;
  }
  connectedCallback() {
    this.slot = this._slot;
    this.allowedTags = this._allowedTags;
  }
  createRenderRoot() {
    return this;
  }
  render() {
    const elements = this.allowedTags?.map(tag => this.querySelectorAll(tag));
    return html`${elements}`;
  }
}
//# sourceMappingURL=kat-lit-filtered-element.js.map