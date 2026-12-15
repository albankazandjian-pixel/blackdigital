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
          last_name: 'Test',
          company: 'BlackDigital',
          address1: '1 rue du Commerce',
          zip_code: 75015,
          city: 'Paris',
          country: 'FR',
          email: 'alban@blackdigital.fr',
          password: bcrypt.hashSync('Toto+1234', 10),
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
