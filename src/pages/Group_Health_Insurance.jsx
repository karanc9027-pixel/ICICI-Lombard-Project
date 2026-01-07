import '../ui/pages css/Group_Health_Insurance.css'
import GHI from '../constants/Group_Health_Insurance.json'
import GroupHealthPage from '../components/GroupHealthQuotes/GroupHealthPage'
import marineData from '../constants/marineInsurance.json'
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import WhoShouldBuy from '../components/GroupHealthQuotes/WhoShouldBuy';
import PopularSerches from '../components/PopularSerches';
import Footer from '../components/Footer';
import GroupHealthFAQ from '../components/GroupHealthQuotes/GroupHealthFAQ ';
const Group_Health_Insurance = () => {
    const data = GHI.groupHealthBannerData;
    const { coverageSection, comparisonSection, buyPolicySection, claimProcessSection, documentsSection, articlesSection, faqSection } = GHI;

    const [ showMore, setShowMore ] = useState( false )
    const [ height, setHeight ] = useState( 0 );
    const { importanceSection } = GHI;
    const { heading, list } = GHI.features;
    const [ showMoreFeatures, setShowMoreFeatures ] = useState( false );
    const [ expandedIndex, setExpandedIndex ] = useState( null );

    const firstThree = list.slice( 0, 3 );
    const remaining = list.slice( 3 );
    const moreRef = useRef( null );
    const barRef = useRef( null );
    const tabsRef = useRef( [] );

    const [ activeTab, setActiveTab ] = useState(
        importanceSection.defaultActiveTab
    );

    const currentTab = importanceSection.tabs.find(
        ( tab ) => tab.id === activeTab
    );

    useLayoutEffect( () => {
        if ( moreRef.current ) {
            setHeight( showMore ? moreRef.current.scrollHeight : 0 );
        }
    }, [ showMore ] );

    useLayoutEffect( () => {
        const index = importanceSection.tabs.findIndex(
            ( tab ) => tab.id === activeTab
        );

        const activeEl = tabsRef.current[ index ];
        const barEl = barRef.current;

        if ( activeEl && barEl ) {
            const barWidth = barEl.offsetWidth;

            barEl.style.left =
                activeEl.offsetLeft +
                activeEl.offsetWidth / 2 -
                barWidth / 2 + "px";
        }
    }, [ activeTab, importanceSection.tabs ] );
    // useEffect( () => {
    //     const activeIndex = importanceSection.tabs.findIndex(
    //         ( tab ) => tab.id === activeTab
    //     );

    //     const activeTabEl = tabsRef.current[ activeIndex ];
    //     const bar = barRef.current;

    //     if ( activeTabEl && bar ) {
    //         bar.style.left = `${ activeTabEl.offsetLeft + 4 }px`;
    //         bar.style.width = `${ activeTabEl.offsetWidth - 8 }px`;
    //     }
    // }, [ activeTab, importanceSection.tabs ] );



    return (
        <div>
            <section className="health-banners">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <h1 className="heading1">{ data.title }</h1>
                        </div>
                    </div>

                    <div className="row group-healths">
                        {/* LEFT CONTENT */ }
                        <div className="col-lg-7 col-md-7 col-sm-12 lists-rules">
                            <div className="health-rules">
                                <ul>
                                    { data.highlights.map( ( item, index ) => (
                                        <li key={ index }>
                                            <img
                                                src={ item.icon }
                                                alt={ data.title }
                                                className="img-fluid"
                                            />
                                            <span>{ item.text }</span>
                                        </li>
                                    ) ) }
                                </ul>

                                <div className="policy-issue">
                                    <ul>
                                        { data.stats.map( ( stat, index ) => (
                                            <li key={ index }>
                                                <span>{ stat.value }</span>
                                                <p>{ stat.label }</p>
                                            </li>
                                        ) ) }
                                    </ul>

                                    <p className="dates pt-5">{ data.statsNote }</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-5 col-md-8 col-sm-12 right-form-col">
                            <GroupHealthPage />
                        </div>

                        {/* EXISTING CUSTOMER CTA */ }
                        <div className="existing-customer-image">
                            <img
                                src={ data.existingCustomer.image }
                                alt="Existing Customer"
                                className="img-fluid"
                            />
                        </div>
                    </div>
                </div>
            </section>
            {/* ======================================================== */ }
            <section className="section-content group-health">
                <div className="container">
                    <div className="row">

                        <div className="col-md-6">
                            <h2>{ GHI?.overview?.heading }</h2>

                            { Array.isArray( GHI?.overview?.description ) &&
                                GHI.overview.description.map( ( text, i ) => (
                                    <p key={ i }>{ text }</p>
                                ) ) }

                            <div
                                ref={ moreRef }
                                className={ `mores ${ showMore ? "show" : "" }` }
                                style={ { maxHeight: `${ height }px` } }
                            >
                                { Array.isArray( GHI?.overview?.readMore ) &&
                                    GHI.overview.readMore.map( ( text, i ) => (
                                        <p key={ i }>{ text }</p>
                                    ) ) }
                            </div>

                            <span
                                className="readMore"
                                onClick={ () => setShowMore( !showMore ) }
                            >
                                { showMore ? "Read less" : "Read more" }
                            </span>
                        </div>

                        <div className="col-md-6">
                            <img
                                src={ GHI?.overview?.image }
                                alt="Group health insurance"
                                className="img-fluid"
                            />
                        </div>

                    </div>
                </div>
            </section>
            {/* ========================================================= */ }
            <section className="section-content bg-lightgray for-employess">
                <div className="container">
                    <div className="containersection">

                        {/* Heading */ }
                        <div className="row justify-content-center">
                            <div className="col-md-12 text-center">
                                <h2>{ importanceSection.heading }</h2>
                                <p>{ importanceSection.subHeading }</p>
                            </div>
                        </div>

                        {/* Tabs */ }
                        <div className="tab-wrap pad-top2 pad-bottom2 inc-exc-tab">
                            <ul className="tab-head clearfix">
                                { importanceSection.tabs.map( ( tab, index ) => {
                                    const isActive = activeTab === tab.id;
                                    return (
                                        <li
                                            key={ tab.id }
                                            ref={ ( el ) => ( tabsRef.current[ index ] = el ) }
                                            className={ isActive ? "active" : "" }
                                            onClick={ () => setActiveTab( tab.id ) }
                                        >
                                            <img
                                                src={ isActive ? tab.icons.active : tab.icons.normal }
                                            />


                                            { tab.label }
                                        </li>
                                    );
                                } ) }
                                {/* Underline bar */ }
                                <li ref={ barRef } className="bar"></li>
                            </ul>

                            {/* Content with fade animation */ }
                            <div className="tab-content-body">
                                <div key={ activeTab } className="tab-content fadeActive">
                                    <div className="row pad-top2">
                                        { currentTab?.content?.columns?.map( ( col, colIndex ) => (
                                            <div
                                                key={ colIndex }
                                                className="col-xs-12 col-sm-12 col-md-6 col-lg-6"
                                            >
                                                <ul className="ui-check-list green_tick">
                                                    { col.items.map( ( item, itemIndex ) => (
                                                        <li key={ itemIndex } className="covered">
                                                            <p>{ item.title }</p>
                                                            <h5>{ item.description }</h5>
                                                        </li>
                                                    ) ) }
                                                </ul>
                                            </div>
                                        ) ) }
                                    </div>
                                </div>
                            </div>

                        </div>

                    </div>
                </div>
            </section>
            {/* =========================================================== */ }
            <WhoShouldBuy />
            {/* =================================== */ }
            <section className="section-content bg-lightgray features">
                <div className="container">

                    {/* Heading */ }
                    <div className="row justify-content-center">
                        <div className="col-12 text-center">
                            <h2>{ heading }</h2>
                            <p>
                                With our group medical insurance policy, you get the following benefits:
                            </p>
                        </div>
                    </div>

                    {/* ALL cards visible */ }
                    <div className="row mt-5">
                        { list.map( ( item, index ) => (
                            <div
                                key={ index }
                                className="col-xs-12 col-sm-6 col-md-4 col-lg-4 pb-5"
                            >
                                <div className="common-insurance-blocks pad-block1">

                                    <figure>
                                        <img
                                            src={ item.icons }
                                            alt={ item.title }
                                            className="img-fluid mr-3"
                                        />
                                    </figure>

                                    <h4 className="pt-5 pb-3">{ item.title }</h4>

                                    <p className="more">
                                        { expandedIndex === index
                                            ? item.description
                                            : item.description.slice( 0, 160 ) }

                                        { expandedIndex !== index && (
                                            <span className="moreellipses">...</span>
                                        ) }

                                        <button
                                            className="morelink"
                                            onClick={ () =>
                                                setExpandedIndex(
                                                    expandedIndex === index ? null : index
                                                )
                                            }
                                        >
                                            { expandedIndex === index ? " Read less" : " Read more" }
                                        </button>
                                    </p>

                                </div>
                            </div>
                        ) ) }
                    </div>

                </div>
            </section>

            {/* ============================================================ */ }
            <section className="section-content coverage-ui">
                <div className="container">

                    {/* Heading */ }
                    <div className="row justify-content-center">
                        <div className="col-12 text-center">
                            <h2>{ coverageSection.heading }</h2>
                            <p>{ coverageSection.description }</p>
                        </div>
                    </div>

                    {/* Coverage cards */ }
                    <div className="row coverage-grid">
                        { coverageSection.coverages.map( item => (
                            <div
                                key={ item.id }
                                className="col-xs-12 col-sm-6 col-md-4 col-lg-4"
                            >
                                <div className="coverage-card">
                                    <span className="coverage-count">{ item.id }</span>

                                    <div className="coverage-content">
                                        <h3>{ item.title }</h3>
                                        <p>{ item.description }</p>
                                    </div>
                                </div>
                            </div>
                        ) ) }
                    </div>

                </div>
            </section>

            {/* =============================================================== */ }
            <section className="section-content comparison-section">
                <div className="container">

                    {/* Heading */ }
                    <div className="row justify-content-center">
                        <div className="col-12 text-center">
                            <h2>{ comparisonSection.heading }</h2>
                            <p>{ comparisonSection.description }</p>
                        </div>
                    </div>

                    {/* Table */ }
                    <div className="row justify-content-center mt-5">
                        <div className="col-12 table-center">
                            <div className="comparison-table-wrapper">
                                <table className="comparison-table">
                                    <thead>
                                        <tr>
                                            <th>Aspect</th>
                                            <th>Group health insurance</th>
                                            <th>Individual health plan</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        { comparisonSection.comparisonTable.map( ( row, index ) => (
                                            <tr key={ index }>
                                                <td>{ row.aspect }</td>
                                                <td>{ row.groupHealthInsurance }</td>
                                                <td>{ row.individualHealthPlan }</td>
                                            </tr>
                                        ) ) }
                                    </tbody>

                                </table>
                            </div>
                        </div>
                    </div>

                </div>
            </section>
            {/* ========================================================= */ }
            <section className="section-content buy-policy-section">
                <div className="container">
                    <div className="row align-items-center">

                        {/* Left Image */ }
                        <div className="col-xs-12 col-sm-12 col-md-5 col-lg-5 text-center">
                            <figure className="buy-policy-image">
                                <img
                                    src={ buyPolicySection.bannerImage.src }
                                    alt={ buyPolicySection.bannerImage.alt }
                                    className="img-fluid"
                                />
                            </figure>
                        </div>

                        {/* Right Content */ }
                        <div className="col-xs-12 col-sm-12 col-md-6 col-lg-6 buy-policy-content">
                            <h2>{ buyPolicySection.heading }</h2>
                            <p>{ buyPolicySection.description }</p>

                            <ul className="arrow-tab-list">
                                { buyPolicySection.steps.map( ( step, index ) => (
                                    <li key={ index }>
                                        { step.step === 1 ? (
                                            <>
                                                { step.title }{ " " }
                                                <a href="#" className="quote-link">here</a>
                                            </>
                                        ) : (
                                            step.description
                                        ) }
                                    </li>
                                ) ) }
                            </ul>
                        </div>

                    </div>
                </div>
            </section>
            {/* ============================================================================== */ }
            <section className="section-content claim-process-section">
                <div className="container">
                    <div className="row align-items-center">

                        {/* LEFT CONTENT */ }
                        <div className="col-xs-12 col-sm-12 col-md-7 col-lg-6">
                            <h2 className="pd-mob-40">{ claimProcessSection.heading }</h2>

                            <p>{ claimProcessSection.description }</p>
                            <p>All you need to do is:</p>

                            <div className="number-tab-list pt-4">
                                { claimProcessSection.steps.map( ( item, index ) => (
                                    <div
                                        className="number-list-container d-flex pb-3"
                                        key={ index }
                                    >
                                        <div className="num_holder">{ item.step }</div>
                                        <p>
                                            <strong>{ item.title }:</strong> { item.description }
                                        </p>
                                    </div>
                                ) ) }

                                <p className="pt-4 claim-note">
                                    { claimProcessSection.note }
                                </p>
                            </div>
                        </div>

                        {/* RIGHT IMAGE */ }
                        <div className="col-xs-12 col-sm-12 col-md-5 col-lg-4 text-center img-center">
                            <figure>
                                <img
                                    src={ claimProcessSection.image.src }
                                    alt={ claimProcessSection.image.alt }
                                    className="img-fluid"
                                />
                            </figure>
                        </div>

                    </div>
                </div>
            </section>
            {/* ==================================================================================== */ }
            <section className="section-content rules-document">
                <div className="container">
                    <div className="row align-items-center">

                        {/* LEFT IMAGE */ }
                        <div className="col-xs-12 col-sm-12 col-md-5 col-lg-5 text-center">
                            <figure>
                                <img
                                    src={ documentsSection.image }
                                    alt="Group health insurance documents"
                                    className="img-fluid"
                                />
                            </figure>
                        </div>

                        {/* RIGHT CONTENT */ }
                        <div className="col-xs-12 col-sm-12 col-md-6 col-lg-6 ui-onlinetext-dth">

                            <h2>{ documentsSection.ctaTitle }</h2>

                            <h5 className="pt-3">
                                { documentsSection.heading }
                            </h5>

                            <p className="pt-4 pb-5">
                                { documentsSection.description }
                            </p>

                            <ul className="arrow-tab-list">
                                { documentsSection.documents.map( ( doc ) => (
                                    <li key={ doc.id }>
                                        <strong>{ doc.title }:</strong> { doc.description }
                                    </li>
                                ) ) }
                            </ul>

                            <p className="pt-4 document-note">
                                { documentsSection.note }
                            </p>

                        </div>
                    </div>
                </div>
            </section>
            {/* ============================================================================ */ }
            <section className="articles-section section-content bg-white">
                <div className="container">

                    {/* Heading */ }
                    <div className="row">
                        <div className="col-12 text-center">
                            <h2>ICICI Lombard Group Health Insurance Articles</h2>
                        </div>
                    </div>

                    {/* Cards */ }
                    <div className="row articles-row">

                        { articlesSection.articles.map( ( item, index ) => (
                            <div
                                key={ index }
                                className="col-xs-12 col-sm-6 col-md-4 col-lg-4"
                            >
                                <div className="article-card">
                                    <a href={ `/articles/${ item.slug }` }>

                                        <div className="article-image">
                                            <img src={ item.image } alt={ item.title } />
                                        </div>

                                        <div className="article-content">
                                            <h6>{ item.title }</h6>
                                            <p>{ item.excerpt }</p>
                                            <span className="article-date">{ item.publishDate }</span>
                                        </div>

                                    </a>
                                </div>
                            </div>
                        ) ) }

                    </div>

                    {/* CTA */ }
                    <div className="row">
                        <div className="col-12 text-center">
                            <a
                                href={ articlesSection.cta.url }
                                className="articles-cta-btn"
                            >
                                { articlesSection.cta.label }
                            </a>
                        </div>
                    </div>

                </div>
            </section>
            {/* ================================================================== */ }
            <GroupHealthFAQ />
            {/* =================Footer================ */ }
            <PopularSerches />
            <Footer footer={ marineData.footer } />
        </div>
    )
}

export default Group_Health_Insurance