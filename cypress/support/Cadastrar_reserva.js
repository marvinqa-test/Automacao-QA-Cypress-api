Cypress.Commands.add('CadastrarReserva', (novaReserva) => {

    return cy.login().then((token) => {

        return cy.request({
            method: 'POST',
            url: 'https://restful-booker.herokuapp.com/booking',
            headers: {
                Authorization: `Bearer ${token}`
            },
            body: novaReserva,
            failOnStatusCode: false
        })
    })
})