export declare class PropertyTests {
    getComponent(): any;
    runTestsForBooleanProperty(propertyName: string, targetElementSelector: string, targetAttribute: string, expectExplicitlyTrue?: boolean): void;
    runTestsForStringProperty(propertyName: string, targetElementSelector: string, targetAttribute: string, testValue: string): void;
    nullComponentPropertyShouldRemoveInnerAttribute(propertyName: string, targetElementSelector: string, targetAttribute: string): void;
    setComponentPropertyShouldSetInnerAttribute(propertyName: string, targetElementSelector: string, targetAttribute: string, testValue: string): void;
}
