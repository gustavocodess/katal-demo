import _defineProperty from "@babel/runtime/helpers/esm/defineProperty";
import { html } from 'lit-element';
import getString from '../strings';
export class SelectionActionBarHandler {
  constructor(rowsLength) {
    _defineProperty(this, "selectedRowCount", void 0);
    this.selectedRowCount = rowsLength;
  }
  renderBarContent(container) {
    return html` <span class="row-count-container"> <kat-badge label="${`${this.selectedRowCount} ${getString('dg-selected')}`}" type="info" part="selection-actionbar-row-count"></kat-badge> </span> <div class="action-bar-slot"> <slot name="selection-actionbar"></slot> </div> <button class="close-button" aria-label="${getString('dg-close')}" @click="${() => container.dispatchEvent(new Event('action-bar-closed'))}" part="selection-actionbar-close"> <kat-icon name="close" size="small"></kat-icon> </button> `;
  }
  firstUpdated(container) {
    this.dropDownToDropUp(container);
  }
  dropDownToDropUp(container) {
    let tries = 100;
    const timer = setInterval(() => {
      tries = tries - 1;
      const katDropDowns = container.querySelectorAll('kat-dropdown-button');
      if (katDropDowns.length > 0) {
        katDropDowns.forEach(button => {
          button.shadowRoot.querySelector('.options').setAttribute('style', 'bottom:100%; margin-bottom: 2px;');
        });
        clearInterval(timer);
      }
      if (tries <= 0) {
        clearTimeout(timer);
      }
    }, 200);
  }
}
//# sourceMappingURL=selection-action-bar-handler.js.map