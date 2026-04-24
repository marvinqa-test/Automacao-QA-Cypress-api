Cypress.Commands.add('login', () => {

    const username = Cypress.env('username')
    const password = Cypress.env('password')

    if (!username || !password) {
        throw new Error('Credenciais não definidas via --env')
    }

    return cy.request({
        method: 'POST',
        url: 'https://restful-booker.herokuapp.com/auth',
        body: {
            username,
            password
        }
    }).then((res) => res.body.token)
})