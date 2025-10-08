describe('Allergies e2e test', () => {
  it('opens the admin page', () => {
    cy.visit('http://localhost:4200/admin')
  })

  it('allergies section is visible', () => {
    cy.visit('http://localhost:4200/admin')
    cy.contains('Allergy Management')
    cy.contains('Add Allergy')
  })

  it('add allergy', () => {
    cy.visit('http://localhost:4200/admin')
    cy.get('button').contains('Add Allergy').click()
    cy.get('input[name="allergyName"]').type('Alergia ao po')
    cy.get('textarea[name="description"]').type('espirros')
    cy.get('button').contains('Register Allergy').click()
    cy.on('window:alert', (str) => {
      expect(str).to.equal('Allergy registered successfully!')
    })
  })
})
