import { useState } from "react";
import datas from "../../constants/Group_Health_Insurance.json";
import "../../ui/pages css/Group_Health_Insurance.css";

const WhoShouldBuy = () => {
    const { whoShouldBuy } = datas;

    return (
        <section className="section-content bg-lightgray whyHealthPolicy">
            <div className="container">
                {/* Heading */ }
                <div className="row justify-content-center">
                    <div className="col-12 text-center">
                        <h2>{ whoShouldBuy.heading }</h2>
                        <p>{ whoShouldBuy.description }</p>
                    </div>
                </div>

                {/* Cards */ }
                <div className="row mt-5">
                    { whoShouldBuy.businessTypes.map( ( item, index ) => (
                        <BusinessCard key={ index } item={ item } />
                    ) ) }
                </div>
            </div>
        </section>
    );
};

const BusinessCard = ( { item } ) => {
    const [ showMore, setShowMore ] = useState( false );

    return (
        <div className="col-xs-12 col-sm-6 col-md-4 col-lg-4">
            <div className="common-insurance-blocks pad-block1 media">
                <figure>
                    <img src={ item.icon } alt={ item.type } className="img-fluid mr-4" />
                </figure>

                <div className="media-body">
                    <h4>{ item.type }</h4>

                    <p>
                        { item.shortText }
                        { !showMore && <span className="moreellipses">...</span> }

                        { showMore && (
                            <span className="morecontent">
                                { " " }
                                { item.fullText }
                            </span>
                        ) }
                    </p>

                    <button
                        className="morelink"
                        onClick={ () => setShowMore( !showMore ) }
                    >
                        { showMore ? "Read less" : "Read more" }
                    </button>
                </div>
            </div>
        </div>
    );
};

export default WhoShouldBuy;
