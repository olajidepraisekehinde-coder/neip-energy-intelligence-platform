// ?variant="standard", title="importStateBoundaries.scripts.js" , id="63821"
const fs = require("node:fs");
const path = require("node:path");
const { State, sequelize } = require("../models");

class ImportStateBoundaries {

    static async readGeoJson() {
        const geoJsonPath = path.join(__dirname, "../uploads/boundaries/nigeria-regions.geojson");

        const fileContent = await fs.promises.readFile(geoJsonPath, "utf-8");

        const data = JSON.parse(fileContent);

        console.log("Total features:", data.features.length);

        return data;
    }

    static async importBoundaries() {
        const transaction = await sequelize.transaction();

        try {
            const data = await this.readGeoJson();

            if (!Array.isArray(data.features) || data.features.length !== 37) {
                throw new Error("Expected exactly 37 GeoJSON features.");
            }

            const seenStateCodes = new Set();

            let matched = 0;
            let imported = 0;

            for (const feature of data.features) {
                const stateCode = feature.properties?.iso_3166_2;

                if (!stateCode) {
                    throw new Error("A GeoJSON feature is missing its state code.");
                }

                if (seenStateCodes.has(stateCode)) {
                    throw new Error(`Duplicate state code found: ${stateCode}`);
                }

                seenStateCodes.add(stateCode);

                if (feature.geometry?.type !== "MultiPolygon") {
                    throw new Error(
                        `Invalid geometry type for ${stateCode}: ${feature.geometry?.type}`
                    );
                }

                const state = await State.findOne({
                    where: { stateCode },
                    transaction
                });

                if (!state) {
                    throw new Error(
                        `No database state matches GeoJSON code: ${stateCode}`
                    );
                }

                matched++;

                const geometry = JSON.stringify(feature.geometry);

                await sequelize.query(
                    `
                    UPDATE "states"
                    SET "boundary" = ST_SetSRID(
                        ST_GeomFromGeoJSON(:geometry),
                        4326
                    )
                    WHERE "stateCode" = :stateCode
                    `,
                    {
                        replacements: {
                            geometry,
                            stateCode
                        },
                        transaction
                    }
                );

                imported++;
            }

            if (matched !== 37 || imported !== 37) {
                throw new Error("Not all 37 state boundaries were imported.");
            }

            await transaction.commit();

            console.log("Boundary import completed successfully.");
            console.log("Matched states:", matched);
            console.log("Imported boundaries:", imported);

        } catch (error) {
            await transaction.rollback();

            console.error("Boundary import failed:", error.message);
            throw error;
        }
    }
}

ImportStateBoundaries.importBoundaries().catch(console.error)
    .finally(async () => {
        await sequelize.close();
    });

module.exports = ImportStateBoundaries;