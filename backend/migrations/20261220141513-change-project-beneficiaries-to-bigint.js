'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    await queryInterface.changeColumn('energy_projects', 'beneficiaries', {
      type: Sequelize.BIGINT,
      allowNull: true
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.changeColumn('energy_projects', 'beneficiaries', {
      type: Sequelize.INTEGER,
      allowNull: true
    });
  }
};
