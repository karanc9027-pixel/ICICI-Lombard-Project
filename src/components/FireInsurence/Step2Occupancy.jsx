import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { nextStep, prevStep, updateOccupancy, setValidationError } from "../../redux/slices/fireInsuranceSlice";
import { useNavigate } from "react-router-dom";
import "../../ui/form css/Step2Occupancy.css";

const Step2Occupancy = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const data = useSelector(state => state.fireInsurance.occupancyDetails);
    const validationErrors = useSelector(state => state.fireInsurance.validation);

    const [showErrors, setShowErrors] = useState(false);

    const propertyTypes = ["Shop", "Office", "Warehouse", "Others"];
    const occupations = ["Bookstore", "Chemist", "Groceries", "Hardware store"];

    const handleBack = () => {
        dispatch(prevStep());
        navigate("/fire-insurance");
    };

    const handleGetQuote = () => {
        setShowErrors(true);

        // Validate all fields
        let hasErrors = false;

        if (!data.propertyUse) {
            dispatch(setValidationError({ field: 'propertyUse', error: 'Please select property type' }));
            hasErrors = true;
        }

        if (!data.occupation) {
            dispatch(setValidationError({ field: 'occupation', error: 'Please select occupation' }));
            hasErrors = true;
        }

        if (!data.ownership) {
            dispatch(setValidationError({ field: 'ownership', error: 'Please select ownership type' }));
            hasErrors = true;
        }

        // If valid, proceed
        if (!hasErrors) {
            dispatch(nextStep());
            navigate("/fire-insurance/plan");
        }
    };

    const handlePropertySelect = (property) => {
        dispatch(updateOccupancy({ field: "propertyUse", value: property }));
        dispatch(setValidationError({ field: 'propertyUse', error: '' }));
    };

    const handleOccupationSelect = (occupation) => {
        dispatch(updateOccupancy({ field: "occupation", value: occupation }));
        dispatch(setValidationError({ field: 'occupation', error: '' }));
    };

    const handleOwnershipSelect = (ownership) => {
        dispatch(updateOccupancy({ field: "ownership", value: ownership }));
        dispatch(setValidationError({ field: 'ownership', error: '' }));
    };

    const isFormValid = data.propertyUse && data.occupation && data.ownership;

    return (
        <div className="fire-card">
            {/* Header */}
            <div className="fire-card-header">
                <button
                    className="fire-back-btn"
                    onClick={handleBack}
                    title="Go back"
                >
                    ← Back
                </button>

                <span className="step-indicator">Step 2/2</span>
            </div>

            <h3 className="fire-section-title">What do you want to cover?</h3>

            {/* Property use cards */}
            <div className="fire-section">
                <label className="fire-label">Property Type *</label>
                <div className="fire-grid">
                    {propertyTypes.map(item => (
                        <div
                            key={item}
                            className={`fire-grid-card ${data.propertyUse === item ? "active" : ""}`}
                            onClick={() => handlePropertySelect(item)}
                        >
                            <span className="fire-grid-icon">
                                {item === "Shop" && "🏪"}
                                {item === "Office" && "🏢"}
                                {item === "Warehouse" && "🏭"}
                                {item === "Others" && "🏗️"}
                            </span>
                            <span className="fire-grid-text">{item}</span>
                        </div>
                    ))}
                </div>
                {showErrors && validationErrors.propertyUse && (
                    <span className="error-message">
                        <i className="error-icon">⚠</i> {validationErrors.propertyUse}
                    </span>
                )}
            </div>

            {/* Popular occupancy */}
            <div className="fire-section">
                <label className="fire-label">Popular Occupancy *</label>
                <div className="fire-chips">
                    {occupations.map(o => (
                        <button
                            key={o}
                            className={`fire-chip ${data.occupation === o ? "active" : ""}`}
                            onClick={() => handleOccupationSelect(o)}
                        >
                            {o}
                        </button>
                    ))}
                </div>
                {showErrors && validationErrors.occupation && (
                    <span className="error-message">
                        <i className="error-icon">⚠</i> {validationErrors.occupation}
                    </span>
                )}
            </div>

            {/* Ownership */}
            <div className="fire-section">
                <label className="fire-label">Select Property Type *</label>
                <div className="fire-radio-group">
                    <label className="fire-radio">
                        <input
                            type="radio"
                            name="ownership"
                            checked={data.ownership === "Owner"}
                            onChange={() => handleOwnershipSelect("Owner")}
                        />
                        <span className="fire-radio-custom"></span>
                        <span className="fire-radio-label">Owner</span>
                    </label>

                    <label className="fire-radio">
                        <input
                            type="radio"
                            name="ownership"
                            checked={data.ownership === "Tenant"}
                            onChange={() => handleOwnershipSelect("Tenant")}
                        />
                        <span className="fire-radio-custom"></span>
                        <span className="fire-radio-label">Tenant</span>
                    </label>
                </div>
                {showErrors && validationErrors.ownership && (
                    <span className="error-message">
                        <i className="error-icon">⚠</i> {validationErrors.ownership}
                    </span>
                )}
            </div>

            {/* CTA */}
            <button
                className="fire-btn-primary"
                disabled={!isFormValid}
                onClick={handleGetQuote}
            >
                Get Quote
            </button>
        </div>
    );
};

export default Step2Occupancy;
