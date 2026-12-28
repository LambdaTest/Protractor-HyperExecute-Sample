describe('Protractor API docs', function () {
    var searchBox = element(by.model('searchTerm')),
        menuItems = element.all(by.css('.api-left-nav li a')),
        apiTitle = element(by.css('h3.api-title'));

    function scrollPosition() {
        return browser.executeScript('return window.pageYOffset;');
    }

    beforeEach(function () {
        // This page is an AngularJS app, so let Protractor wait for it
        browser.waitForAngularEnabled(true);
        browser.get('https://www.protractortest.org/#/api');
    });

    afterEach(function () {
        // The browser is shared with single.js, which tests a non-Angular page
        browser.waitForAngularEnabled(false);
    });

    it('should scroll, search and open an API entry', function () {
        expect(element(by.id('title')).getText()).toContain('Protractor API');

        // Scroll to the bottom of the page and back to the top
        browser.executeScript('window.scrollTo(0, document.body.scrollHeight);');
        expect(scrollPosition()).toBeGreaterThan(0);
        browser.executeScript('window.scrollTo(0, 0);');
        expect(scrollPosition()).toBe(0);

        // Search filters the menu down to the matching entry
        expect(menuItems.count()).toBeGreaterThan(1);
        searchBox.sendKeys('waitForAngularEnabled');
        expect(menuItems.count()).toBe(1);
        expect(menuItems.first().getText()).toBe('waitForAngularEnabled');

        // Click the result and check that its documentation opens
        menuItems.first().click();
        expect(browser.getCurrentUrl()).toContain('view=ProtractorBrowser.prototype.waitForAngularEnabled');
        expect(apiTitle.getText()).toContain('browser.waitForAngularEnabled');

        // Clearing the search brings the full menu back
        searchBox.clear();
        expect(menuItems.count()).toBeGreaterThan(1);
    }, 120000);
});
