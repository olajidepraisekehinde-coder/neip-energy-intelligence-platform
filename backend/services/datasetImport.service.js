'use strict';

const XLSX = require('xlsx');

const { sequelize, State, StateIndicator, EnergyProject, DatasetUpload, DatasetUploadError } = require('../models');

class DatasetImportService {

    // Normalize values for consistent comparisons.
    normalize(value) {
        return String(value ?? '').trim().toLowerCase();
    }

    // Check whether a value is a valid number.
    isValidNumber(value) {
        return value !== null &&
            value !== undefined &&
            value !== '' &&
            Number.isFinite(Number(value));
    }

    // Validate a numeric range.
    isWithinRange(value, min, max) {
        return this.isValidNumber(value) &&
            Number(value) >= min &&
            Number(value) <= max;
    }

    // Validate non-negative numbers.
    isNonNegative(value) {
        return this.isValidNumber(value) &&
            Number(value) >= 0;
    }

    // Validate non-negative integers.
    isNonNegativeInteger(value) {
        return this.isNonNegative(value) &&
            Number.isInteger(Number(value));
    }

    // Convert optional numeric values.
    optionalNumber(value) {
        return value === null || value === undefined || value === ''
            ? null
            : Number(value);
    }

    // Validate geographic coordinates.
    validateCoordinates(latitude, longitude) {
        const errors = [];

        if (!this.isWithinRange(latitude, -90, 90)) {
            errors.push({
                fieldName: 'latitude',
                rejectedValue: latitude,
                errorMessage: 'Latitude must be between -90 and 90.'
            });
        }

        if (!this.isWithinRange(longitude, -180, 180)) {
            errors.push({
                fieldName: 'longitude',
                rejectedValue: longitude,
                errorMessage: 'Longitude must be between -180 and 180.'
            });
        }

        return errors;
    }

    // Read a required worksheet.
    readWorksheet(workbook, sheetName) {
        const sheet = workbook.Sheets[sheetName];

        if (!sheet) {
            throw new Error(
                `Required worksheet "${sheetName}" is missing.`
            );
        }

        return XLSX.utils.sheet_to_json(sheet, {
            defval: null,
            raw: true
        });
    }

    // Record individual row validation errors.
    async recordError(uploadId, rowNumber, error, transaction) {
        return DatasetUploadError.create({
            uploadId,
            rowNumber,
            fieldName: error.fieldName || null,
            rejectedValue: error.rejectedValue == null
                ? null
                : String(error.rejectedValue),
            errorMessage: error.errorMessage
        }, { transaction });
    }

    // Validate state indicator records.
    validateStateIndicator(row) {
        const errors = [];

        if (!row.state) {
            errors.push({
                fieldName: 'state',
                rejectedValue: row.state,
                errorMessage: 'State name is required.'
            });
        }

        if (!row.state_code) {
            errors.push({
                fieldName: 'state_code',
                rejectedValue: row.state_code,
                errorMessage: 'State code is required.'
            });
        }

        const percentageFields = [
            {
                field: 'electricity_access_pct_synthetic',
                label: 'Electricity access'
            },
            {
                field: 'grid_supply_reliability_pct_synthetic',
                label: 'Grid reliability'
            },
            {
                field: 'clean_cooking_access_pct_synthetic',
                label: 'Clean cooking'
            }
        ];

        for (const item of percentageFields) {
            if (!this.isWithinRange(row[item.field], 0, 100)) {
                errors.push({
                    fieldName: item.field,
                    rejectedValue: row[item.field],
                    errorMessage: `${item.label} must be between 0 and 100.`
                });
            }
        }

        const integerFields = [
            'mini_grid_sites_synthetic',
            'solar_public_facility_projects_synthetic'
        ];

        for (const field of integerFields) {
            if (!this.isNonNegativeInteger(row[field])) {
                errors.push({
                    fieldName: field,
                    rejectedValue: row[field],
                    errorMessage: `${field} must be a non-negative integer.`
                });
            }
        }

        if (!this.isNonNegative(row.population_millions_synthetic)) {
            errors.push({
                fieldName: 'population_millions_synthetic',
                rejectedValue: row.population_millions_synthetic,
                errorMessage: 'Population must be a non-negative number.'
            });
        }

        const currentYear = new Date().getFullYear();

        if (
            row.reporting_year === null ||
            row.reporting_year === undefined ||
            row.reporting_year === '' ||
            !Number.isInteger(Number(row.reporting_year)) ||
            Number(row.reporting_year) < 2000 ||
            Number(row.reporting_year) > currentYear
        ) {
            errors.push({
                fieldName: 'reporting_year',
                rejectedValue: row.reporting_year,
                errorMessage: 'Reporting year must be a valid year.'
            });
        }

        errors.push(
            ...this.validateCoordinates(row.latitude, row.longitude)
        );

        return errors;
    }

