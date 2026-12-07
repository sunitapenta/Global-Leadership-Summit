'use client';

import { useRef, useState } from 'react';
import type { MouseEvent } from 'react';

const featuredSpeakers = [
    { name: 'Nirmala Sitharaman', designation: 'Finance Minister, India', description: 'Sitharaman previously served as the 28th Defence Minister from 2017 to 2019, thereby becoming Indias second female defence minister and the second female finance minister after Indira Gandhi, and the first full-time female minister to hold each of those portfolios.', image: '/nirmalas.jpg' },
    { name: 'Nita Ambani', designation: 'Chairperson, Reliance Foundation', description: 'Sitharaman previously served as the 28th Defence Minister from 2017 to 2019, thereby becoming Indias second female defence minister and the second female finance minister after Indira Gandhi, and the first full-time female minister to hold each of those portfolios.', image: '/nita-ambani.jpg' },
    { name: 'Sanjay Malhotra', designation: 'Governor, RBI', description: 'Sitharaman previously served as the 28th Defence Minister from 2017 to 2019, thereby becoming Indias second female defence minister and the second female finance minister after Indira Gandhi, and the first full-time female minister to hold each of those portfolios.', image: '/sanjay-malhotra.jpg' },
    { name: 'Piyush Goel', designation: 'Minister of Commerce and Industry', description: 'Sitharaman previously served as the 28th Defence Minister from 2017 to 2019, thereby becoming Indias second female defence minister and the second female finance minister after Indira Gandhi, and the first full-time female minister to hold each of those portfolios.', image: '/piyush-goel.jpg' },
];

