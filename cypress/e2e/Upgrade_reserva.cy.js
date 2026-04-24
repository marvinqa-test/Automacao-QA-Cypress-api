/// <reference types="cypress" />

const dados_update = require('../fixtures/update_reserva.json')
import { faker } from '@faker-js/faker/locale/pt_BR'
import { gerarDadosReserva } from '../factories/DataReserva'

describe('Atualizar reserva', () => {

    it('Alterar reserva existente', () => {

        const novaReserva = gerarDadosReserva()

        cy.CadastrarReserva(novaReserva).then((resposta) => {
            expect(resposta.status).to.equal(200)

            const idReserva = resposta.body.bookingid;


            cy.AtualizarReserva(idReserva, dados_update).then((resposta) => {
                expect(resposta.status).to.equal(200)
                expect(resposta.body.firstname).to.equal(dados_update.firstname)
                expect(resposta.body.lastname).to.equal(dados_update.lastname)

                const idReserva = resposta.body.bookingid
            });
        });

    })
})