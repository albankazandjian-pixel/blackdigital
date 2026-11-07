'use strict'
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('orders', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      public_order_id: {
        unique: true,
        type: Sequelize.STRING,
        allowNull: false
      },
      status: {
        type: Sequelize.STRING,
        allowNull: false,
        defaultValue: 'NEW'
      },
      client_secret: {
        unique: true,
        type: Sequelize.STRING,
        allowNull: false
      },
      domain: {
        type: Sequelize.STRING
      },
      plan: {
        type: Sequelize.STRING,
        allowNull: false
      },
      amount: {
        type: Sequelize.DECIMAL,
        allowNull: false
      },
      template: {
        type: Sequelize.STRING
      },
      brand: {
        type: Sequelize.STRING
      },
      website_type: {
        type: Sequelize.STRING
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      user_id: {
        type: Sequelize.INTEGER,
        onDelete: 'CASCADE',
        references: {
          model: 'users',
          key: 'id',
          as: 'user_id'
        }
      },
      discount_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'discounts',
          key: 'id',
          as: 'discount_id'
        }
      }
    })
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable('orders')
  }
}
