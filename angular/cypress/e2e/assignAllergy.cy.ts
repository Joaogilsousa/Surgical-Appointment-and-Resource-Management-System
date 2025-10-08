describe('Search Medical Conditions e2e test', () => {
  it('opens the search medical condition page', () => {
    cy.visit('http://localhost:4200/doctor/searchAllergy')
  })

  it('search bar is visible', () => {
    cy.visit('http://localhost:4200/doctor/searchAllergy')
    cy.get('input[placeholder="Search Allergies"]').should('be.visible')
  })

  it('searches for a medical condition', () => {
    cy.visit('http://localhost:4200/doctor/searchAllergy')
    cy.get('input[placeholder="Search Allergies"]').type('alergia a relva')
    cy.get('table tbody tr').should('contain', 'alergia a relva')
  })

  it('selects a medical condition from the list', () => {
    cy.visit('http://localhost:4200/doctor/searchAllergy')
    cy.get('input[placeholder="Search Allergies"]').type('alergia a relva')
    cy.get('table tbody tr').contains('alergia a relva').click()
    cy.get('button').contains('Add to patient record').should('be.visible')
  })

  it('assigns a medical condition to a patient record', () => {
    cy.visit('http://localhost:4200/doctor/searchAllergy')
    cy.get('input[placeholder="Search Allergies"]').type('alergia a relva')
    cy.get('table tbody tr').contains('alergia a relva').click()
    cy.get('button').contains('Add to patient record').click()
    cy.get('select[formControlName="patient"]').select('Josh Smith')
    cy.get('button').contains('Assign allergy').click()
    cy.on('window:alert', (str) => {
      expect(str).to.equal('Medical condition assigned successfully!')
    })
  })

  it('cancels the assignment process', () => {
    cy.visit('http://localhost:4200/doctor/searchAllergy')
    cy.get('input[placeholder="Search Allergies"]').type('alergia a relva')
    cy.get('table tbody tr').contains('alergia a relva').click()
    cy.get('button').contains('Add to patient record').click()
    cy.get('button').contains('Cancel').click()
    cy.get('select[formControlName="patient"]').should('not.exist')
  })
})
