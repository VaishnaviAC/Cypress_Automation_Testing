// ============================================================
// NeuBodhi Home Page - Automated Test Suite
// Covers manual test cases TC_NB_001 - TC_NB_022
//
// Relies on custom commands defined in cypress/support/commands.js:
//   fillContactForm, getContactSubmitButton, goToProductTab,
//   clickExploreProductButton, scrollToProductsSection, scrollToFooter
//
// ASSUMPTIONS (please verify against the live app — see chat notes):
//  1. TC_NB_009 ("ELECTRIC BOAT RETROFITTING") is mapped to the "NMES"
//     carousel tab, since no tab with that exact label exists in the
//     current DOM. Update PRODUCTS.electricBoat below if the live
//     label/slug differs.
//  2. TC_NB_022 assumes the header "Products" control may be either a
//     direct link to /products or a dropdown button that reveals a
//     link to /products — the test handles both.
//  3. TC_NB_016/017/019 (subject required / invalid email messages)
//     assert on the exact text given in your expected results. If the
//     live app renders these differently (e.g. inline HTML5 validation
//     bubble instead of custom text), update the selectors accordingly.
// ============================================================

describe('NeuBodhi Home Page', () => {

  // Product slug map: carousel tab label -> Explore Product destination
  const PRODUCTS = {
    isaca: { tab: 'ISACA', urlPart: '/products/isaca' },
    securewatch: { tab: 'SECUREWATCH', urlPart: '/products/securewatch' },
    digitalTwin: { tab: 'Digital Twin', urlPart: '/products/digital-twin' },
    neuroGen: { tab: 'NeuroGen', urlPart: '/products/neurogen' },
    electricBoat: { tab: 'NMES', urlPart: '/products/nmes' }, // see assumption #1
    gbas: { tab: 'GBAS', urlPart: '/products/gbas' },
    aldds: { tab: 'ALDDS', urlPart: '/products/aldds' },
  };

  beforeEach(() => {
    cy.visit('/');
  });

  // ----------------------------------------------------------
  // TC_NB_001 — Home page loads successfully
  // ----------------------------------------------------------
  it('TC_NB_001: should load the home page with header, banner and footer sections', () => {
    // Header / nav
    cy.get('nav').should('be.visible');
    cy.get('nav img[alt="NeuBodhi"]').should('be.visible');
    cy.contains('nav a', 'Home').should('be.visible');
    cy.contains('nav button', 'Products').should('be.visible');
    cy.contains('nav button', 'Services').should('be.visible');
    cy.contains('nav a', 'About').should('be.visible');
    cy.contains('nav a', 'Contact').should('be.visible');

    // Hero banner
    cy.get('h1').contains('Artificial Intelligence').should('be.visible');
    cy.contains('a', 'Explore Products').should('be.visible');
    cy.contains('a', 'Know Us Better').should('be.visible');

    // Footer
    cy.get('footer').scrollIntoView().should('be.visible');
    cy.get('footer img[alt="NeuBodhi"]').should('be.visible');
    cy.get('footer').contains('NeuBodhi. All rights reserved.');
  });

  // ----------------------------------------------------------
  // TC_NB_002 — Explore Products redirects to Products page
  // ----------------------------------------------------------
  it('TC_NB_002: should redirect to the Product page on clicking Explore Products', () => {
    cy.contains('a[href="/products"]', 'Explore Products')
      .scrollIntoView()
      .should('be.visible')
      .click();

    cy.url().should('include', '/products');
  });

  // ----------------------------------------------------------
  // TC_NB_003 — Know Us Better redirects to About Us page
  // ----------------------------------------------------------
  it('TC_NB_003: should redirect to the About Us page on clicking Know Us Better', () => {
    cy.contains('a[href="/about"]', 'Know Us Better')
      .scrollIntoView()
      .should('be.visible')
      .click();

    cy.url().should('include', '/about');
  });

  // ----------------------------------------------------------
  // TC_NB_004 — Connect Now redirects to Contact Us page
  // ----------------------------------------------------------
  it('TC_NB_004: should redirect to the Contact Us page on clicking Connect Now', () => {
    // There are 2 "Connect Now" CTAs (desktop + mobile); use the visible one
    cy.contains('a[href="/contact"]', 'Connect Now')
      .filter(':visible')
      .first()
      .scrollIntoView()
      .click({ force: true });

    cy.url().should('include', '/contact');
  });

  // ----------------------------------------------------------
  // TC_NB_005 to TC_NB_011 — Product carousel "Explore Product" links
  // ----------------------------------------------------------
  Object.entries(PRODUCTS).forEach(([key, product], index) => {
    const tcNumber = String(5 + index).padStart(3, '0');

    it(`TC_NB_${tcNumber}: should redirect to the ${product.tab} project page from the Explore Product button`, () => {
      cy.scrollToProductsSection();
      cy.goToProductTab(product.tab);
      cy.clickExploreProductButton();
      cy.url().should('include', product.urlPart);
    });
  });

  // ----------------------------------------------------------
  // TC_NB_012 — Contact form submits successfully with valid data
  // ----------------------------------------------------------
  it('TC_NB_012: should submit the contact form successfully with valid data', () => {
    cy.fillContactForm({
      name: 'Test',
      email: 'test@gmail.com',
      message: 'Test message',
    });

    cy.getContactSubmitButton().should('not.be.disabled').click();

    cy.contains('Message sent successfully').should('be.visible');
  });

  // ----------------------------------------------------------
  // TC_NB_013 — Submit button disabled when form is empty
  // ----------------------------------------------------------
  it('TC_NB_013: should keep Let\'s Connect button disabled when the form is empty', () => {
    cy.get('#contact-name').clear();
    cy.get('#contact-email').clear();
    cy.get('#contact-message').clear();

    cy.getContactSubmitButton().should('be.disabled');
  });

  // ----------------------------------------------------------
  // TC_NB_014 — Submit button disabled when name is missing
  // ----------------------------------------------------------
  it('TC_NB_014: should keep Let\'s Connect button disabled when the name field is missing', () => {
    cy.fillContactForm({
      email: 'test@gmail.com',
      message: 'Test message',
    });
    cy.get('#contact-name').clear();

    cy.getContactSubmitButton().should('be.disabled');
  });

  // ----------------------------------------------------------
  // TC_NB_015 — Submit button disabled when email is missing
  // ----------------------------------------------------------
  it('TC_NB_015: should keep Let\'s Connect button disabled when the email field is missing', () => {
    cy.fillContactForm({
      name: 'Test',
      message: 'Test message',
    });
    cy.get('#contact-email').clear();

    cy.getContactSubmitButton().should('be.disabled');
  });

  // ----------------------------------------------------------
  // TC_NB_016 — Subject field accepts valid input
  // ----------------------------------------------------------
  it('TC_NB_016: should accept valid input in the Subject field and submit successfully', () => {
    cy.fillContactForm({
      name: 'Test',
      email: 'test@gmail.com',
      subject: 'test',
      message: 'Test message',
    });

    cy.getContactSubmitButton().should('not.be.disabled').click();

    cy.contains('Message sent successfully').should('be.visible');
  });

  // ----------------------------------------------------------
  // TC_NB_017 — Validation message when Subject field is blank
  // ----------------------------------------------------------
  it('TC_NB_017: should display a validation message when the Subject field is left blank', () => {
    cy.fillContactForm({
      name: 'Test',
      email: 'test@gmail.com',
      message: 'Test message',
    });
    cy.get('#contact-subject').clear();

    cy.getContactSubmitButton().click({ force: true });

    cy.contains('Please enter a subject.').should('be.visible');
    cy.url().should('eq', Cypress.config().baseUrl + '/');
  });

  // ----------------------------------------------------------
  // TC_NB_018 — Submit button disabled when message is missing
  // ----------------------------------------------------------
  it('TC_NB_018: should keep Let\'s Connect button disabled when the message field is missing', () => {
    cy.fillContactForm({
      name: 'Test',
      email: 'test@gmail.com',
    });
    cy.get('#contact-message').clear();

    cy.getContactSubmitButton().should('be.disabled');
  });

  // ----------------------------------------------------------
  // TC_NB_019 — Error message for invalid email format
  // ----------------------------------------------------------
  it('TC_NB_019: should show an error for an invalid email format', () => {
    cy.fillContactForm({
      name: 'Test',
      email: 'invalid_email',
      message: 'Test message',
    });

    cy.getContactSubmitButton().click({ force: true });

    cy.contains('Please enter a valid email address').should('be.visible');
  });

  // ----------------------------------------------------------
  // TC_NB_020 — LinkedIn link redirects correctly
  // ----------------------------------------------------------
  it('TC_NB_020: should have a LinkedIn link that points to the correct page in a new tab', () => {
    cy.scrollToFooter();

    cy.get('a[aria-label="NeuBodhi on LinkedIn"]')
      .should('have.attr', 'href', 'https://www.linkedin.com/company/neubodhi/')
      .and('have.attr', 'target', '_blank');
  });

  // ----------------------------------------------------------
  // TC_NB_021 — YouTube link redirects correctly
  // ----------------------------------------------------------
  it('TC_NB_021: should have a YouTube link that points to the correct page in a new tab', () => {
    cy.scrollToFooter();

    cy.get('a[aria-label="NeuBodhi on YouTube"]')
      .should('have.attr', 'href', 'https://www.youtube.com/@NeuBodhi')
      .and('have.attr', 'target', '_blank');
  });

  // ----------------------------------------------------------
  // TC_NB_022 — Header Products menu redirects to Products page
  // ----------------------------------------------------------
  it('TC_NB_022: should redirect to the Products page from the header Products menu', () => {
    cy.contains('nav button', 'Products').click();

    // Case A: clicking opens a dropdown containing a link to /products
    cy.get('body').then(($body) => {
      if ($body.find('a[href="/products"]:visible').length) {
        cy.get('a[href="/products"]:visible').first().click();
      }
    });

    cy.url().should('include', '/products');
  });

});