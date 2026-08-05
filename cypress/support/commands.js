// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
// ============================================
// Global exception handling
// ============================================

/**
 * The NeuBodhi site occasionally throws a React hydration mismatch
 * (minified React error #418) on initial load. This is an application-level
 * issue, not a test issue — the page still renders and functions correctly.
 * We ignore this specific error so it doesn't fail every test in the suite.
 */
// ============================================
// Global exception handling
// ============================================

/**
 * The NeuBodhi site occasionally throws a React hydration mismatch
 * (minified React error #418) on initial load. This is an application-level
 * issue, not a test issue — the page still renders and functions correctly.
 * We ignore this specific error so it doesn't fail every test in the suite.
 */
Cypress.on('uncaught:exception', (err) => {
  if (err.message.includes('Minified React error #418')) {
    return false // prevents Cypress from failing the test
  }
  return true
})

// ============================================
// Custom Cypress Commands - NeuBodhi Home Page Suite
// ============================================

Cypress.Commands.add('fillContactForm', ({ name, email, subject, message } = {}) => {
  if (name !== undefined) cy.get('#contact-name').clear().type(name)
  if (email !== undefined) cy.get('#contact-email').clear().type(email)
  if (subject !== undefined) cy.get('#contact-subject').clear().type(subject)
  if (message !== undefined) cy.get('#contact-message').clear().type(message)
})

Cypress.Commands.add('getContactSubmitButton', () => {
  return cy.contains('button', "Let's Connect")
})

Cypress.Commands.add('goToProductTab', (productLabel) => {
  cy.get(`button[role="tab"][aria-label="Go to ${productLabel}"]`)
    .scrollIntoView()
    .click()
})

Cypress.Commands.add('clickExploreProductButton', () => {
  cy.contains('a', 'Explore Product').scrollIntoView().should('be.visible')
  cy.contains('a', 'Explore Product').click()
})

Cypress.Commands.add('scrollToProductsSection', () => {
  cy.contains('h2', 'Our Products').scrollIntoView().should('be.visible')
})

Cypress.Commands.add('scrollToFooter', () => {
  cy.get('footer').scrollIntoView()
})