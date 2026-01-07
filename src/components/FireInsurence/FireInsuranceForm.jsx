import { useSelector } from "react-redux";
import Step1Lead from "./Step1Lead";
import Step2Occupancy from "./Step2Occupancy";
import PlanSelection from "./PlanSelection";
import Summary from "./Summary";
import FormDetailsSummary from "./FormDetailsSummary";

const FireInsuranceFlow = () => {
    const step = useSelector( state => state.fireInsurance.step );

    return (
        <>
            { step === 1 && <Step1Lead /> }
            { step === 2 && <Step2Occupancy /> }

            { step >= 3 && (
                <div className="layout">
                    <PlanSelection />
                    <FormDetailsSummary />
                    <Summary />
                </div>
            ) }
        </>
    );
};

export default FireInsuranceFlow;
