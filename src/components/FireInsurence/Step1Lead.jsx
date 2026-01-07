import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { updateLead, nextStep, setValidationError, clearValidationErrors } from "../../redux/slices/fireInsuranceSlice";
import { validateMobile, validateEmail, validatePincode, validateRequired } from "../../utlis/validation";
import '../../ui/form css/Step1Lead.css';

const Step1Lead = () => {
    const dispatch = useDispatch();
    const data = useSelector(state => state.fireInsurance.leadDetails);
    const validationErrors = useSelector(state => state.fireInsurance.validation);

    const [touched, setTouched] = useState({
        mobile: false,
        companyName: false,
        pincode: false,
        email: false
    });

    // Validate field on blur
    const handleBlur = (field) => {
        setTouched({ ...touched, [field]: true });
        validateField(field, data[field]);
    };

    // Validate individual field
    const validateField = (field, value) => {
        let validation;

        switch (field) {
            case 'mobile':
                validation = validateMobile(value);
                break;
            case 'email':
                validation = validateEmail(value);
                break;
            case 'pincode':
                validation = validatePincode(value);
                break;
            case 'companyName':
                validation = validateRequired(value, 'Company name');
                break;
            default:
                return;
        }

        dispatch(setValidationError({ field, error: validation.error }));
    };

    // Handle input change
    const handleChange = (field, value) => {
        dispatch(updateLead({ field, value }));

        // Clear error when user starts typing
        if (touched[field]) {
            validateField(field, value);
        }
    };

    // Check if form is valid
    const isFormValid = () => {
        const mobileValid = validateMobile(data.mobile).isValid;
        const emailValid = validateEmail(data.email).isValid;
        const pincodeValid = validatePincode(data.pincode).isValid;
        const companyValid = validateRequired(data.companyName).isValid;

        return mobileValid && emailValid && pincodeValid && companyValid;
    };

    // Handle proceed
    const handleProceed = () => {
        // Mark all fields as touched
        setTouched({
            mobile: true,
            companyName: true,
            pincode: true,
            email: true
        });

        // Validate all fields
        validateField('mobile', data.mobile);
        validateField('email', data.email);
        validateField('pincode', data.pincode);
        validateField('companyName', data.companyName);

        // If valid, proceed
        if (isFormValid()) {
            dispatch(nextStep());
        }
    };

    return (
        <div className="fire-card">
            <div className="fire-card-header">
                <h3>Tell us a few things about you</h3>
                <span className="step-indicator">Step 1/2</span>
            </div>

            <div className="fire-form-group">
                <label htmlFor="mobile">Mobile Number *</label>
                <input
                    id="mobile"
                    type="tel"
                    placeholder="Enter 10-digit mobile number"
                    value={data.mobile}
                    onChange={e => handleChange('mobile', e.target.value)}
                    onBlur={() => handleBlur('mobile')}
                    className={touched.mobile && validationErrors.mobile ? 'error' : ''}
                    maxLength="10"
                />
                {touched.mobile && validationErrors.mobile && (
                    <span className="error-message">
                        <i className="error-icon">⚠</i> {validationErrors.mobile}
                    </span>
                )}
            </div>

            <div className="fire-form-group">
                <label htmlFor="companyName">Shop / Company Name *</label>
                <input
                    id="companyName"
                    type="text"
                    placeholder="Enter your business name"
                    value={data.companyName}
                    onChange={e => handleChange('companyName', e.target.value)}
                    onBlur={() => handleBlur('companyName')}
                    className={touched.companyName && validationErrors.companyName ? 'error' : ''}
                />
                {touched.companyName && validationErrors.companyName && (
                    <span className="error-message">
                        <i className="error-icon">⚠</i> {validationErrors.companyName}
                    </span>
                )}
            </div>

            <div className="fire-form-group">
                <label htmlFor="pincode">Pincode *</label>
                <input
                    id="pincode"
                    type="text"
                    placeholder="Enter 6-digit pincode"
                    value={data.pincode}
                    onChange={e => handleChange('pincode', e.target.value)}
                    onBlur={() => handleBlur('pincode')}
                    className={touched.pincode && validationErrors.pincode ? 'error' : ''}
                    maxLength="6"
                />
                {touched.pincode && validationErrors.pincode && (
                    <span className="error-message">
                        <i className="error-icon">⚠</i> {validationErrors.pincode}
                    </span>
                )}
            </div>

            <div className="fire-form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                    id="email"
                    type="email"
                    placeholder="Enter your email address"
                    value={data.email}
                    onChange={e => handleChange('email', e.target.value)}
                    onBlur={() => handleBlur('email')}
                    className={touched.email && validationErrors.email ? 'error' : ''}
                />
                {touched.email && validationErrors.email && (
                    <span className="error-message">
                        <i className="error-icon">⚠</i> {validationErrors.email}
                    </span>
                )}
            </div>

            <button
                className="fire-btn-primary"
                onClick={handleProceed}
                disabled={!isFormValid()}
            >
                Proceed
            </button>

            <div className="fire-checkbox-group">
                <label className="fire-checkbox">
                    <input
                        type="checkbox"
                        checked={data.agreeTnc}
                        onChange={e => dispatch(updateLead({ field: 'agreeTnc', value: e.target.checked }))}
                    />
                    <span>I agree to terms & conditions</span>
                </label>

                <label className="fire-checkbox">
                    <input
                        type="checkbox"
                        checked={data.whatsappOptIn}
                        onChange={e => dispatch(updateLead({ field: 'whatsappOptIn', value: e.target.checked }))}
                    />
                    <span>Receive updates on WhatsApp</span>
                </label>
            </div>
        </div>
    );
};

export default Step1Lead;