    // Validate energy project records.
    validateEnergyProject(row) {
        const errors = [];

        const requiredFields = [
            'project_id',
            'project_name',
            'state',
            'project_type',
            'status'
        ];

        for (const field of requiredFields) {
            if (
                row[field] === null ||
                row[field] === undefined ||
                String(row[field]).trim() === ''
            ) {
                errors.push({
                    fieldName: field,
                    rejectedValue: row[field],
                    errorMessage: `${field} is required.`
                });
            }
        }

        if (
            row.capacity_kw !== null &&
            row.capacity_kw !== undefined &&
            row.capacity_kw !== '' &&
            !this.isNonNegative(row.capacity_kw)
        ) {
            errors.push({
                fieldName: 'capacity_kw',
                rejectedValue: row.capacity_kw,
                errorMessage: 'Capacity must be non-negative.'
            });
        }

        if (
            row.beneficiaries_estimate !== null &&
            row.beneficiaries_estimate !== undefined &&
            row.beneficiaries_estimate !== '' &&
            !this.isNonNegativeInteger(row.beneficiaries_estimate)
        ) {
            errors.push({
                fieldName: 'beneficiaries_estimate',
                rejectedValue: row.beneficiaries_estimate,
                errorMessage: 'Beneficiaries must be a non-negative integer.'
            });
        }

        if (
            row.commissioning_year !== null &&
            row.commissioning_year !== undefined &&
            row.commissioning_year !== '' &&
            (
                !Number.isInteger(Number(row.commissioning_year)) ||
                Number(row.commissioning_year) < 1900 ||
                Number(row.commissioning_year) > new Date().getFullYear()
            )
        ) {
            errors.push({
                fieldName: 'commissioning_year',
                rejectedValue: row.commissioning_year,
                errorMessage: 'Commissioning year must be a valid year.'
            });
        }

        errors.push(
            ...this.validateCoordinates(row.latitude, row.longitude)
        );

        return errors;
    }

    // Process state indicator worksheet.
 async processStateIndicators(rows, uploadId, states, transaction) {
    let successful = 0;
    let failed = 0;

    const stateMap = new Map(
        states.map(state => [
            this.normalize(state.stateName),
            state
        ])
    );

    for (let index = 0; index < rows.length; index++) {
        const row = rows[index];
        const rowNumber = index + 2;

        const errors = this.validateStateIndicator(row);

        const state = stateMap.get(
            this.normalize(row.state)
        );

        if (!state) {
            errors.push({
                fieldName: 'state',
                rejectedValue: row.state,
                errorMessage: 'State does not exist in the database.'
            });
        }

        if (errors.length) {
            failed++;

            for (const error of errors) {
                await this.recordError(
                    uploadId,
                    rowNumber,
                    error,
                    transaction
                );
            }

            continue;
        }

        const values = {
            datasetUploadId: uploadId,
            stateId: state.id,
            reportingYear: Number(row.reporting_year),
            electricityAccessPct: Number(row.electricity_access_pct_synthetic),
            gridReliabilityPct: Number(row.grid_supply_reliability_pct_synthetic),
            cleanCookingPct: Number(row.clean_cooking_access_pct_synthetic),
            miniGridSites: Number(row.mini_grid_sites_synthetic),
            solarPublicFacilityProjects: Number(row.solar_public_facility_projects_synthetic),
            averageTariff: Number(row.illustrative_average_tariff_ngn_kwh),
            population: Math.round(Number(row.population_millions_synthetic) * 1000000),
            dataSource: 'NEIP supplied demo workbook',
            dataStatus: 'demo'
        };

        const existing = await StateIndicator.findOne({
            where: {
                stateId: state.id,
                reportingYear: values.reportingYear
            },
            transaction
        });

        if (existing) {
            await existing.update(values, { transaction });
        } else {
            await StateIndicator.create(values, { transaction });
        }

        await state.update({
            latitude: this.optionalNumber(row.latitude),
            longitude: this.optionalNumber(row.longitude)
        }, { transaction });

        successful++;
    }

    return { successful, failed };
}

