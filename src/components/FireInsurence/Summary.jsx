import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { selectPremiumBreakup } from "./fireSelectors";
import { submitApplication } from "../../services/fireInsuranceApi";
import { setSubmitting, setSubmissionError, setApplicationId, resetForm } from "../../redux/slices/fireInsuranceSlice";
import { toast } from "react-toastify";
import "../../ui/form css/Summary.css";

const Summary = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const fireInsuranceData = useSelector(state => state.fireInsurance);
    const premium = useSelector(selectPremiumBreakup);
    const isSubmitting = useSelector(state => state.fireInsurance.isSubmitting);

    const [isSuccess, setIsSuccess] = useState(false);

    const handleProceed = async () => {
        // Set submitting state
        dispatch(setSubmitting(true));
        dispatch(setSubmissionError(null));

        // Prepare application data
        const applicationData = {
            leadDetails: fireInsuranceData.leadDetails,
            occupancyDetails: fireInsuranceData.occupancyDetails,
            selectedPlan: fireInsuranceData.selectedPlan,
            premium: premium,
            submittedAt: new Date().toISOString()
        };

        try {
            // Submit to JSON server
            const response = await submitApplication(applicationData);

            if (response.success) {
                // Success
                dispatch(setApplicationId(response.data.id));
                setIsSuccess(true);

                // Show success toast
                toast.success(" Application submitted successfully!", {
                    position: "top-center",
                    autoClose: 3000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                });

                // Wait for animation then reset and redirect
                setTimeout(() => {
                    dispatch(resetForm());
                    navigate("/fire-insurance");
                }, 500);
            } else {
                // Error
                dispatch(setSubmissionError(response.error));
                toast.error(`❌ ${response.error}`, {
                    position: "top-center",
                    autoClose: 5000,
                });
            }
        } catch (error) {
            dispatch(setSubmissionError(error.message));
            toast.error("❌ Failed to submit application. Please try again.", {
                position: "top-center",
                autoClose: 5000,
            });
        } finally {
            dispatch(setSubmitting(false));
        }
    };

    return (
        <div className="fire-summary">
            <div className="fire-summary-header">
                <h4>Merchants Cover III Policy</h4>
                {isSuccess && (
                    <span className="success-badge">
                        ✓ Submitted
                    </span>
                )}
            </div>

            <div className="fire-summary-details">
                <div className="fire-summary-row">
                    <span className="label">Plan:</span>
                    <span className="value">{fireInsuranceData.selectedPlan}</span>
                </div>
                <div className="fire-summary-row">
                    <span className="label">Company:</span>
                    <span className="value">{fireInsuranceData.leadDetails.companyName}</span>
                </div>
                <div className="fire-summary-row">
                    <span className="label">Occupation:</span>
                    <span className="value">{fireInsuranceData.occupancyDetails.occupation}</span>
                </div>
            </div>

            <hr className="fire-divider" />

            <div className="fire-premium-breakdown">
                <div className="fire-premium-row">
                    <span>Base premium</span>
                    <span>₹{premium.base}</span>
                </div>
                <div className="fire-premium-row">
                    <span>Additional covers</span>
                    <span>₹{premium.additional}</span>
                </div>
                <div className="fire-premium-row">
                    <span>GST (18%)</span>
                    <span>₹{premium.gst}</span>
                </div>
            </div>

            <div className="fire-total">
                <h3>Total payable</h3>
                <h2>₹{premium.total}</h2>
            </div>

            <button
                className="fire-btn-primary"
                onClick={handleProceed}
                disabled={isSubmitting || isSuccess}
            >
                {isSubmitting ? (
                    <>
                        <span className="spinner"></span>
                        Submitting...
                    </>
                ) : isSuccess ? (
                    <>
                        ✓ Submitted Successfully
                    </>
                ) : (
                    "Proceed to Payment"
                )}
            </button>

            {isSuccess && (
                <p className="success-message">
                    Redirecting to home page...
                </p>
            )}
        </div>
    );
};

export default Summary;
