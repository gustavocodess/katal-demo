export declare type RoundStarsResult = [number, boolean];
/**
 * Returns the number of full stars to be displayed,
 * and whether an extra half star should be displayed.
 * Adapted from: https://w.amazon.com/bin/view/Customer_Reviews/Customers/Use_on_other_amazon_properties/#Technical_Requirements
 */
export declare function roundStars(rating: number): RoundStarsResult;
