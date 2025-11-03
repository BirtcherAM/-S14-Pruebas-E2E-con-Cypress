describe('Flujo de Login - sitio de ejemplo', () => {
  it('Valida que la página de login cargue correctamente', () => {
    cy.visit('https://the-internet.herokuapp.com/login')
    cy.get('h2').should('contain', 'Login Page')
  })

  it('Realiza login exitoso con credenciales válidas', () => {
    cy.visit('https://the-internet.herokuapp.com/login')
    cy.get('#username').type('tomsmith')
    cy.get('#password').type('SuperSecretPassword!')
    cy.get('button[type="submit"]').click()
    cy.url().should('include', '/secure')
    cy.get('.flash.success').should('be.visible')
  })
})