export default function Speakers () {
    const [activeSpeaker, setActiveSpeaker] = useState<number | null>(null);
    const [transitionDirection, setTransitionDirection] = useState<'next' | 'previous'>('next');
    const speakerDialogRef = useRef<HTMLDialogElement>(null);

    const openSpeaker = (index: number) => {
        setTransitionDirection('next');
        setActiveSpeaker(index);
        speakerDialogRef.current?.showModal();
    };

    const showNextSpeaker = () => {
        setTransitionDirection('next');
        setActiveSpeaker((index) => index === null ? 0 : (index + 1) % featuredSpeakers.length);
    };

    const showPreviousSpeaker = () => {
        setTransitionDirection('previous');
        setActiveSpeaker((index) => index === null ? featuredSpeakers.length - 1 : (index - 1 + featuredSpeakers.length) % featuredSpeakers.length);
    };

    const dismissOnBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
        const dialog = speakerDialogRef.current;
        const bounds = dialog?.getBoundingClientRect();
        const clickedOutside = bounds && (
            event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom
        );

        if (event.target === dialog && clickedOutside) {
            dialog?.close();
        }
    };

    return (
        <>
        <section className="spclsect">
            <div className="mxwdth">
                <div className="sectllwrp">
                    <img src="/ttlimg.png" width="200" title="" alt="" />
                    <h2 className="secttl">
                        Speakers
                    </h2>

                    <div className="secsub">
                        [Our Rockstars]
                    </div>
                </div>



                <div className="guestwrap">
                    <div className="mnguestwrap">
                        {featuredSpeakers.map((speaker, index) => (
                            <article className="gstbox" key={speaker.name}>
                                <button
                                    type="button"
                                    className="imgbox speaker-img-trigger"
                                    onClick={() => openSpeaker(index)}
                                    aria-label={`View ${speaker.name} details`}
                                >
                                    <img src={speaker.image} alt="" />
                                    <span className="plusbox" aria-hidden="true" />
                                </button>
                                <div className="splgstname">{speaker.name}</div>
                                <div className="splgstdesg">{speaker.designation}</div>
                            </article>
                        ))}
                    </div>

                    <div className="othguestwrap gradborder">
                        <div className="othgstbox">
                            <div className="othimgbox"><img src="/smriti-irani.jpg" alt="" /></div>
                            <div className="othgstname">Smriti Irani</div>
                            <div className="othgstdesg">former Union minister</div>
                        </div>
                        <div className="othgstbox">
                            <div className="othimgbox"><img src="/smriti-irani.jpg" alt="" /></div>
                            <div className="othgstname">Smriti Irani</div>
                            <div className="othgstdesg">former Union minister</div>
                        </div>
                        <div className="othgstbox">
                            <div className="othimgbox"><img src="/smriti-irani.jpg" alt="" /></div>
                            <div className="othgstname">Smriti Irani</div>
                            <div className="othgstdesg">former Union minister</div>
                        </div>
                        <div className="othgstbox">
                            <div className="othimgbox"><img src="/smriti-irani.jpg" alt="" /></div>
                            <div className="othgstname">Smriti Irani</div>
                            <div className="othgstdesg">former Union minister</div>
                        </div>
                        <div className="othgstbox">
                            <div className="othimgbox"><img src="/smriti-irani.jpg" alt="" /></div>
                            <div className="othgstname">Smriti Irani</div>
                            <div className="othgstdesg">former Union minister</div>
                        </div>
                        <div className="othgstbox">
                            <div className="othimgbox"><img src="/smriti-irani.jpg" alt="" /></div>
                            <div className="othgstname">Smriti Irani</div>
                            <div className="othgstdesg">former Union minister</div>
                        </div>
                        <div className="othgstbox">
                            <div className="othimgbox"><img src="/smriti-irani.jpg" alt="" /></div>
                            <div className="othgstname">Smriti Irani</div>
                            <div className="othgstdesg">former Union minister</div>
                        </div>
                    </div>


                    <div className="othguestwrap gradborder">
                        <div className="othgstbox">
                            <div className="othimgbox"><img src="/smriti-irani.jpg" alt="" /></div>
                            <div className="othgstname">Smriti Irani</div>
                            <div className="othgstdesg">former Union minister</div>
                        </div>
                        <div className="othgstbox">
                            <div className="othimgbox"><img src="/smriti-irani.jpg" alt="" /></div>
                            <div className="othgstname">Smriti Irani</div>
                            <div className="othgstdesg">former Union minister</div>
                        </div>
                        <div className="othgstbox">
                            <div className="othimgbox"><img src="/smriti-irani.jpg" alt="" /></div>
                            <div className="othgstname">Smriti Irani</div>
                            <div className="othgstdesg">former Union minister</div>
                        </div>
                        <div className="othgstbox">
                            <div className="othimgbox"><img src="/smriti-irani.jpg" alt="" /></div>
                            <div className="othgstname">Smriti Irani</div>
                            <div className="othgstdesg">former Union minister</div>
                        </div>
                        <div className="othgstbox">
                            <div className="othimgbox"><img src="/smriti-irani.jpg" alt="" /></div>
                            <div className="othgstname">Smriti Irani</div>
                            <div className="othgstdesg">former Union minister</div>
                        </div>
                        <div className="othgstbox">
                            <div className="othimgbox"><img src="/smriti-irani.jpg" alt="" /></div>
                            <div className="othgstname">Smriti Irani</div>
                            <div className="othgstdesg">former Union minister</div>
                        </div>
                        <div className="othgstbox">
                            <div className="othimgbox"><img src="/smriti-irani.jpg" alt="" /></div>
                            <div className="othgstname">Smriti Irani</div>
                            <div className="othgstdesg">former Union minister</div>
                        </div>
                    </div>


                    <div className="othguestwrap ">
                        <div className="othgstbox">
                            <div className="othimgbox"><img src="/smriti-irani.jpg" alt="" /></div>
                            <div className="othgstname">Smriti Irani</div>
                            <div className="othgstdesg">former Union minister</div>
                        </div>
                        <div className="othgstbox">
                            <div className="othimgbox"><img src="/smriti-irani.jpg" alt="" /></div>
                            <div className="othgstname">Smriti Irani</div>
                            <div className="othgstdesg">former Union minister</div>
                        </div>
                        <div className="othgstbox">
                            <div className="othimgbox"><img src="/smriti-irani.jpg" alt="" /></div>
                            <div className="othgstname">Smriti Irani</div>
                            <div className="othgstdesg">former Union minister</div>
                        </div>
                        <div className="othgstbox">
                            <div className="othimgbox"><img src="/smriti-irani.jpg" alt="" /></div>
                            <div className="othgstname">Smriti Irani</div>
                            <div className="othgstdesg">former Union minister</div>
                        </div>
                        <div className="othgstbox">
                            <div className="othimgbox"><img src="/smriti-irani.jpg" alt="" /></div>
                            <div className="othgstname">Smriti Irani</div>
                            <div className="othgstdesg">former Union minister</div>
                        </div>
                        <div className="othgstbox">
                            <div className="othimgbox"><img src="/smriti-irani.jpg" alt="" /></div>
                            <div className="othgstname">Smriti Irani</div>
                            <div className="othgstdesg">former Union minister</div>
                        </div>
                        <div className="othgstbox">
                            <div className="othimgbox"><img src="/smriti-irani.jpg" alt="" /></div>
                            <div className="othgstname">Smriti Irani</div>
                            <div className="othgstdesg">former Union minister</div>
                        </div>
                    </div>
                    <a href="" className="btn-load">Load More</a>

                </div>
                </div>
        </section>


        <dialog
            ref={speakerDialogRef}
            className="speaker-dialog"
            aria-labelledby="speaker-dialog-name"
            closedby="any"
            onClick={dismissOnBackdrop}
            onClose={() => setActiveSpeaker(null)}
        >
            {activeSpeaker !== null && (
                <>
                    <form method="dialog" className="speaker-dialog-close-form">
                        <button type="submit" className="speaker-dialog-close" aria-label="Close speaker details" autoFocus>
                            <span aria-hidden="true">×</span>
                        </button>
                    </form>
                    <div className="speaker-dialog-content">
                        <div
                            key={activeSpeaker}
                            className={`speaker-dialog-speaker speaker-dialog-speaker--${transitionDirection}`}
                        >
                            <img src={featuredSpeakers[activeSpeaker].image} alt={featuredSpeakers[activeSpeaker].name} />
                            <div className="speaker-dialog-details">
                                <p className="speaker-dialog-position" aria-live="polite" aria-atomic="true">
                                    Speaker {activeSpeaker + 1} of {featuredSpeakers.length}
                                </p>
                                <h1 id="speaker-dialog-name">{featuredSpeakers[activeSpeaker].name}</h1>
                                <p>{featuredSpeakers[activeSpeaker].designation}</p>
                                <p className="speaker-info">{featuredSpeakers[activeSpeaker].description}</p>
                            </div>
                        </div>
                        <div className="speaker-dialog-navigation">
                            <button type="button" className="speaker-dialog-nav-button" onClick={showPreviousSpeaker}>
                                <span aria-hidden="true">‹</span> Previous speaker
                            </button>
                            <button type="button" className="speaker-dialog-nav-button" onClick={showNextSpeaker}>
                                Next speaker <span aria-hidden="true">›</span>
                            </button>
                        </div>
                    </div>
                </>
            )}
        </dialog>
        </>
    )
}
