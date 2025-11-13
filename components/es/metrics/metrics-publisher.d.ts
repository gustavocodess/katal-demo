import * as KatalMetrics from '@amzn/katal-metrics';
/**
 * @param sushiDriver An optional driver for testing.
 */
export declare function createMetricsPublisher(sushiDriver?: any): {
    publisher: KatalMetrics.Publisher;
    sushiDriver: any;
};
