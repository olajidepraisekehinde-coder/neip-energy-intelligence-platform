const sequelize = require("./config/database");

const testPostGIS = async () => {
    try {
        const [result] = await sequelize.query(
            "SELECT PostGIS_Full_Version() AS version"
        );

        console.log("PostGIS connection successful!");
        console.log(result[0].version);

    } catch (error) {
        console.error("PostGIS error:", error.message);

    } finally {
        await sequelize.close();
    }
};

testPostGIS();