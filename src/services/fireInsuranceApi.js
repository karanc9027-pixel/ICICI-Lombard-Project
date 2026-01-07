
const API_BASE_URL = 'http://localhost:5001';

/**
 * Submit fire insurance application
 * @param {object} applicationData - Complete application data
 * @returns {Promise<object>} Response with application ID
 */
export const submitApplication = async ( applicationData ) => {
    try {
        const response = await fetch( `${ API_BASE_URL }/FireInsurance`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify( {
                ...applicationData,
                submittedAt: new Date().toISOString(),
                status: 'pending'
            } ),
        } );

        if ( !response.ok ) {
            throw new Error( `HTTP error! status: ${ response.status }` );
        }

        const data = await response.json();
        return {
            success: true,
            data,
            message: 'Application submitted successfully!'
        };
    } catch ( error ) {
        console.error( 'Error submitting application:', error );
        return {
            success: false,
            error: error.message || 'Failed to submit application. Please try again.',
            message: 'Submission failed'
        };
    }
};

/**
 * Get quote by application ID
 * @param {string} applicationId - Application ID
 * @returns {Promise<object>} Quote details
 */
export const getQuote = async ( applicationId ) => {
    try {
        const response = await fetch( `${ API_BASE_URL }/FireInsurance/${ applicationId }` );

        if ( !response.ok ) {
            throw new Error( `HTTP error! status: ${ response.status }` );
        }

        const data = await response.json();
        return {
            success: true,
            data
        };
    } catch ( error ) {
        console.error( 'Error fetching quote:', error );
        return {
            success: false,
            error: error.message || 'Failed to fetch quote'
        };
    }
};

/**
 * Get all FireInsurance
 * @returns {Promise<object>} All FireInsurance
 */
export const getAllFireInsurance = async () => {
    try {
        const response = await fetch( `${ API_BASE_URL }/FireInsurance` );

        if ( !response.ok ) {
            throw new Error( `HTTP error! status: ${ response.status }` );
        }

        const data = await response.json();
        return {
            success: true,
            data
        };
    } catch ( error ) {
        console.error( 'Error fetching FireInsurance:', error );
        return {
            success: false,
            error: error.message || 'Failed to fetch FireInsurance'
        };
    }
};
