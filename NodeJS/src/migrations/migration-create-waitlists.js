
'use strict';
module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('waitlists', {
            id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
            doctorId: { type: Sequelize.INTEGER, allowNull: false },
            patientId: { type: Sequelize.INTEGER, allowNull: false },
            date: { type: Sequelize.STRING, allowNull: false },    // cùng format với Booking.date
            reason: { type: Sequelize.STRING },                    // mô tả ngắn nếu muốn
            status: { type: Sequelize.STRING, allowNull: false, defaultValue: 'W' }, // W: waiting, S: served, C: cancelled
            queueNumber: { type: Sequelize.INTEGER, allowNull: false },              // thứ tự
            etaMinutes: { type: Sequelize.INTEGER },               // ETA ước tính (phút) (tuỳ chọn)
            patientLat: { type: Sequelize.FLOAT },                 // toạ độ bệnh nhân (tuỳ chọn)
            patientLng: { type: Sequelize.FLOAT },
            createdAt: { allowNull: false, type: Sequelize.DATE },
            updatedAt: { allowNull: false, type: Sequelize.DATE }
        });

        await queryInterface.addIndex('waitlists', ['doctorId', 'date']);
    },
    down: async (queryInterface, Sequelize) => {
        await queryInterface.dropTable('waitlists');
    }
};
