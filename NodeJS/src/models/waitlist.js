
'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class Waitlist extends Model {
        static associate(models) {
            Waitlist.belongsTo(models.User, { foreignKey: 'patientId', targetKey: 'id', as: 'patientData' });
            Waitlist.belongsTo(models.User, { foreignKey: 'doctorId', targetKey: 'id', as: 'doctorData' });
        }
    }
    Waitlist.init({
        doctorId: DataTypes.INTEGER,
        patientId: DataTypes.INTEGER,
        date: DataTypes.STRING,
        reason: DataTypes.STRING,
        status: DataTypes.STRING,
        queueNumber: DataTypes.INTEGER,
        etaMinutes: DataTypes.INTEGER,
        patientLat: DataTypes.FLOAT,
        patientLng: DataTypes.FLOAT
    }, {
        sequelize,
        modelName: 'Waitlist',
        tableName: 'waitlists',
    });
    return Waitlist;
};
