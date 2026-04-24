Cypress.Commands.add('AtualizarReserva', (idReserva, dados_update) => {

    return cy.login().then((token) => {

    cy.request({
        method: 'PUT',
        url: `https://restful-booker.herokuapp.com/booking/${idReserva}`,
        body: dados_update,
        headers: {
            Cookie: `token=${token}`
        }
    })

    })
})    