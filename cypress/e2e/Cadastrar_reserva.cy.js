/// <reference types="cypress" />

const dados_update = require('../fixtures/update_reserva.json')
import { faker } from '@faker-js/faker/locale/pt_BR'
import { gerarDadosReserva } from '../factories/DataReserva'

describe('Cadastrar reserva', () => {

    it('Deve cadastrar uma nova reserva com sucesso', () => {

        const novaReserva = gerarDadosReserva()

        cy.CadastrarReserva(novaReserva).then((resposta) => {
            expect(resposta.status).to.equal(200)
            expect(resposta.body.bookingid).not.be.NaN
            expect(resposta.body.booking.firstname).to.equal(novaReserva.firstname)
            expect(resposta.body.booking.lastname).to.equal(novaReserva.lastname)
        });
    })


    it('Cadastrar sem enviar dados', () => {

        const novaReserva = gerarDadosReserva()

        cy.CadastrarReserva({}).then((resposta) => {
            expect(resposta.status).to.equal(500)
        });
    })
})