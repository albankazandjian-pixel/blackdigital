'use strict'

// eslint-disable-next-line @typescript-eslint/no-var-requires
const { DataTypes } = require('sequelize')

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('diagnostics', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      protocol: {
        type: DataTypes.ENUM('http:', 'https:'),
        allowNull: false
      },
      hostname: {
        type: Sequelize.STRING,
        allowNull: false
      },
      score_color: {
        type: Sequelize.FLOAT
      },
      score_weight: {
        type: Sequelize.FLOAT
      },
      score_geo: {
        type: Sequelize.STRING
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    })
    await queryInterface.addConstraint('diagnostics', {
      fields: ['hostname'],
      type: 'unique',
      name: 'unique_constraint_hostname'
    })
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable('diagnostics')
  }
}
