// Form API Routes

const express = require('express');
const router = express.Router();
const formAnalyzer = require('../services/formAnalyzer');
const fieldMapper = require('../services/fieldMapper');

// POST /api/analyze-form
// Analyze a complex form and return simplified structure
router.post('/analyze-form', (req, res) => {
    try {
        const { formData } = req.body;

        if (!formData || !formData.fields) {
            return res.status(400).json({
                error: 'Invalid request',
                message: 'formData with fields array is required'
            });
        }

        console.log(`📝 Analyzing form with ${formData.fields.length} fields`);

        const simplified = formAnalyzer.analyzeForm(formData);

        res.json({
            success: true,
            simplified,
            message: `Form analyzed successfully`
        });

    } catch (error) {
        console.error('Error analyzing form:', error);
        res.status(500).json({
            error: 'Analysis failed',
            message: error.message
        });
    }
});

// POST /api/map-data
// Map simplified user data to original form structure
router.post('/map-data', (req, res) => {
    try {
        const { userData, fieldMapping, previousData } = req.body;

        if (!userData || !fieldMapping) {
            return res.status(400).json({
                error: 'Invalid request',
                message: 'userData and fieldMapping are required'
            });
        }

        console.log('🗺️ Mapping user data to form fields');

        // Smart fill missing data
        const filledData = fieldMapper.smartFill(userData, fieldMapping, previousData);

        // Map to form structure
        const mappedData = fieldMapper.mapUserDataToForm(filledData, fieldMapping);

        // Validate
        const validation = fieldMapper.validateMappedData(mappedData, fieldMapping);

        res.json({
            success: true,
            mappedData,
            validation,
            message: validation.isValid ? 'Data mapped successfully' : 'Data mapped with validation errors'
        });

    } catch (error) {
        console.error('Error mapping data:', error);
        res.status(500).json({
            error: 'Mapping failed',
            message: error.message
        });
    }
});

// GET /api/health
// Health check endpoint
router.get('/health', (req, res) => {
    res.json({
        status: 'healthy',
        service: 'SmartForm AI API',
        version: '1.0.0',
        timestamp: new Date().toISOString()
    });
});

module.exports = router;
