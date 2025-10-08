describe('Search Medical Conditions e2e test', () => {
  it('opens the search medical condition page', () => {
    cy.visit('http://localhost:4200/search-medical-condition')
  })

  it('search bar is visible', () => {
    cy.visit('http://localhost:4200/admin/searchMedicalCondition')
    cy.get('input[placeholder="Search Medical Conditions"]').should('be.visible')
  })

  it('searches for a medical condition', () => {
    cy.visit('http://localhost:4200/admin/searchMedicalCondition')
    cy.get('input[placeholder="Search Medical Conditions"]').type('asma')
    cy.get('table tbody tr').should('contain', 'asma')
  })

  it('selects a medical condition from the list', () => {
    cy.visit('http://localhost:4200/admin/searchMedicalCondition')
    cy.get('input[placeholder="Search Medical Conditions"]').type('asma')
    cy.get('table tbody tr').contains('asma').click()
    cy.get('button').contains('Edit').should('be.visible')
  })

  it('edits a medical condition', () => {
    cy.visit('http://localhost:4200/admin/searchMedicalCondition')
    cy.get('input[placeholder="Search Medical Conditions"]').type('asma')
    cy.get('table tbody tr').contains('asma').click()
    cy.get('button').contains('Edit').click()
    cy.get('input[formControlName="name"]').clear().type('asma')
    cy.get('textarea[formControlName="description"]').clear().type('Updated Description')
    cy.get('button').contains('Save Changes').click()
    cy.on('window:alert', (str) => {
      expect(str).to.equal('Medical condition updated successfully!')
    })
  })

  it('cancels the edit process', () => {
    cy.visit('http://localhost:4200/admin/searchMedicalCondition')
    cy.get('input[placeholder="Search Medical Conditions"]').type('asma')
    cy.get('table tbody tr').contains('asma').click()
    cy.get('button').contains('Edit').click()
    cy.get('button').contains('Cancel').click()
    cy.get('input[formControlName="name"]').should('not.exist')
  })
})
