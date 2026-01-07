import { useState } from "react";
import data from "../../constants/Group_Health_Insurance.json";
import '../../ui/pages css/Group_Health_Insurance.css'
const GroupHealthFAQ = () => {
    const { faqSection } = data;

    const [ activeTab, setActiveTab ] = useState( 0 );
    const [ openIndex, setOpenIndex ] = useState( null );

    if ( !faqSection?.categories?.length ) return null;

    return (
        <section className="ghi-faq">
            <div className="container">
                <h2 className="faq-heading">{ faqSection.heading }</h2>

                {/* Tabs */ }
                <div className="faq-tabs">
                    { faqSection.categories.map( ( item, index ) => (
                        <button
                            key={ item.category }
                            className={ `faq-tab ${ activeTab === index ? "active" : "" }` }
                            onClick={ () => {
                                setActiveTab( index );
                                setOpenIndex( null );
                            } }
                        >
                            { item.category }
                        </button>
                    ) ) }
                </div>

                {/* FAQ Content */ }
                <div className="faq-content">
                    { faqSection.categories[ activeTab ].faqs.map( ( faq ) => (
                        <div key={ faq.question } className="faq-item">
                            <h4 className="faq-question">{ faq.question }</h4>
                            <p className="faq-answer">{ faq.answer }</p>
                        </div>
                    ) ) }


                </div>
            </div>
        </section>
    );
};

export default GroupHealthFAQ;
