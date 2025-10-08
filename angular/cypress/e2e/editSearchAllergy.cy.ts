describe('Search Allergies e2e test', () => {
  it('opens the search allergy page', () => {
    cy.visit('http://localhost:4200/search-allergy')
  })

  it('search bar is visible', () => {
    cy.visit('http://localhost:4200/admin/searchAllergy')
    cy.get('input[placeholder="Search Allergies"]').should('be.visible')
  })

  it('searches for an allergy', () => {
    cy.visit('http://localhost:4200/admin/searchAllergy')
    cy.get('input[placeholder="Search Allergies"]').type('alergia a relva')
    cy.get('table tbody tr').should('contain', 'alergia a relva')
  })

  it('selects an allergy from the list', () => {
    cy.visit('http://localhost:4200/admin/searchAllergy')
    cy.get('input[placeholder="Search Allergies"]').type('alergia a relva')
    cy.get('table tbody tr').contains('alergia a relva').click()
    cy.get('button').contains('Edit').should('be.visible')
  })

  it('edits an allergy', () => {
    cy.visit('http://localhost:4200/admin/searchAllergy')
    cy.get('input[placeholder="Search Allergies"]').type('alergia a relva')
    cy.get('table tbody tr').contains('alergia a relva').click()
    cy.get('button').contains('Edit').click()
    cy.get('input[formControlName="name"]').clear().type('alergia a relva')
    cy.get('textarea[formControlName="description"]').clear().type('Updated Description')
    cy.get('button').contains('Save Changes').click()
    cy.on('window:alert', (str) => {
      expect(str).to.equal('Allergy updated successfully!')
    })
  })

  it('cancels the edit process', () => {
    cy.visit('http://localhost:4200/admin/searchAllergy')
    cy.get('input[placeholder="Search Allergies"]').type('alergia a relva')
    cy.get('table tbody tr').contains('alergia a relva').click()
    cy.get('button').contains('Edit').click()
    cy.get('button').contains('Cancel').click()
    cy.get('input[formControlName="name"]').should('not.exist')
  })
})
