describe('Medical Conditions e2e test', () => {
  it('opens the admin page', () => {
    cy.visit('http://localhost:4200/admin')
  })

  it('medical conditions section is visible', () => {
    cy.visit('http://localhost:4200/admin')
    cy.contains('Medical Conditions Management')
    cy.contains('Add Condition')
  })

  it('add medical condition', () => {
    cy.visit('http://localhost:4200/admin')
    cy.get('button').contains('Add Condition').click()
    cy.url().should('eq', 'http://localhost:4200/admin/addMedicalCondition')
    cy.get('input[formControlName="name"]').type('Condition1')
    cy.get('textarea[formControlName="description"]').type('Description1')
    cy.get('button').contains('Register Condition').click()

    cy.on('window:alert', (str) => {
      expect(str).to.equal('Medical Condition registered successfully!')
    })
  })
})
