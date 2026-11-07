'use strict'

module.exports = {
  up: async (queryInterface) => {
    await queryInterface.bulkInsert(
      'discounts',
      [
        {
          code: 'ADMIN99',
          description: 'discount@special_discount',
          is_fixed: false,
          amount: 99,
          enabled: true,
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ],
      {}
    )
  },

  down: async (queryInterface) => {
    await queryInterface.bulkDelete('discounts', null, {})
  }
}
