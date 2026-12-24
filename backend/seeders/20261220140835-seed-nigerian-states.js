'use strict';

const states = [
    { stateName: 'Abia', stateCode: 'NG-AB', latitude: 5.4527, longitude: 7.5248 },
    { stateName: 'Adamawa', stateCode: 'NG-AD', latitude: 9.3265, longitude: 12.3984 },
    { stateName: 'Akwa Ibom', stateCode: 'NG-AK', latitude: 5.0513, longitude: 7.9335 },
    { stateName: 'Anambra', stateCode: 'NG-AN', latitude: 6.2209, longitude: 7.0674 },
    { stateName: 'Bauchi', stateCode: 'NG-BA', latitude: 10.3158, longitude: 9.8442 },
    { stateName: 'Bayelsa', stateCode: 'NG-BY', latitude: 4.7719, longitude: 6.0699 },
    { stateName: 'Benue', stateCode: 'NG-BE', latitude: 7.3369, longitude: 8.7404 },
    { stateName: 'Borno', stateCode: 'NG-BO', latitude: 11.8311, longitude: 13.1510 },
    { stateName: 'Cross River', stateCode: 'NG-CR', latitude: 5.9631, longitude: 8.3300 },
    { stateName: 'Delta', stateCode: 'NG-DE', latitude: 5.5325, longitude: 5.8987 },
    { stateName: 'Ebonyi', stateCode: 'NG-EB', latitude: 6.2649, longitude: 8.0137 },
    { stateName: 'Edo', stateCode: 'NG-ED', latitude: 6.3350, longitude: 5.6037 },
    { stateName: 'Ekiti', stateCode: 'NG-EK', latitude: 7.7180, longitude: 5.3100 },
    { stateName: 'Enugu', stateCode: 'NG-EN', latitude: 6.5244, longitude: 7.5100 },
    { stateName: 'FCT', stateCode: 'NG-FC', latitude: 9.0579, longitude: 7.4951 },
    { stateName: 'Gombe', stateCode: 'NG-GO', latitude: 10.2897, longitude: 11.1673 },
    { stateName: 'Imo', stateCode: 'NG-IM', latitude: 5.5720, longitude: 7.0588 },
    { stateName: 'Jigawa', stateCode: 'NG-JI', latitude: 12.2280, longitude: 9.5616 },
    { stateName: 'Kaduna', stateCode: 'NG-KD', latitude: 10.5105, longitude: 7.4165 },
    { stateName: 'Kano', stateCode: 'NG-KN', latitude: 12.0022, longitude: 8.5920 },
    { stateName: 'Katsina', stateCode: 'NG-KT', latitude: 12.9908, longitude: 7.6018 },
    { stateName: 'Kebbi', stateCode: 'NG-KE', latitude: 12.4539, longitude: 4.1975 },
    { stateName: 'Kogi', stateCode: 'NG-KO', latitude: 7.7337, longitude: 6.6906 },
    { stateName: 'Kwara', stateCode: 'NG-KW', latitude: 8.9669, longitude: 4.3874 },
    { stateName: 'Lagos', stateCode: 'NG-LA', latitude: 6.5244, longitude: 3.3792 },
    { stateName: 'Nasarawa', stateCode: 'NG-NA', latitude: 8.5378, longitude: 8.5339 },
    { stateName: 'Niger', stateCode: 'NG-NI', latitude: 9.9309, longitude: 5.5983 },
    { stateName: 'Ogun', stateCode: 'NG-OG', latitude: 7.1475, longitude: 3.3619 },
    { stateName: 'Ondo', stateCode: 'NG-ON', latitude: 7.2508, longitude: 5.2103 },
    { stateName: 'Osun', stateCode: 'NG-OS', latitude: 7.5629, longitude: 4.5199 },
    { stateName: 'Oyo', stateCode: 'NG-OY', latitude: 7.3775, longitude: 3.9470 },
    { stateName: 'Plateau', stateCode: 'NG-PL', latitude: 9.2182, longitude: 9.5179 },
    { stateName: 'Rivers', stateCode: 'NG-RI', latitude: 4.8156, longitude: 7.0498 },
    { stateName: 'Sokoto', stateCode: 'NG-SO', latitude: 13.0059, longitude: 5.2476 },
    { stateName: 'Taraba', stateCode: 'NG-TA', latitude: 8.8937, longitude: 11.3596 },
    { stateName: 'Yobe', stateCode: 'NG-YO', latitude: 11.7489, longitude: 11.9662 },
    { stateName: 'Zamfara', stateCode: 'NG-ZA', latitude: 12.1704, longitude: 6.6590 }
];

module.exports = {
    async up(queryInterface) {
        const transaction = await queryInterface.sequelize.transaction();

        try {
            const now = new Date();

            const columns = ['stateName', 'stateCode', 'latitude', 'longitude', 'createdAt', 'updatedAt'];

            const values = [];
            const placeholders = [];

            states.forEach((state, index) => {
                const offset = index * columns.length;

                placeholders.push(
                    `($${offset + 1}, $${offset + 2}, $${offset + 3}, $${offset + 4}, $${offset + 5}, $${offset + 6})`
                );

                values.push(
                    state.stateName,
                    state.stateCode,
                    state.latitude,
                    state.longitude,
                    now,
                    now
                );
            });

            const sql = `
                INSERT INTO "states"
                ("${columns.join('", "')}")
                VALUES ${placeholders.join(', ')}
                ON CONFLICT ("stateCode")
                DO UPDATE SET
                    "stateName" = EXCLUDED."stateName",
                    "latitude" = EXCLUDED."latitude",
                    "longitude" = EXCLUDED."longitude",
                    "updatedAt" = EXCLUDED."updatedAt";
            `;

            await queryInterface.sequelize.query(sql, {
                bind: values,
                transaction
            });

            await transaction.commit();

        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    },

    async down(queryInterface) {
        const stateCodes = states.map(state => state.stateCode);

        await queryInterface.bulkDelete('states', {
            stateCode: stateCodes
        });
    }
};

// ON CONFLICT: The database has unique constraints on stateCode. If you run this seeder again, PostgreSQL updates the existing reference records instead of inserting duplicates.