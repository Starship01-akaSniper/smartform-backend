// Form Analysis Service - AI-like form processing

class FormAnalyzerService {
    // Analyze form and return simplified structure
    analyzeForm(formData) {
        console.log('📊 Analyzing form:', formData.formId);

        const simplified = {
            formId: formData.formId,
            categories: this.categorizeFields(formData.fields),
            fieldMapping: this.createFieldMapping(formData.fields),
            complexity: this.calculateComplexity(formData.fields),
            estimatedTime: this.estimateFillingTime(formData.fields)
        };

        return simplified;
    }

    // Categorize form fields into logical groups
    categorizeFields(fields) {
        const categories = {
            'Personal Information': [],
            'Contact Information': [],
            'Address': [],
            'Employment': [],
            'Education': [],
            'Other': []
        };

        fields.forEach(field => {
            const category = this.detectCategory(field);

            if (!categories[category]) {
                categories[category] = [];
            }

            categories[category].push({
                id: field.id,
                name: field.name,
                label: field.label,
                type: field.fieldType,
                required: field.required,
                placeholder: field.placeholder,
                options: field.options
            });
        });

        // Remove empty categories
        Object.keys(categories).forEach(key => {
            if (categories[key].length === 0) {
                delete categories[key];
            }
        });

        return categories;
    }

    // Detect field category
    detectCategory(field) {
        const type = field.fieldType?.toLowerCase() || '';
        const label = field.label?.toLowerCase() || '';
        const name = field.name?.toLowerCase() || '';

        // Personal info
        if (['firstname', 'lastname', 'fullname', 'dateofbirth'].includes(type) ||
            label.includes('name') || label.includes('birth')) {
            return 'Personal Information';
        }

        // Contact
        if (['email', 'phone'].includes(type) ||
            label.includes('email') || label.includes('phone')) {
            return 'Contact Information';
        }

        // Address
        if (['address', 'street', 'city', 'state', 'zipcode', 'country'].includes(type) ||
            label.includes('address') || label.includes('city') || label.includes('zip')) {
            return 'Address';
        }

        // Employment
        if (type === 'company' || label.includes('employ') || label.includes('company') ||
            label.includes('job') || label.includes('position')) {
            return 'Employment';
        }

        // Education
        if (label.includes('school') || label.includes('education') ||
            label.includes('degree') || label.includes('university')) {
            return 'Education';
        }

        return 'Other';
    }

    // Create mapping between simplified and original fields
    createFieldMapping(fields) {
        const mapping = {};

        fields.forEach(field => {
            mapping[field.id] = {
                selector: field.selector,
                originalType: field.type,
                fieldType: field.fieldType,
                name: field.name,
                validation: this.getValidationRules(field)
            };
        });

        return mapping;
    }

    // Get validation rules for a field
    getValidationRules(field) {
        const rules = {
            required: field.required
        };

        // Email validation
        if (field.fieldType === 'email') {
            rules.pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            rules.message = 'Please enter a valid email address';
        }

        // Phone validation
        if (field.fieldType === 'phone') {
            rules.pattern = /^[\d\s\-\+\(\)]+$/;
            rules.message = 'Please enter a valid phone number';
        }

        // Zip code validation
        if (field.fieldType === 'zipCode') {
            rules.pattern = /^\d{5}(-\d{4})?$/;
            rules.message = 'Please enter a valid ZIP code';
        }

        return rules;
    }

    // Calculate form complexity score
    calculateComplexity(fields) {
        const fieldCount = fields.length;
        const requiredCount = fields.filter(f => f.required).length;
        const selectCount = fields.filter(f => f.type === 'select').length;

        let score = 0;

        if (fieldCount < 5) score = 1; // Simple
        else if (fieldCount < 15) score = 2; // Moderate
        else if (fieldCount < 30) score = 3; // Complex
        else score = 4; // Very Complex

        return {
            score,
            level: ['', 'Simple', 'Moderate', 'Complex', 'Very Complex'][score],
            fieldCount,
            requiredCount,
            selectCount
        };
    }

    // Estimate time to fill form
    estimateFillingTime(fields) {
        // Rough estimate: 5 seconds per text field, 8 seconds per select/complex field
        const textFields = fields.filter(f => f.type !== 'select').length;
        const selectFields = fields.filter(f => f.type === 'select').length;

        const seconds = (textFields * 5) + (selectFields * 8);
        const minutes = Math.ceil(seconds / 60);

        return {
            seconds,
            minutes,
            display: minutes === 1 ? '1 minute' : `${minutes} minutes`
        };
    }

    // Generate smart suggestions for field values
    generateSuggestions(field, userData = {}) {
        const suggestions = [];

        // Use previously saved data if available
        if (userData[field.fieldType]) {
            suggestions.push(userData[field.fieldType]);
        }

        // Add common suggestions based on field type
        switch (field.fieldType) {
            case 'country':
                suggestions.push('United States', 'Canada', 'United Kingdom');
                break;
            case 'state':
                suggestions.push('California', 'New York', 'Texas', 'Florida');
                break;
        }

        return suggestions;
    }
}

module.exports = new FormAnalyzerService();
