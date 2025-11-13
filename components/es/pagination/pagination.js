import _decorate from "@babel/runtime/helpers/esm/decorate";
import { classMap } from 'lit-html/directives/class-map';
import { html, property } from 'lit-element';
import { Keys, KatLitElement, register, coerceToNumber, event } from '../shared/base';
import { ifNotNull } from '../utils/directives';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./pagination.lit.css.js";
import getString from './strings';
const MAX_PAGER_SEGMENTS = 7;
const MAX_DIFF_FROM_ENDPOINTS = 4;
export let KatPagination = _decorate([register('kat-pagination')], function (_initialize, _KatLitElement) {
  class KatPagination extends _KatLitElement {
    constructor(...args) {
      super(...args);
      _initialize(this);
    }
  }
  return {
    F: KatPagination,
    d: [{
      kind: "field",
      key: "__totalItems",
      value() {
        return 1;
      }
    }, {
      kind: "field",
      key: "__itemsPerPage",
      value() {
        return 10;
      }
    }, {
      kind: "field",
      key: "__page",
      value() {
        return 1;
      }
    }, {
      kind: "field",
      decorators: [event('page-changed')],
      key: "_pagechanged",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('change')],
      key: "_change",
      value: void 0
    }, {
      kind: "field",
      decorators: [event('items-per-page-change')],
      key: "_itemsPerPageChange",
      value: void 0
    }, {
      kind: "get",
      decorators: [property({
        attribute: 'total-items',
        type: Number
      })],
      key: "totalItems",
      value: function totalItems() {
        return this.__totalItems;
      }
    }, {
      kind: "set",
      key: "totalItems",
      value: function totalItems(val) {
        const oldVal = this.totalItems;
        this.__totalItems = coerceToNumber(val);
        this.requestUpdate('totalItems', oldVal);
      }
    }, {
      kind: "get",
      decorators: [property({
        attribute: 'items-per-page',
        type: Number
      })],
      key: "itemsPerPage",
      value: function itemsPerPage() {
        return this.__itemsPerPage;
      }
    }, {
      kind: "set",
      key: "itemsPerPage",
      value: function itemsPerPage(val) {
        const oldVal = this.__itemsPerPage;
        this.__itemsPerPage = coerceToNumber(val);
        this.requestUpdate('itemsPerPage', oldVal);
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'items-per-page-options',
        type: Array
      })],
      key: "itemsPerPageOptions",
      value() {
        return [10, 25, 50];
      }
    }, {
      kind: "get",
      decorators: [property({
        type: Number
      })],
      key: "page",
      value: function page() {
        return this.__page;
      }
    }, {
      kind: "set",
      key: "page",
      value: function page(val) {
        const oldVal = this.__page;
        this.__page = coerceToNumber(val);
        this.requestUpdate('page', oldVal);
      }
    }, {
      kind: "field",
      decorators: [property({
        attribute: 'open-ended',
        type: Boolean
      })],
      key: "openEnded",
      value() {
        return false;
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "variant",
      value() {
        return 'base';
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "locale",
      value: void 0
    }, {
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, _styles];
      }
    }, {
      kind: "get",
      key: "totalPages",
      value: function totalPages() {
        return Math.ceil(this.totalItems / (this.itemsPerPage || 1));
      }
    }, {
      kind: "method",
      key: "handleKeydown",
      value: function handleKeydown(e) {
        if (e.keyCode === Keys.Enter || e.keyCode === Keys.Space) {
          e.preventDefault();
          e.target.click();
          return;
        }
        const isLeft = e.keyCode === Keys.ArrowLeft;
        const isRight = e.keyCode === Keys.ArrowRight;
        if (isLeft || isRight) {
          e.preventDefault();
          let n = e.target;
          const next = () => {
            if (isLeft) {
              return n = n.previousElementSibling;
            }
            return n = n.nextElementSibling;
          };
          while (next() && n.classList.contains('ellipsis')) {}
          if (n) {
            n.focus();
          }
        }
      }
    }, {
      kind: "method",
      key: "handleNavClick",
      value: function handleNavClick(e) {
        if (!e.currentTarget.previousElementSibling) {
          if (this.page > 1) {
            this.page--;
            this._pageChanged();
          }
        } else {
          if (this.page < this.totalPages || this.openEnded) {
            this.page++;
            this._pageChanged();
          }
        }
      }
    }, {
      kind: "method",
      key: "handlePageClick",
      value: function handlePageClick(e) {
        const pageClicked = parseInt(e.currentTarget.dataset.page);
        if (pageClicked !== this.page) {
          this.page = pageClicked;
          this._pageChanged();
        }
      }
    }, {
      kind: "method",
      key: "_pageChanged",
      value: function _pageChanged() {
        this._pagechanged.emit({
          page: this.page
        });
        this._change.emit({
          page: this.page
        });
      }
    }, {
      kind: "method",
      key: "_generatePages",
      value: function _generatePages() {
        const currentPage = this.page;
        const pages = [];
        const generatePages = (startPageInclusive, endPageExclusive) => {
          for (let i = startPageInclusive; i <= endPageExclusive; ++i) {
            const selected = i === currentPage;
            pages.push(html` <li part="${`pagination-page-${i}`}" tabindex="${selected ? '-1' : '0'}" data-page="${i}" aria-current="${ifNotNull(selected ? 'true' : null)}" class="${classMap({
              item: true,
              page: true,
              current: selected
            })}" @click="${!selected ? this.handlePageClick : null}"> <span class="page__inner" aria-label="${getString('kat_pagination_page_number_label', null, this.locale)} ${i}">${i}</span> </li> `);
          }
        };
        const generateEllipsis = () => {
          pages.push(html` <li class="item ellipsis"><span class="page__inner">...</span></li> `);
        };
        let leftEllipsis = false;
        let rightEllipsis = false;
        const generateOpenEndedPages = () => {
          const leftDelta = 2;
          const rightDelta = 1;
          const lowerLimit = 2;
          let leftIndex = currentPage - leftDelta;
          if (leftIndex < lowerLimit) {
            leftIndex = lowerLimit;
          }
          let rightIndex;
          if (currentPage < MAX_PAGER_SEGMENTS && this.totalPages >= MAX_PAGER_SEGMENTS) {
            rightIndex = MAX_PAGER_SEGMENTS - 1;
          } else {
            rightIndex = currentPage + rightDelta;
          }
          if (rightIndex < MAX_PAGER_SEGMENTS) {
            leftIndex = lowerLimit;
          }
          leftEllipsis = leftIndex > lowerLimit;
          generatePages(1, 1);
          if (leftEllipsis) {
            generateEllipsis();
          }
          generatePages(leftIndex, rightIndex);
          generateEllipsis();
        };
        const generateDetailedPages = () => {
          if (this.totalPages > MAX_PAGER_SEGMENTS) {
            leftEllipsis = currentPage > MAX_DIFF_FROM_ENDPOINTS;
            rightEllipsis = this.totalPages - currentPage >= MAX_DIFF_FROM_ENDPOINTS;
          }
          if (!leftEllipsis && !rightEllipsis) {
            generatePages(1, this.totalPages);
          } else if (leftEllipsis && !rightEllipsis) {
            generatePages(1, 1);
            generateEllipsis();
            generatePages(this.totalPages - MAX_DIFF_FROM_ENDPOINTS, this.totalPages);
          } else if (!leftEllipsis && rightEllipsis) {
            generatePages(1, MAX_DIFF_FROM_ENDPOINTS + 1);
            generateEllipsis();
            generatePages(this.totalPages, this.totalPages);
          } else {
            generatePages(1, 1);
            generateEllipsis();
            generatePages(currentPage - 1, currentPage + 1);
            generateEllipsis();
            generatePages(this.totalPages, this.totalPages);
          }
        };
        if (this.openEnded) {
          generateOpenEndedPages();
        } else {
          generateDetailedPages();
        }
        return pages;
      }
    }, {
      kind: "method",
      key: "renderPagination",
      value: function renderPagination() {
        const currentPage = this.page;
        const firstPage = currentPage === 1;
        const lastPage = this.openEnded ? false : currentPage === this.totalPages;
        const pages = this._generatePages();
        return html` <nav @keydown="${this.handleKeydown}" aria-label="${getString('kat_pagination_nav_label', null, this.locale)}"> <span tabindex="${firstPage ? '-1' : '0'}" class="${classMap({
          nav: true,
          item: true,
          end: firstPage
        })}" part="pagination-nav-left" @click="${this.handleNavClick}"> <kat-icon class="nav__icon" name="chevron-left" aria-label="${getString('kat_pagination_back_navigation_label', null, this.locale)}"></kat-icon> </span> <ul class="pages"> ${pages} </ul> <span tabindex="${lastPage ? '-1' : '0'}" part="pagination-nav-right" class="${classMap({
          nav: true,
          item: true,
          end: lastPage
        })}" @click="${this.handleNavClick}"> <kat-icon class="nav__icon" name="chevron-right" aria-label="${getString('kat_pagination_forward_navigation_label', null, this.locale)}"></kat-icon> </span> </nav> `;
      }
    }, {
      kind: "method",
      key: "renderCurrentItemsInfo",
      value: function renderCurrentItemsInfo() {
        const minItem = (this.page - 1) * this.itemsPerPage + 1;
        const maxItem = Math.min(this.page * this.itemsPerPage, this.totalItems);
        if (this.openEnded) {
          return html` <span class="current-items-info">${minItem}-${maxItem}</span> `;
        }
        return html`<span class="current-items-info"> ${getString('kat_pagination_items_displayed', {
          currentItems: `${minItem}-${maxItem}`,
          totalItems: `${this.totalItems}`
        })} </span>`;
      }
    }, {
      kind: "method",
      key: "renderPerPageSelector",
      value: function renderPerPageSelector() {
        const selectorOptions = this.itemsPerPageOptions.map(option => ({
          name: getString('kat_pagination_items_per_page_option', {
            numItems: `${option}`
          }),
          value: `${option}`
        }));
        const handleChange = e => {
          this.itemsPerPage = Number(e.detail.value);
          this.page = 1;
          this._itemsPerPageChange.emit({
            value: this.itemsPerPage
          });
        };
        return html` <kat-dropdown options="${JSON.stringify(selectorOptions)}" value="${selectorOptions[0].value}" @change="${handleChange}"></kat-dropdown> `;
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        if (this.variant === 'footer') {
          return html` <div class="footer"> ${this.renderCurrentItemsInfo()} ${this.renderPagination()} ${this.renderPerPageSelector()} </div> `;
        }
        return this.renderPagination();
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=pagination.js.map