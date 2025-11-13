export namespace server {
    function getData(request: any): Promise<{
        results: any;
        pageSize: number;
        page: number;
        filteredResultsSize: any;
        totalResultsSize: number;
        lastRowIndex: any;
    }>;
    function getData(request: any): Promise<{
        results: any;
        pageSize: number;
        page: number;
        filteredResultsSize: any;
        totalResultsSize: number;
        lastRowIndex: any;
    }>;
}
export function fetchFullStoreData(): Promise<{
    pageSize: number;
    results: ({
        customHtmlCellData: string;
        linkData: string;
        elected: boolean;
        name: string;
        buttonsData: string[];
        hoverData: string;
        sortableData: string;
        uniqueKey: string;
        complexSortableData: {
            level1: {
                level2: {
                    firstName: string;
                    lastName: string;
                };
            };
        };
        changeable?: undefined;
    } | {
        customHtmlCellData: string;
        changeable: boolean;
        linkData: string;
        elected: boolean;
        name: string;
        buttonsData: any[];
        hoverData: string;
        sortableData: string;
        uniqueKey: string;
        complexSortableData: {
            level1: {
                level2: {
                    firstName: string;
                    lastName: string;
                };
            };
        };
    })[];
}>;
export namespace allFeatureStubData {
    const pageSize: number;
    const results: ({
        customHtmlCellData: string;
        linkData: string;
        elected: boolean;
        name: string;
        buttonsData: string[];
        hoverData: string;
        sortableData: string;
        uniqueKey: string;
        complexSortableData: {
            level1: {
                level2: {
                    firstName: string;
                    lastName: string;
                };
            };
        };
        changeable?: undefined;
    } | {
        customHtmlCellData: string;
        changeable: boolean;
        linkData: string;
        elected: boolean;
        name: string;
        buttonsData: any[];
        hoverData: string;
        sortableData: string;
        uniqueKey: string;
        complexSortableData: {
            level1: {
                level2: {
                    firstName: string;
                    lastName: string;
                };
            };
        };
    })[];
}
export namespace allFeatureStubData2 {
    const pageSize_1: number;
    export { pageSize_1 as pageSize };
    const results_1: ({
        id: string;
        deliveryMethod: string;
        domainName: string;
        origin: string;
        status: string;
        state: string;
        priceClass: string;
        logging: string;
        sslCertificate: string;
        tags: {
            department: string[];
            environment?: undefined;
        };
    } | {
        id: string;
        deliveryMethod: string;
        domainName: string;
        origin: string;
        status: string;
        state: string;
        priceClass: string;
        logging: string;
        sslCertificate: string;
        tags: {
            environment: string[];
            department: string[];
        };
    })[];
    export { results_1 as results };
}
