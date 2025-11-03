describe('Navegación en sitio de ejemplo', () => {
  it('Visita la página principal y navega a la sección de Checkboxes', () => {
    cy.visit('https://the-internet.herokuapp.com/')
    cy.contains('Checkboxes').click()
    cy.url().should('include', '/checkboxes')
    cy.get('input[type="checkbox"]').should('have.length', 2)
  })
})
