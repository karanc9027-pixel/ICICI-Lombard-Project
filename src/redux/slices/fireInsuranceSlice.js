import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    step: 1,

    leadDetails: {
        mobile: "",
        companyName: "",
        pincode: "",
        email: "",
        agreeTnc: true,
        whatsappOptIn: true,
    },

    occupancyDetails: {
        propertyUse: "",
        occupation: "",
        ownership: "",
    },

    plans: {
        Standard: {
            price: 2725,
            benefits: 12,
            includes: [
                "Fire and lightning",
                "Earthquake",
                "Natural disasters",
            ],
        },
        Essential: {
            price: 2873,
            benefits: 14,
            recommended: true,
            includes: [
                "Fire and lightning",
                "Earthquake",
                "Natural disasters",
                "Theft & Burglary",
                "Money in Safe",
            ],
        },
        Premium: {
            price: 3763,
            benefits: 18,
            includes: [
                "Fire and lightning",
                "Earthquake",
                "Natural disasters",
                "Theft & Burglary",
                "Money in Safe",
                "Cash in transit",
                "Glass breakage",
                "Public liability",
            ],
        },
    },

    selectedPlan: "Essential",

    additionalCovers: 148,
    gstPercent: 18,

    // Validation state
    validation: {
        mobile: '',
        companyName: '',
        pincode: '',
        email: '',
        propertyUse: '',
        occupation: '',
        ownership: ''
    },

    // Submission state
    isSubmitting: false,
    submissionError: null,
    applicationId: null,
};


const fireInsuranceSlice = createSlice({
    name: "fireInsurance",
    initialState,
    reducers: {
        updateLead: (state, action) => {
            const { field, value } = action.payload;
            state.leadDetails[field] = value;
        },

        updateOccupancy: (state, action) => {
            const { field, value } = action.payload;
            state.occupancyDetails[field] = value;
        },

        selectPlan: (state, action) => {
            state.selectedPlan = action.payload;
        },

        nextStep: (state) => {
            state.step += 1;
        },

        prevStep: (state) => {
            state.step -= 1;
        },

        setValidationError: (state, action) => {
            const { field, error } = action.payload;
            state.validation[field] = error;
        },

        clearValidationErrors: (state) => {
            state.validation = {
                mobile: '',
                companyName: '',
                pincode: '',
                email: '',
                propertyUse: '',
                occupation: '',
                ownership: ''
            };
        },

        setValidationErrors: (state, action) => {
            state.validation = { ...state.validation, ...action.payload };
        },

        setSubmitting: (state, action) => {
            state.isSubmitting = action.payload;
        },

        setSubmissionError: (state, action) => {
            state.submissionError = action.payload;
        },

        setApplicationId: (state, action) => {
            state.applicationId = action.payload;
        },

        resetForm: () => initialState,
    },
});

export const {
    updateLead,
    updateOccupancy,
    selectPlan,
    nextStep,
    prevStep,
    setValidationError,
    clearValidationErrors,
    setValidationErrors,
    setSubmitting,
    setSubmissionError,
    setApplicationId,
    resetForm,
} = fireInsuranceSlice.actions;

export default fireInsuranceSlice.reducer;
