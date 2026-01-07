import { useSelector } from "react-redux";
import StepOneForm from "./StepOneForm";
import StepTwoForm from "./StepTwoForm";
// import PlanSelection from "./PlanSelection";

const GroupHealthPage = () => {
    const step = useSelector( state => state.groupHealth.step );

    return (
        <>
            { step === 1 && <StepOneForm /> }
            { step === 2 && <StepTwoForm /> }
            {/* { step === 3 && <PlanSelection /> } */ }
        </>
    );
};

export default GroupHealthPage;
