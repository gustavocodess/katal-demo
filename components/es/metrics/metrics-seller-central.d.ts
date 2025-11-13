import * as KatalMetrics from '@amzn/katal-metrics';
export declare function makeContextBuilder(serviceName: string): {
    context: import("@amzn/katal-metrics/lib/KatalMetricsContext").KatalMetricsContextFields;
    withSite(site: string): any;
    withServiceName(serviceName: string): any;
    withMethodName(methodName: string): any;
    withActionId(actionId: string): any;
    withRelatedMetrics(...relatedMetrics: KatalMetrics.Metric.Object[]): any;
    addRelatedMetrics(...relatedMetrics: KatalMetrics.Metric.Object[]): any;
    withRelatedMetricsSingleAction(...metrics: KatalMetrics.Metric.Object[]): any;
    addRelatedMetricsSingleAction(...metrics: KatalMetrics.Metric.Object[]): any;
    build(): KatalMetrics.Context;
};
export declare function makeDriverConfigBuilder(errorHandler: any): any;
