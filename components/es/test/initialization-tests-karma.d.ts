/**
 * Test helper class to simulate the different ways a component can be initialized.
 *
 * The test helper provides methods you should override to initialize and validate your element.
 * When the tests run, they will do the initializations in various orders and validate them.
 *
 * If your element uses console warnings or errors to indicate something has gone wrong in initialization, we recommend
 * mocking the console before the test, and validating nothing unexpected was logged after the test.
 *
 * Because these tests use the subclass directly, you will need to import the subclass into your test module, and make
 * sure it doesn't re-define the custom element when imported (perhaps by having the component skip defining its
 * element if it is already defined).
 *
 * See https://w.amazon.com/bin/view/Katal/Community/ComponentDevelopment/Initialization/
 */
export declare abstract class InitializationTestsKarma {
    private _tagName;
    private _baseClass;
    /**
     * Creates an initialization test class for the given tag name and base class.
     *
     * Each test case will define a new element which uses the tag name as a base, and which
     * extends the given base class.
     *
     * @param tagName Name of the HTML tag to test.
     * @param baseClass Class to test
     */
    constructor(_tagName: string, _baseClass: any);
    /**
     * Set the attributes for your initialization tests, using setAttribute.
     *
     * @param customElement Element under test
     */
    abstract setAttributes(customElement: any): any;
    /**
     * Set the Javascript properties for your initialization tests, using the setters.
     *
     * @param customElement Element under test
     */
    abstract setProperties(customElement: any): any;
    /**
     * Add any children to the element.
     *
     * @param customElement Element under test
     */
    addChildren(_: any): void;
    /**
     * Validate that the element was initialized propertly.
     *
     * @param customElement Element under test
     */
    abstract validate(customElement: any): any;
    /**
     * Run the initialization tests.
     *
     * See https://w.amazon.com/bin/preview/Katal/Community/ComponentDevelopment/Initialization#HTestingInitialization
     */
    runTests(): void;
    /**
     * Generate a random ID string.
     *
     * @returns {string} Random ID string
     */
    randomId(): string;
    /**
     * Notify this element that it has new children.
     *
     * This is used when testing children that come in after the element has been connected (Test scenario 5 in the Wiki page
     * referenced above).
     *
     * By default, it will look for a method called domChange, and if it is found will call call the mockMutationList
     * method and pass the return value from that to domChange.
     *
     * If you'd like to do something different, feel free to override in your subclass.
     *
     * @param customElement Element under test
     */
    notifyElementOfNewChildren(customElement: any): void;
    /**
     * Generate the mock mutation list to be passed to the domChange method if children are added after the element
     * is first connected.
     *
     * By default this method will return a list of events indicating all of the children were added.
     *
     * @param customElement Element under test
     * @returns {Array} List of mock mutations
     */
    mockMutationsList(customElement: any): any[];
    /**
     * Generate a tag name for testing.
     *
     * The name will combine the default tag name, the test scenario name, and a random ID to ensure uniqueness.
     *
     * @param testName Test scenario name
     * @returns {string} Generated tag name
     * @private
     */
    _genTagName(testName: string): string;
}
