import { KatalComponent } from '../shared/base';
import { KatList } from '../list';
/**
 * @component {kat-tile} KatalTile Tiles display multiple pieces of data together in a standard format. They’re normally presented in a <a href="/components/tile-grid/">tile grid</a> with each tile representing a distinct item.
 * @slot default The contents of the `kat-tile`.
 * @guideline Do Adding a features block enables a hover-scroll effect
 * @status Production
 * @theme flo
 * @example SampleTile {"image": "https://images-na.ssl-images-amazon.com/images/G/01/rainier/nav/sc-unified._CB341165134_.png","content": "<a href=\"https://www.amazon.com\"><kat-tile-container> <kat-tile-titles> <li>Hello</li> <li>World</li> </kat-tile-titles> <kat-tile-primary-list> <li>March 1st, 2018</li> <li>Cool Dudes, Inc.</li> <li>$9.99</li> <li> <kat-star-rating rating=\"4.5\" reviews=\"205\" ></kat-star-rating> </li> </kat-tile-primary-list><kat-tile-secondary-list> <li>Inventory Management</li> <li>Shipping Solutions</li> <li>Advertising</li> <li>Product Research</li> <li>Buyer Seller Meetings</li> <li>Reporting / Pie Charts</li> </kat-tile-secondary-list> </kat-tile-container></a> "}
 * @example NoPrimaryList {"image": "https://images-na.ssl-images-amazon.com/images/G/01/rainier/nav/sc-unified._CB341165134_.png","content": "<a href=\"https://www.amazon.com\"><kat-tile-container><kat-tile-titles><li>Hello</li><li>World</li></kat-tile-titles><kat-tile-secondary-list><li>Inventory Management</li><li>Shipping Solutions</li><li>Advertising</li><li>Product Research</li><li>Buyer Seller Meetings</li><li>Reporting / Pie Charts</li></kat-tile-secondary-list></kat-tile-container></a>"}
 * @example ImageOnly {"image": "https://images-na.ssl-images-amazon.com/images/G/01/rainier/nav/sc-unified._CB341165134_.png","content": "<kat-tile-container></kat-tile-container>"}
 * @event click Click event dispatches when a user clicks on the primary or secondary list, event.detail.click === 'primary-list' : event.detail.click === 'secondary-list'.
 * @event selected Selected event dispatches when a user selects an item from the list.
 * @a11y {keyboard}
 */
export declare class KatTile extends KatalComponent {
    static get observedAttributes(): string[];
    constructor();
    connectedCallback(): void;
    disconnectedCallback(): void;
    addEventListeners(): void;
    removeEventListeners(): void;
    keyDownEventListener(e: any): void;
    /**
     * @classprop {string} image Image src url
     * @required
     */
    get image(): string;
    set image(value: string);
    /**
     * @classprop {string} image-height Max height the image is allowed to be
     */
    get imageHeight(): string;
    set imageHeight(value: string);
    render(): void;
    attributeChangedCallback(): void;
    tileSlideDown(): void;
    tileSlideUp(): void;
    private _scrollTo;
}
export declare class KatTileTitles extends KatList {
    connectedCallback(): void;
}
export declare class KatTilePrimaryList extends KatList {
    connectedCallback(): void;
}
export declare class KatTileSecondaryList extends KatList {
    connectedCallback(): void;
}
