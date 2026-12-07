'use client';
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import mumbaiImg from "../public/mumbai.jpg";
import delhiImg from "../public/delhi.jpg";
import bangaloreImg from "../public/bangalore.jpg";

function useCountdown(target: number) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t);
  }, [])

  const diff = Math.max(0, target - now);

  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}


export default function Home() {
 
  const chapters = [
    {id: "Mumbai", label: "Mumbai Chapter", image: mumbaiImg, alt: "Gateway of India, Mumbai, lit up at night"},
    {id: "Delhi", label: "Delhi Chapter", image: delhiImg, alt: "Gateway of India, Mumbai, lit up at night"},
    {id: "Bangalore", label: "Bangalore Chapter", image: bangaloreImg, alt: "Gateway of India, Mumbai, lit up at night"}
  ]
  const [activeItems, setActiveItems] = useState("Home");
  const [active, setActive] = useState(1);
  const chapter = chapters[active]!;
  const target = useMemo(() => Date.now() + 35 * 86400000 + 17 * 3600000 + 59 * 60000 + 59000, []);
  const {days, hours, minutes, seconds} = useCountdown(target);

  return (
    <div className="cs-page">
      <main className="cs-main">
        <h1 className="cs-sr-only">{chapter.label} — Coming Soon</h1>
        <div role="tablist" aria-label="Chapters" className="cs-tabs">
            {chapters.map((c, i) => (
              <button key={c.id} role="tab" aria-selected={i === active} onClick={() => setActive(i)} className="cs-tab">
                {c.label}
              </button>
            ))}
        </div>
        <section className="cs-panel">
          <div>
            <p className="cs-eyebrow">{chapter.label}</p>
            <p className="cs-title">Coming Soon!</p>
            <dl className="cs-countdown">
              {[
                ["Days", days],
                ["Hours", hours],
                ["Minutes", minutes],
                ["Seconds", seconds],
              ].map(([label, value]) => (
                <div key={label as string} className="cs-unit">
                  <dd>{String(value).padStart(2, "0")}</dd>
                  <dt>{label}</dt>
                </div>
              ))}
            </dl>
            <form className="cs-form" onSubmit={(e) => {e.preventDefault()}}>
              <input type="email" id="email" required placeholder="Enter your email" className="cs-input" />
              <button type="submit" className="cs-submit">Notify Us</button>
            </form>
            
            <p className="cs-terms">
              By clicking Sign Up you're confirming that you agree with our{" "}
              <a href="#">Terms and Conditions</a>.
            </p>
          </div>
          <div className="cs-media">
            <Image src={chapter.image} alt={chapter.alt} width={1024} height={768} />
          </div>
          <a href="#" className="cs-corner">
            <span>
              Click
              <br />
              Here
            </span>
          </a>
          
        </section>
      </main>
      
      
    </div>
  );
}
