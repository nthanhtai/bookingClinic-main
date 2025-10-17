'use strict';
const bcrypt = require('bcryptjs');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const salt = bcrypt.genSaltSync(10);
    return queryInterface.bulkInsert('Users', [
      {
        email: 'admin@gmail.com',
        password: bcrypt.hashSync('123456', salt),   // ✅ password đã hash
        firstName: 'Quyet',
        lastName: 'Thang',
        address: 'TP.HCM',
        phonenumber: '0123456789',
        gender: 'M',         // phải trùng với Allcode keyMap
        roleId: 'R1',        // ✅ trùng Allcode ROLE
        positionId: 'P0',    // ✅ trùng Allcode POSITION
        image: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    return queryInterface.bulkDelete('Users', null, {});
  }
};
