import { useDispatch, useSelector } from "react-redux";
import { prevStep, selectPlan } from "../../redux/slices/fireInsuranceSlice";
import { PLANS } from "./plansConfig";
import "../../ui/form css/PlanSelection.css";

const PlanSelection = () => {
    const dispatch = useDispatch();
    const selected = useSelector(state => state.fireInsurance.selectedPlan);

    return (
        <div className="fire-plan-container">
            <div className="fire-plan-header">
                <button className="fire-back-btn" onClick={() => dispatch(prevStep())}>
                    ← Back
                </button>
                <h3>Choose Your Protection Plan</h3>
            </div>

            <div className="fire-plans">
                {Object.entries(PLANS).map(([key, plan]) => (
                    <div
                        key={key}
                        className={`fire-plan-card ${selected === key ? "active" : ""} ${plan.recommended ? "recommended" : ""}`}
                        onClick={() => dispatch(selectPlan(key))}
                    >
                        {plan.recommended && (
                            <span className="fire-recommended-badge">
                                ⭐ Recommended
                            </span>
                        )}

                        <div className="fire-plan-header-content">
                            <h3>{plan.label}</h3>
                            <div className="fire-plan-price">
                                <span className="currency">₹</span>
                                <span className="amount">{plan.base + plan.additional}</span>
                                <span className="period">/year</span>
                            </div>
                        </div>

                        <p className="fire-plan-benefits-count">
                            {plan.benefits.length} Benefits covered
                        </p>

                        <ul className="fire-plan-benefits">
                            {plan.benefits.map((b, index) => (
                                <li key={index}>
                                    <span className="check-icon">✓</span>
                                    {b}
                                </li>
                            ))}
                        </ul>

                        <button className={`fire-plan-btn ${selected === key ? "selected" : ""}`}>
                            {selected === key ? "✓ Selected" : "Select Plan"}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PlanSelection;
