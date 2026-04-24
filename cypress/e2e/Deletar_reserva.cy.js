/// <reference types="cypress" />

const dados_update = require('../fixtures/update_reserva.json')
import { faker } from '@faker-js/faker/locale/pt_BR'
import { gerarDadosReserva } from '../factories/DataReserva'

describe('Deletar reserva', () => {

    it('Excluir reserva existente', () => {

        const novaReserva = gerarDadosReserva()

        cy.CadastrarReserva(novaReserva).then((resposta) => {
            expect(resposta.status).to.equal(200)

            const idReserva = resposta.body.bookingid;

            cy.DeletarReserva(idReserva).then((resposta) => {
                expect(resposta.status).to.equal(201)
            })

        })
    })
})