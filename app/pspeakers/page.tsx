'use client';

import { useState } from 'react';
import type { CSSProperties } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';

const speakers = [
    { name: 'Pieter Elbers', designation: 'Chief Executive Officer, IndiGo', image: '/pstspk.png' },
    { name: 'N R Narayana Murthy', designation: 'Co-Founder and Former Chairman, Infosys', image: '/nm.png' },
    { name: 'Uday Kotak', designation: 'Founder and Director, Kotak Bank', image: '/uk.png' },
    { name: 'Esi Eggleston Bracey', designation: 'Global Chief Growth Officer, Unilever', image: '/esi.png' },
    { name: 'Mousami Nagarsenkar', designation: 'Partner, Deloitte India', image: '/pstspk.png' },
    { name: 'Gaurav Mathur', designation: 'Founder, SafeGold', image: '/pstspk.png' },
    { name: 'Vikram Dhawan', designation: 'Fund Manager, Commodities, Nippon India', image: '/pstspk.png' },
    { name: 'Mousami Nagarsenkar', designation: 'Partner, Deloitte India', image: '/pstspk.png' },
    { name: 'Gaurav Mathur', designation: 'Founder, SafeGold', image: '/pstspk.png' },
];

type ArrowProps = {
    className?: string;
    style?: CSSProperties;
    onClick?: () => void;
};

function PreviousArrow({ className, style, onClick }: ArrowProps) {
    return (
        <button type="button" className={className} style={style} onClick={onClick} aria-label="Previous speakers">
            <span aria-hidden="true">‹</span>
        </button>
    );
}

function NextArrow({ className, style, onClick }: ArrowProps) {
    return (
        <button type="button" className={className} style={style} onClick={onClick} aria-label="Next speakers">
            <span aria-hidden="true">›</span>
        </button>
    );
}

export default function Pspeakers() {
    const [currentSlide, setCurrentSlide] = useState(0);

    const settings = {
        accessibility: true,
        arrows: true,
        dots: true,
        infinite: true,
        slidesToShow: 4,
        slidesToScroll: 1,
        speed: 450,
        swipeToSlide: true,
        prevArrow: <PreviousArrow />,
        nextArrow: <NextArrow />,
        afterChange: (index: number) => setCurrentSlide(index),
        customPaging: (index: number) => <button type="button" aria-label={`Go to speaker slide ${index + 1}`}>{index + 1}</button>,
        responsive: [
            { breakpoint: 1024, settings: { slidesToShow: 3 } },
            { breakpoint: 769, settings: { slidesToShow: 2 } },
            { breakpoint: 520, settings: { slidesToShow: 1 } },
        ],
    };

    return (
        <section id="speakers" className="bg-gray" role="region" aria-roledescription="carousel" aria-label="Past speakers">
            <div className="mxwdth">
                <div className="sectllwrp">
                    <img src="/ttlimg.png" width="200" title="" alt="" />
                    <h2 className="secttl">Past speakers</h2>
                    <div className="secsub">[Top world Wide leaders]</div>
                </div>
                <div className="speakers-carousel">
                    <Slider className="emtspkslider spkwrap" {...settings}>
                        {speakers.map((speaker, index) => (
                            <div key={`${speaker.name}-${index}`} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${speakers.length}`}>
                                <article className="spkbox">
                                    <img src={speaker.image} alt={speaker.name} />
                                    <h3 className="spkname">{speaker.name}</h3>
                                    <p className="desg">{speaker.designation}</p>
                                </article>
                            </div>
                        ))}
                    </Slider>
                    <p className="sr-only" aria-live="polite" aria-atomic="true">
                        Past speakers, slide {currentSlide + 1} of {speakers.length}
                    </p>
                </div>
            </div>

        </section>
    );
}