    // Process energy project worksheet.
async processEnergyProjects(rows, uploadId, states, transaction) {
    let successful = 0;
    let failed = 0;

    const stateMap = new Map(
        states.map(state => [
            this.normalize(state.stateName),
            state
        ])
    );

    const seenProjectIds = new Set();

    for (let index = 0; index < rows.length; index++) {
        const row = rows[index];
        const rowNumber = index + 2;

        const errors = this.validateEnergyProject(row);

        const projectId = String(row.project_id ?? '').trim();
        const normalizedProjectId = this.normalize(projectId);

        const state = stateMap.get(
            this.normalize(row.state)
        );

        if (!state) {
            errors.push({
                fieldName: 'state',
                rejectedValue: row.state,
                errorMessage: 'Project state does not exist.'
            });
        }

        // Detect duplicate IDs within the uploaded workbook.
        if (normalizedProjectId) {
            if (seenProjectIds.has(normalizedProjectId)) {
                errors.push({
                    fieldName: 'project_id',
                    rejectedValue: projectId,
                    errorMessage: 'Duplicate project ID within the uploaded workbook.'
                });
            } else {
                seenProjectIds.add(normalizedProjectId);
            }
        }

        if (errors.length) {
            failed++;

            for (const error of errors) {
                await this.recordError(
                    uploadId,
                    rowNumber,
                    error,
                    transaction
                );
            }

            continue;
        }

        const values = {
            datasetUploadId: uploadId,
            externalProjectId: projectId,
            stateId: state.id,
            projectName: String(row.project_name).trim(),
            projectType: String(row.project_type).trim(),
            status: String(row.status).trim(),
            capacityKw: this.optionalNumber(row.capacity_kw),
            beneficiaries: this.optionalNumber(row.beneficiaries_estimate),
            latitude: this.optionalNumber(row.latitude),
            longitude: this.optionalNumber(row.longitude),
            commissioningYear: this.optionalNumber(row.commissioning_year),
            dataStatus: 'demo'
        };

        // Check whether the project already exists.
        const existingProject = await EnergyProject.findOne({
            where: {
                externalProjectId: projectId
            },
            transaction
        });

        if (existingProject) {
            await existingProject.update(values, { transaction });
        } else {
            await EnergyProject.create(values, { transaction });
        }

        successful++;
    }

    return { successful, failed };
}

    // Main import operation.
    async importDataset(file, metadata = {}) {

        if (!file || !file.path) {
            throw new Error('An Excel file is required.');
        }

        // Create upload history before reading the workbook.
        const upload = await DatasetUpload.create({
            fileName: file.filename,
            originalFileName: file.originalname,
            uploadStatus: 'processing',
            totalRows: 0,
            successfulRows: 0,
            failedRows: 0,
            dataSource: metadata.dataSource || 'NEIP supplied demo workbook',
            collectionDate: metadata.collectionDate || null,
            methodology: metadata.methodology || null,
            geographicLevel: metadata.geographicLevel || 'State and project',
            confidenceLevel: metadata.confidenceLevel || 'Demo'
        });

        let transaction;

        try {

            // Read the Excel workbook.
            const workbook = XLSX.readFile(file.path);

            const indicatorRows = this.readWorksheet(
                workbook,
                'State_Indicators'
            );


            const projectRows = this.readWorksheet(
                workbook,
                'Demo_Project_Records'
            );

            if (!indicatorRows.length || !projectRows.length) {
                throw new Error(
                    'One or more required worksheets contain no records.'
                );
            }

            const totalRows =
                indicatorRows.length + projectRows.length;

            await upload.update({
                totalRows
            });

            // Start transaction after workbook structure is verified.
            transaction = await sequelize.transaction();

            const states = await State.findAll({
                transaction
            });

            const indicatorResult = await this.processStateIndicators(
                indicatorRows,
                upload.id,
                states,
                transaction
            );

            const projectResult = await this.processEnergyProjects(
                projectRows,
                upload.id,
                states,
                transaction
            );
            // const projectResult = { successful: 0, failed: 0 };
            
            const successfulRows =
                indicatorResult.successful +
                projectResult.successful;

            const failedRows =
                indicatorResult.failed +
                projectResult.failed;

            let uploadStatus = 'success';

            if (failedRows > 0 && successfulRows > 0) {
                uploadStatus = 'partial';
            } else if (failedRows > 0) {
                uploadStatus = 'failed';
            }

            await upload.update({
                uploadStatus,
                successfulRows,
                failedRows
            }, { transaction });

            await transaction.commit();

            return {
                uploadId: upload.id,
                uploadStatus,
                totalRows,
                successfulRows,
                failedRows,
                indicatorRows: indicatorResult,
                projectRows: projectResult
            };

        } catch (error) {

            // Roll back unexpected database/import failures.
            if (transaction && !transaction.finished) {
                await transaction.rollback();
            }

            // Preserve the upload history.
            await upload.update({
                uploadStatus: 'failed'
            });

            throw error;
        }
    }
}

module.exports = new DatasetImportService();