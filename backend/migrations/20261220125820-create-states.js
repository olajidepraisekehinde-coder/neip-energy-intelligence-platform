'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('states', {
            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false
            },

            stateName: {
                type: Sequelize.STRING(100),
                allowNull: false,
                unique: true
            },

            stateCode: {
                type: Sequelize.STRING(10),
                allowNull: false,
                unique: true
            },

            boundary: {
                type: Sequelize.GEOMETRY('MULTIPOLYGON', 4326),
                allowNull: true
            },

            createdAt: {
                type: Sequelize.DATE,
                allowNull: false
            },

            updatedAt: {
                type: Sequelize.DATE,
                allowNull: false
            }
        });
    },

    async down(queryInterface) {
        await queryInterface.dropTable('states');
    }
};