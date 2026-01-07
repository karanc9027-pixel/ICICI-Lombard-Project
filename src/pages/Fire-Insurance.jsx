import FireInsuranceFlow from '../components/FireInsurence/FireInsuranceForm';
import fireInsuranceData from '../constants/fireInsuranceData.json'
import '../ui/pages css/FireInsurance.css'
const FireInsurance = () => {
    const { fireInsurance } = fireInsuranceData;

    return (
        <>
            <section className="msme-banner-img">
                <div className="container">
                    <div className="msme-wrapper1">

                        {/* LEFT CONTENT */ }
                        <div className="msme-bx-left">
                            <div className="msme-content">
                                <h1>
                                    <span className="msme-sep">Fire</span> Insurance
                                </h1>

                                <p className="secure">{ fireInsurance.subtitle }</p>

                                {/* STATS */ }
                                <div className="msme-marketleader-wrapper">
                                    <div className="msme-lakhs-s">
                                        <h3>42 lakh+</h3>
                                        <p>Policies issued<sup>*</sup></p>
                                    </div>

                                    <div className="market-lead-wrapper">
                                        <img
                                            src={ fireInsurance.stats.marketLeader.icon }
                                            alt="Market Leader"
                                            className="market-lead-icon"
                                        />
                                        <p className="market-lead-text">
                                            One of the Market leaders in <br />
                                            the private sector<sup>#</sup>
                                        </p>
                                    </div>

                                </div>

                                {/* HIGHLIGHTS */ }
                                <div className="msme-benifits">
                                    { fireInsurance.highlights.map( ( item, index ) => (
                                        <div className="msme-ben-bx" key={ index }>
                                            <img src={ item.icon } alt={ item.text } />
                                            <p>{ item.text }</p>
                                        </div>
                                    ) ) }
                                </div>
                            </div>
                        </div>

                        {/* RIGHT FORM (PLACEHOLDER) */ }
                        <div className="msme-bx-right">
                            <div className="shop-form">
                                {/* <h2>Form section</h2> */ }
                                <FireInsuranceFlow />
                                {/* You can plug your Formik / Redux form here */ }
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </>
    )
}

export default FireInsurance