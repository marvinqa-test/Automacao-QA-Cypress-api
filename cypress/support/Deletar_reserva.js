Cypress.Commands.add('DeletarReserva', (idReserva) => {

    return cy.login().then((token) => {

        cy.request({
            method: 'DELETE',
            url: `https://restful-booker.herokuapp.com/booking/${idReserva}`,
            headers: {
                Cookie: `token=${token}`
            },
        })
    })
})