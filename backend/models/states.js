'use strict';

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    class State extends Model {
        static associate(models) {
            State.hasMany(models.StateIndicator, {
                foreignKey: "stateId",
                as: "indicators"
            });

            State.hasMany(models.EnergyProject, {
                foreignKey: "stateId",
                as: "projects"
            });
        }
    }

    State.init({
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },

        stateName: {
            type: DataTypes.STRING(100),
            allowNull: false,
            unique: true
        },

        stateCode: {
            type: DataTypes.STRING(10),
            allowNull: false,
            unique: true
        },

        latitude: {
            type: DataTypes.DECIMAL(10, 7),
            allowNull: true
        },

        longitude: {
            type: DataTypes.DECIMAL(10, 7),
            allowNull: true
        },

        boundary: {
            type: DataTypes.GEOMETRY("MULTIPOLYGON", 4326),
            allowNull: true
        }

    }, {
        sequelize,
        modelName: "State",
        tableName: "states",
        timestamps: true
    });

    return State;
};