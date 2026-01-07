import { useSelector, useDispatch } from "react-redux";
import { prevStep } from "../../redux/slices/fireInsuranceSlice";
import "../../ui/form css/FormDetailsSummary.css";

const FormDetailsSummary = () => {
    const dispatch = useDispatch();
    const { leadDetails, occupancyDetails } = useSelector(
        state => state.fireInsurance
    );

    const handleEdit = () => {
        // Go back to step 1
        dispatch(prevStep());
        dispatch(prevStep());
    };

    return (
        <div className="fire-form-summary">
            <div className="fire-form-summary-header">
                <h4>Merchants Cover III Policy</h4>
                <button className="fire-edit-btn" onClick={handleEdit}>
                    ✎ Edit
                </button>
            </div>

            <div className="fire-form-summary-grid">
                <div className="fire-form-summary-item">
                    <label>📱 Mobile number</label>
                    <p>{leadDetails.mobile || "-"}</p>
                </div>

                <div className="fire-form-summary-item">
                    <label>🏢 Company name</label>
                    <p>{leadDetails.companyName || "-"}</p>
                </div>

                <div className="fire-form-summary-item">
                    <label>📍 Pincode</label>
                    <p>{leadDetails.pincode || "-"}</p>
                </div>

                <div className="fire-form-summary-item">
                    <label>✉️ Email</label>
                    <p>{leadDetails.email || "-"}</p>
                </div>

                <div className="fire-form-summary-item">
                    <label>🏪 Property use</label>
                    <p>{occupancyDetails.propertyUse || "-"}</p>
                </div>

                <div className="fire-form-summary-item">
                    <label>💼 Occupation</label>
                    <p>{occupancyDetails.occupation || "-"}</p>
                </div>

                <div className="fire-form-summary-item">
                    <label>🔑 Ownership</label>
                    <p>{occupancyDetails.ownership || "-"}</p>
                </div>
            </div>
        </div>
    );
};

export default FormDetailsSummary;
