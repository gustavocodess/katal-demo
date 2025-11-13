import _decorate from "@babel/runtime/helpers/esm/decorate";
import { html, property, state } from 'lit-element';
import { KatLitElement, register } from '../shared/base';
import { debounce } from '../utils/debounce';
import baseStyles from "../shared/base/base.lit.css.js";
import _styles from "./activity-list.lit.css.js";
var ComponentWidth = function (ComponentWidth) {
  ComponentWidth[ComponentWidth["Small"] = 480] = "Small";
  ComponentWidth[ComponentWidth["Medium"] = 720] = "Medium";
  ComponentWidth[ComponentWidth["Large"] = 1024] = "Large";
  ComponentWidth[ComponentWidth["XLarge"] = 1200] = "XLarge";
  ComponentWidth[ComponentWidth["XXLarge"] = 1201] = "XXLarge";
  return ComponentWidth;
}(ComponentWidth || {});
const componentWidthAttributes = {
  [ComponentWidth.Small]: {
    cssClass: 'small',
    cardsPerSize: 1
  },
  [ComponentWidth.Medium]: {
    cssClass: 'medium',
    cardsPerSize: 1
  },
  [ComponentWidth.Large]: {
    cssClass: 'large',
    cardsPerSize: 2
  },
  [ComponentWidth.XLarge]: {
    cssClass: 'xlarge',
    cardsPerSize: 3
  },
  [ComponentWidth.XXLarge]: {
    cssClass: 'xxlarge',
    cardsPerSize: 4
  }
};
export let KatActivityList = _decorate([register('kat-activity-list')], function (_initialize, _KatLitElement) {
  class KatActivityList extends _KatLitElement {
    constructor() {
      super();
      _initialize(this);
      this._listeners = [{
        target: window,
        listeners: [['resize', () => this.handleWindowResize()]]
      }];
    }
  }
  return {
    F: KatActivityList,
    d: [{
      kind: "get",
      static: true,
      key: "styles",
      value: function styles() {
        return [baseStyles, _styles];
      }
    }, {
      kind: "field",
      decorators: [property()],
      key: "header",
      value: void 0
    }, {
      kind: "field",
      decorators: [property()],
      key: "subheader",
      value: void 0
    }, {
      kind: "field",
      decorators: [state()],
      key: "currentPage",
      value() {
        return 0;
      }
    }, {
      kind: "field",
      decorators: [state()],
      key: "cardsPerPage",
      value() {
        return 6;
      }
    }, {
      kind: "field",
      decorators: [state()],
      key: "totalPages",
      value() {
        return 1;
      }
    }, {
      kind: "field",
      decorators: [state()],
      key: "maxPageSegments",
      value() {
        return 1;
      }
    }, {
      kind: "method",
      key: "firstUpdated",
      value: function firstUpdated() {
        this.handleWindowResize();
        this.setupScrollObserver();
      }
    }, {
      kind: "method",
      key: "updated",
      value: function updated(changedProperties) {
        if (changedProperties.has('cardsPerPage')) {
          this.calcTotalPages();
        }
        if (changedProperties.has('currentPage')) {
          this.shadowRoot.querySelectorAll('.kat-nav-dot').forEach(dot => {
            dot.classList.toggle('current', Number(dot.getAttribute('data-index')) === this.currentPage);
          });
        }
      }
    }, {
      kind: "field",
      key: "getActivityCards",
      value() {
        return () => Array.from(this.querySelectorAll('kat-activity-list-item'));
      }
    }, {
      kind: "method",
      key: "handleWindowResize",
      value: function handleWindowResize() {
        this.calcCardsPerPage();
        this.calcMaxPageSegments();
      }
    }, {
      kind: "method",
      decorators: [debounce(100)],
      key: "handleCardScroll",
      value: function handleCardScroll() {
        this.updateButtonState();
      }
    }, {
      kind: "field",
      key: "handleSlotChange",
      value() {
        return () => {
          this.calcTotalPages();
          this.updateButtonState();
          this.setupScrollObserver();
        };
      }
    }, {
      kind: "field",
      key: "setupScrollObserver",
      value() {
        return () => {
          const visibleCards = new Set();
          const intersectionObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
              if (entry.isIntersecting) {
                visibleCards.add(entry.target);
              } else {
                visibleCards.delete(entry.target);
              }
              entry.target.toggleAttribute('inert', !entry.isIntersecting);
              const cardsOnPageOfEntry = this.getCardsOnPage(this.getPageOfCard(entry.target));
              if (cardsOnPageOfEntry.every(card => visibleCards.has(card))) {
                this.currentPage = this.getPageOfCard(entry.target);
              }
            });
          }, {
            root: this.shadowRoot.querySelector('.task-bar'),
            threshold: 0.7
          });
          this.getActivityCards().forEach(card => {
            intersectionObserver.unobserve(card);
            intersectionObserver.observe(card);
          });
        };
      }
    }, {
      kind: "field",
      key: "updateButtonState",
      value() {
        return () => {
          const leftButton = this.shadowRoot.querySelector('button.left');
          const rightButton = this.shadowRoot.querySelector('button.right');
          const cardBar = this.shadowRoot.querySelector('.tasks');
          const isNotScrolled = cardBar.scrollLeft <= 0;
          const isMaxScrolled = cardBar.scrollWidth - cardBar.scrollLeft <= cardBar.clientWidth;
          if (isNotScrolled) {
            leftButton.setAttribute('disabled', '');
          } else {
            leftButton.removeAttribute('disabled');
          }
          if (isMaxScrolled) {
            rightButton.setAttribute('disabled', '');
          } else {
            rightButton.removeAttribute('disabled');
          }
        };
      }
    }, {
      kind: "field",
      key: "getPageOfCard",
      value() {
        return card => Math.floor(this.getActivityCards().indexOf(card) / this.cardsPerPage);
      }
    }, {
      kind: "field",
      key: "calcCardsPerPage",
      value() {
        return () => {
          const listWidth = this.getBoundingClientRect().width;
          if (listWidth <= ComponentWidth.XLarge && listWidth > ComponentWidth.Large) {
            this.setCardsPerPageAttributes(ComponentWidth.XLarge);
          } else if (listWidth <= ComponentWidth.Large && listWidth > ComponentWidth.Medium) {
            this.setCardsPerPageAttributes(ComponentWidth.Large);
          } else if (listWidth <= ComponentWidth.Medium && listWidth > ComponentWidth.Small) {
            this.setCardsPerPageAttributes(ComponentWidth.Medium);
          } else if (listWidth <= ComponentWidth.Small) {
            this.setCardsPerPageAttributes(ComponentWidth.Small);
          } else {
            this.setCardsPerPageAttributes(ComponentWidth.XXLarge);
          }
        };
      }
    }, {
      kind: "field",
      key: "calcMaxPageSegments",
      value() {
        return () => {
          const listWidth = this._shadow('.task-bar').getBoundingClientRect().width;
          this.maxPageSegments = Math.floor(listWidth / 32);
        };
      }
    }, {
      kind: "field",
      key: "calcTotalPages",
      value() {
        return () => {
          this.totalPages = Math.ceil(this.getActivityCards().length / this.cardsPerPage);
        };
      }
    }, {
      kind: "field",
      key: "setCardsPerPageAttributes",
      value() {
        return width => {
          const allCardSizeCSSClasses = Object.values(componentWidthAttributes).map(attr => attr.cssClass);
          const taskbar = this.shadowRoot.querySelector('.task-bar');
          taskbar.classList.remove(...allCardSizeCSSClasses);
          taskbar.classList.add(componentWidthAttributes[width].cssClass);
          this.cardsPerPage = componentWidthAttributes[width].cardsPerSize;
        };
      }
    }, {
      kind: "field",
      key: "handleLeftClick",
      value() {
        return () => {
          this.goToPage(this.currentPage - 1);
        };
      }
    }, {
      kind: "field",
      key: "handleRightClick",
      value() {
        return () => {
          this.goToPage(this.currentPage + 1);
        };
      }
    }, {
      kind: "field",
      key: "handleDotClick",
      value() {
        return index => {
          this.goToPage(index);
        };
      }
    }, {
      kind: "field",
      key: "renderDot",
      value() {
        return index => html` <button class="kat-nav-dot" data-index="${index}" part="nav-dot-${index}" @click="${() => this.handleDotClick(index)}"> <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none"> <rect width="8" height="8" rx="4"/> </svg> </button> `;
      }
    }, {
      kind: "field",
      key: "renderDots",
      value() {
        return () => {
          const MAX_PAGE_SEGMENTS = this.maxPageSegments;
          const MAX_DIFF_FROM_ENDPOINTS = MAX_PAGE_SEGMENTS - 1;
          const currentPage = this.currentPage + 1;
          const dots = [];
          const generateDots = (startPageInclusive, endPageExclusive) => {
            for (let i = startPageInclusive; i < endPageExclusive; i++) {
              dots.push(this.renderDot(i));
            }
          };
          const generateEllipsis = () => {
            dots.push(html` <kat-icon name="more_horiz" size="small" class="ellipsis"></kat-icon> `);
          };
          let hasLeftEllipsis = false;
          let hasRightEllipsis = false;
          const leftThreshold = Math.min(this.totalPages - MAX_DIFF_FROM_ENDPOINTS, MAX_DIFF_FROM_ENDPOINTS - 1);
          const rightThreshold = this.totalPages - MAX_DIFF_FROM_ENDPOINTS;
          if (this.totalPages > MAX_PAGE_SEGMENTS) {
            hasLeftEllipsis = currentPage > leftThreshold;
            hasRightEllipsis = currentPage <= rightThreshold;
          }
          if (!hasLeftEllipsis && !hasRightEllipsis) {
            generateDots(0, this.totalPages);
          } else if (hasLeftEllipsis && !hasRightEllipsis) {
            generateEllipsis();
            generateDots(this.totalPages - MAX_DIFF_FROM_ENDPOINTS, this.totalPages);
          } else if (!hasLeftEllipsis && hasRightEllipsis) {
            generateDots(0, MAX_DIFF_FROM_ENDPOINTS);
            generateEllipsis();
          } else {
            const leftDelta = Math.floor(MAX_DIFF_FROM_ENDPOINTS / 2) - 1;
            const rightDelta = Math.ceil(MAX_DIFF_FROM_ENDPOINTS / 2);
            generateEllipsis();
            generateDots(this.currentPage - leftDelta, this.currentPage + rightDelta);
            generateEllipsis();
          }
          return dots;
        };
      }
    }, {
      kind: "field",
      key: "getCardsOnPage",
      value() {
        return page => this.getActivityCards().filter((card, index) => index >= Math.floor(page * this.cardsPerPage) && index < Math.floor((page + 1) * this.cardsPerPage));
      }
    }, {
      kind: "method",
      key: "goToPage",
      value: function goToPage(newPage) {
        const shouldScrollToCenter = this.cardsPerPage === 1;
        const scrollOptions = {
          behavior: 'smooth',
          block: 'nearest',
          inline: shouldScrollToCenter ? 'center' : 'nearest'
        };
        if (newPage >= this.totalPages - 1) {
          const cardbar = this._shadow('.tasks');
          cardbar.scrollTo({
            left: cardbar.scrollWidth,
            behavior: 'smooth'
          });
          return;
        }
        if (newPage <= 0) {
          this._shadow('.tasks').scrollTo({
            left: 0,
            behavior: 'smooth'
          });
          return;
        }
        if (newPage < this.currentPage) {
          this.getCardsOnPage(newPage)[0].scrollIntoView(scrollOptions);
        } else {
          const cardsOnPage = this.getCardsOnPage(newPage);
          cardsOnPage[cardsOnPage.length - 1].scrollIntoView(scrollOptions);
        }
      }
    }, {
      kind: "method",
      key: "render",
      value: function render() {
        return html` <div class="container"> <h2 class="header">${this.header}</h2> <span class="subheader">${this.subheader}</span> <div class="task-bar"> <button class="left" type="button" part="left-nav-button" @click="${this.handleLeftClick}"> <kat-icon name="chevron-left" size="small"></kat-icon> </button> <div class="tasks" @scroll="${this.handleCardScroll}"> <slot @slotchange="${this.handleSlotChange}"></slot> </div> <button class="right" type="button" part="right-nav-button" @click="${this.handleRightClick}"> <kat-icon name="chevron-right" size="small"></kat-icon> </button> </div> <div class="task-pages">${this.renderDots()}</div> </div> `;
      }
    }]
  };
}, KatLitElement);
//# sourceMappingURL=activity-list.js.map