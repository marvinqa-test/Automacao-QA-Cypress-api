import { faker } from '@faker-js/faker/locale/pt_BR'

// Função helper para gerar dados
export function gerarDadosReserva() {
    return {
        firstname: faker.person.firstName(),
        lastname: faker.person.lastName(),
        totalprice: faker.number.int({ min: 100, max: 1000 }),
        depositpaid: faker.datatype.boolean(),
        bookingdates: {
            checkin: faker.date.future().toISOString().split('T')[0],
            checkout: faker.date.future().toISOString().split('T')[0]
        },
        additionalneeds: faker.lorem.words(2)
    }
}