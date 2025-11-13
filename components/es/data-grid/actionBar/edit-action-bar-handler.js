import { html } from 'lit-element';
import getString from '../strings';
export class EditActionBarHandler {
  renderBarContent(container) {
    return html`<kat-button class="cancel-bulk-edit" variant="secondary" label="${getString('dg-cancel')}" data-func="cancel" @click="${() => container.dispatchEvent(new Event('cancel-bulk-edit'))}" part="edit-actionbar-cancel"></kat-button> <kat-button class="save-bulk-edit" label="${getString('dg-save')}" data-func="save" @click="${() => container.dispatchEvent(new Event('save-bulk-edit'))}" part="edit-actionbar-save"></kat-button>`;
  }
  firstUpdated() {}
}
//# sourceMappingURL=edit-action-bar-handler.js.map