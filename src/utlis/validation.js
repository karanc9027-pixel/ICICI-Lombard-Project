/**
 * Validation utility functions for Fire Insurance form
 */

/**
 * Validate Indian mobile number
 * @param {string} mobile - Mobile number to validate
 * @returns {object} { isValid: boolean, error: string }
 */
export const validateMobile = (mobile) => {
    if (!mobile || mobile.trim() === '') {
        return { isValid: false, error: 'Mobile number is required' };
    }

    const cleanMobile = mobile.replace(/\s/g, '');

    if (!/^\d{10}$/.test(cleanMobile)) {
        return { isValid: false, error: 'Please enter a valid 10-digit mobile number' };
    }

    if (!/^[6-9]/.test(cleanMobile)) {
        return { isValid: false, error: 'Mobile number must start with 6, 7, 8, or 9' };
    }

    return { isValid: true, error: '' };
};

/**
 * Validate email address
 * @param {string} email - Email to validate
 * @returns {object} { isValid: boolean, error: string }
 */
export const validateEmail = (email) => {
    if (!email || email.trim() === '') {
        return { isValid: false, error: 'Email address is required' };
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        return { isValid: false, error: 'Please enter a valid email address' };
    }

    return { isValid: true, error: '' };
};

/**
 * Validate Indian pincode
 * @param {string} pincode - Pincode to validate
 * @returns {object} { isValid: boolean, error: string }
 */
export const validatePincode = (pincode) => {
    if (!pincode || pincode.trim() === '') {
        return { isValid: false, error: 'Pincode is required' };
    }

    const cleanPincode = pincode.replace(/\s/g, '');

    if (!/^\d{6}$/.test(cleanPincode)) {
        return { isValid: false, error: 'Please enter a valid 6-digit pincode' };
    }

    return { isValid: true, error: '' };
};

/**
 * Validate required field
 * @param {string} value - Value to validate
 * @param {string} fieldName - Name of the field for error message
 * @returns {object} { isValid: boolean, error: string }
 */
export const validateRequired = (value, fieldName = 'This field') => {
    if (!value || value.trim() === '') {
        return { isValid: false, error: `${fieldName} is required` };
    }

    if (value.trim().length < 2) {
        return { isValid: false, error: `${fieldName} must be at least 2 characters` };
    }

    return { isValid: true, error: '' };
};

/**
 * Validate all Step 1 fields
 * @param {object} leadDetails - Lead details object
 * @returns {object} { isValid: boolean, errors: object }
 */
export const validateStep1 = (leadDetails) => {
    const errors = {};
    let isValid = true;

    const mobileValidation = validateMobile(leadDetails.mobile);
    if (!mobileValidation.isValid) {
        errors.mobile = mobileValidation.error;
        isValid = false;
    }

    const companyValidation = validateRequired(leadDetails.companyName, 'Company name');
    if (!companyValidation.isValid) {
        errors.companyName = companyValidation.error;
        isValid = false;
    }

    const pincodeValidation = validatePincode(leadDetails.pincode);
    if (!pincodeValidation.isValid) {
        errors.pincode = pincodeValidation.error;
        isValid = false;
    }

    const emailValidation = validateEmail(leadDetails.email);
    if (!emailValidation.isValid) {
        errors.email = emailValidation.error;
        isValid = false;
    }

    return { isValid, errors };
};

/**
 * Validate all Step 2 fields
 * @param {object} occupancyDetails - Occupancy details object
 * @returns {object} { isValid: boolean, errors: object }
 */
export const validateStep2 = (occupancyDetails) => {
    const errors = {};
    let isValid = true;

    if (!occupancyDetails.propertyUse) {
        errors.propertyUse = 'Please select property type';
        isValid = false;
    }

    if (!occupancyDetails.occupation) {
        errors.occupation = 'Please select occupation';
        isValid = false;
    }

    if (!occupancyDetails.ownership) {
        errors.ownership = 'Please select ownership type';
        isValid = false;
    }

    return { isValid, errors };
};
