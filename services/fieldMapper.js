// Field Mapper Service - Maps simplified data to original form fields

class FieldMapperService {
    // Map user data from simplified form to original form structure
    mapUserDataToForm(userData, fieldMapping) {
        console.log('🗺️ Mapping user data to form fields');

        const mappedData = {};

        for (const [fieldId, value] of Object.entries(userData)) {
            const mapping = fieldMapping[fieldId];

            if (!mapping) {
                console.warn(`No mapping found for field: ${fieldId}`);
                continue;
            }

            // Apply transformations if needed
            const transformedValue = this.transformValue(value, mapping);

            mappedData[fieldId] = {
                value: transformedValue,
                selector: mapping.selector,
                type: mapping.originalType
            };
        }

        return mappedData;
    }

    // Transform value based on field type
    transformValue(value, mapping) {
        const fieldType = mapping.fieldType;

        switch (fieldType) {
            case 'phone':
                return this.formatPhone(value);

            case 'zipCode':
                return this.formatZipCode(value);

            case 'email':
                return value.trim().toLowerCase();

            case 'fullName':
                return this.capitalizeWords(value);

            case 'firstName':
            case 'lastName':
                return this.capitalize(value);

            default:
                return value;
        }
    }

    // Format phone number
    formatPhone(phone) {
        // Remove all non-digits
        const digits = phone.replace(/\D/g, '');

        // Format as (XXX) XXX-XXXX for US numbers
        if (digits.length === 10) {
            return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
        }

        return phone; // Return original if not standard format
    }

    // Format ZIP code
    formatZipCode(zip) {
        const digits = zip.replace(/\D/g, '');

        if (digits.length === 9) {
            return `${digits.slice(0, 5)}-${digits.slice(5)}`;
        }

        return digits.slice(0, 5); // Return 5-digit ZIP
    }

    // Capitalize first letter
    capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    }

    // Capitalize all words
    capitalizeWords(str) {
        return str.split(' ')
            .map(word => this.capitalize(word))
            .join(' ');
    }

    // Validate mapped data
    validateMappedData(mappedData, fieldMapping) {
        const errors = [];

        for (const [fieldId, data] of Object.entries(mappedData)) {
            const mapping = fieldMapping[fieldId];

            if (!mapping) continue;

            // Check required fields
            if (mapping.validation?.required && !data.value) {
                errors.push({
                    fieldId,
                    message: `${mapping.name} is required`
                });
            }

            // Check pattern validation
            if (mapping.validation?.pattern && data.value) {
                if (!mapping.validation.pattern.test(data.value)) {
                    errors.push({
                        fieldId,
                        message: mapping.validation.message || `Invalid format for ${mapping.name}`
                    });
                }
            }
        }

        return {
            isValid: errors.length === 0,
            errors
        };
    }

    // Smart fill - attempt to intelligently fill missing fields
    smartFill(userData, fieldMapping, previousData = {}) {
        const filled = { ...userData };

        // Fill from previous data if available
        for (const [fieldId, mapping] of Object.entries(fieldMapping)) {
            if (!filled[fieldId] && previousData[mapping.fieldType]) {
                filled[fieldId] = previousData[mapping.fieldType];
            }
        }

        // Auto-generate some fields
        if (!filled.fullName && (filled.firstName || filled.lastName)) {
            filled.fullName = [filled.firstName, filled.lastName]
                .filter(Boolean)
                .join(' ');
        }

        return filled;
    }
}

module.exports = new FieldMapperService();
