'use strict'
import * as bcrypt from 'bcrypt'

module.exports = {
  up: async (queryInterface) => {
    await queryInterface.bulkInsert(
      'users',
      [
        {
          public_user_id: 'abcdab',
          first_name: 'Alban',
          last_name: 'Kazandjian',
          company: 'BlackDigital',
          address1: '39 rue Henri Heine',
          zip_code: 75016,
          city: 'Paris',
          country: 'FR',
          email: 'alban@blackdigital.fr',
          password: bcrypt.hashSync('Toto+1234', 10),
          phone: '+33652123336',
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ],
      {}
    )
  },

  down: async (queryInterface) => {
    await queryInterface.bulkDelete('users', null, {})
  }
}
