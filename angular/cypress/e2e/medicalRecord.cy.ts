describe('Medical Records e2e test', () => {
  it('opens the medical records page', () => {
    cy.visit('http://localhost:4200/doctor/medicalRecords')
  })

  it('select patient dropdown is visible', () => {
    cy.visit('http://localhost:4200/doctor/medicalRecords')
    cy.get('select#medicalRecordSelect').should('be.visible')
  })

  it('selects a patient and displays their records', () => {
    cy.visit('http://localhost:4200/doctor/medicalRecords')
    cy.get('select#medicalRecordSelect').select('Josh Smith')
    cy.get('table tbody tr').should('contain', 'taquicardia')
  })

  it('searches within the medical records', () => {
    cy.visit('http://localhost:4200/doctor/medicalRecords')
    cy.get('select#medicalRecordSelect').select('Josh Smith')
    cy.get('input[placeholder="Search for entries..."]').type('taquicardia')
    cy.get('table tbody tr').should('contain', 'taquicardia')
  })

  it('edits a medical record', () => {
    cy.visit('http://localhost:4200/doctor/medicalRecords')
    cy.get('select#medicalRecordSelect').select('Josh Smith')
    cy.get('button').contains('Edit').click()
    cy.get('select#allergySelect').select('taquicardia')
    cy.get('button').contains('Remove Allergy').click()
    cy.on('window:alert', (str) => {
      expect(str).to.equal('Allergy removed successfully!')
    })
  })

  it('cancels the edit process', () => {
    cy.visit('http://localhost:4200/doctor/medicalRecords')
    cy.get('select#medicalRecordSelect').select('Josh Smith')
    cy.get('button').contains('Edit').click()
    cy.get('button').contains('Cancel').click()
    cy.get('select#allergySelect').should('not.exist')
  })
})
