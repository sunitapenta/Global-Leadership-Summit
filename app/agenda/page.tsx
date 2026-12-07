"use client";

import { useState } from "react";

const agendaItems = [
  {
    time: "09:30 AM - 10:30 AM",
    title: "Opening Address",
    subtitle: "Gathering and Signing Up",
  },
  {
    time: "10:30 AM - 11:30 AM",
    title: "Fireside Chat",
    subtitle: "Gathering and Signing Up",
  },
  {
    time: "10:30 AM - 11:30 AM",
    title: "Panel Discussion",
    subtitle:
      "Sailing through Turbulence: India's tryst with Financial Stability",
  },
  {
    time: "10:30 AM - 11:30 AM",
    title: "Fireside Chat",
    subtitle: "Transformative Ideas for the Next Quarter Century",
  },
];

const description =
  "We care for more than 200 thousand exhibits spanning billions of years and welcome more than five million way visitors annually.";

const speakers = [
  {
    name: "Shereen Bhan",
    designation: "Managing Editor CNBC-TV18",
    image: "../shereen.png",
  },
  {
    name: "Manisha Gupta",
    designation: "Group Commodities Editor",
    image: "../manisha.png",
  },
  {
    name: "Nirmala Sitharaman",
    designation: "Finance Minister, India",
    image: "../nirmala.png",
  },
];

export default function Agenda() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number): void => {
    setOpenIndex((current) =>
      current === index ? null : index
    );
  };

  return (
    <section id="agenda" className="bg-white">
      <div className="mxwdth">
        <div className="sectllwrp">
          <img
            src="../ttlimg.png"
            width={200}
            alt="Agenda"
          />

          <h2 className="secttl">Agenda</h2>
          <div className="secsub">[Top Leaders]</div>
        </div>

        <div className="agendabox">
          {agendaItems.map((item, index) => {
            const isOpen = openIndex === index;
            const contentId = `agenda-content-${index}`;

            return (
              <div className="agendawrap" key={item.title + index}>
                <div className={`timewrap ${isOpen ? "active" : ""}`}>
                  {item.time}
                </div>

                <div className={`rowrap ${isOpen ? "open" : ""}`}>
                  <button
                    type="button"
                    className="agdtoggle"
                    onClick={() => handleToggle(index)}
                    aria-expanded={isOpen}
                    aria-controls={contentId}
                  >
                    <div className="agdttl">
                      <span>{item.title}</span>
                      {item.subtitle}
                    </div>

                    <i
                      className={`agdicons ${
                        isOpen ? "uparrow" : "dwnarrow"
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    id={contentId}
                    className={`agdcont ${isOpen ? "show" : ""}`}
                    hidden={!isOpen}
                  >
                    <p>{description}</p>

                    <div className="agdspkwrap">
                      {speakers.map((speaker) => (
                        <div className="agdspkbox" key={speaker.name}>
                          <img
                            src={speaker.image}
                            alt={speaker.name}
                            className="agdspkimg"
                          />

                          <div className="spkcont">
                            <div className="agdspkname">
                              {speaker.name}
                            </div>
                            <div className="agdspkdesg">
                              {speaker.designation}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}