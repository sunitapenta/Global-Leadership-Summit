'use client';

import useEmblaCarousel from 'embla-carousel-react';
import { useCallback, useEffect, useState } from 'react';

const slides = [1, 2, 3, 4, 5];

export default function Gallery() {
    const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'center', loop: true });
    const [selectedIndex, setSelectedIndex] = useState(0);

    const onSelect = useCallback(() => {
        if (emblaApi) setSelectedIndex(emblaApi.selectedScrollSnap());
    }, [emblaApi]);

    useEffect(() => {
        if (!emblaApi) return;
        onSelect();
        emblaApi.on('select', onSelect);
        emblaApi.on('reInit', onSelect);
        return () => {
            emblaApi.off('select', onSelect);
            emblaApi.off('reInit', onSelect);
        };
    }, [emblaApi, onSelect]);

    return (
        <section className="ingrlsect" role="region" aria-roledescription="carousel" aria-label="Latest videos">
            <div className="mxwdth">
                <div className="sectllwrp">
                    <img src="/ttlimg.png" width="200" title="" alt="" />
                    <h2 className="secttl">Gallery</h2>
                    <div className="secsub">[Latest Videos]</div>
                </div>

                <div className="container">
                    <div className="gallery-carousel">
                        <div className="rev_slider" ref={emblaRef}>
                            <div className="embla__container">
                                {slides.map((slide, index) => (
                                    <div
                                        className={`rev_slide${selectedIndex === index ? ' is-selected' : ''}`}
                                        key={slide}
                                        role="group"
                                        aria-roledescription="slide"
                                        aria-label={`${index + 1} of ${slides.length}`}
                                    >
                                        <div className="test">
                                            <img src="/3dsldr.png" alt={`Gallery video ${index + 1}`} />
                                            <div className="plyicn" aria-hidden="true">
                                                <img src="/playicon.png" width="72" height="72" alt="" />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="gallery-controls">
                            <button type="button" className="gallery-arrow" onClick={() => emblaApi?.scrollPrev()} aria-label="Previous slide">
                                <span aria-hidden="true">‹</span>
                            </button>
                            <div className="gallery-dots" role="group" aria-label="Choose a slide">
                                {slides.map((slide, index) => (
                                    <button
                                        type="button"
                                        key={slide}
                                        className={`gallery-dot${selectedIndex === index ? ' is-selected' : ''}`}
                                        aria-label={`Go to slide ${index + 1}`}
                                        aria-current={selectedIndex === index ? 'true' : undefined}
                                        onClick={() => emblaApi?.scrollTo(index)}
                                    />
                                ))}
                            </div>
                            <button type="button" className="gallery-arrow" onClick={() => emblaApi?.scrollNext()} aria-label="Next slide">
                                <span aria-hidden="true">›</span>
                            </button>
                        </div>
                        <p className="sr-only" aria-live="polite" aria-atomic="true">Slide {selectedIndex + 1} of {slides.length}</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
