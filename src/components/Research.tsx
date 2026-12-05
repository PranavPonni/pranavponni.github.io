import React from "react";

const mediaItems = [
  {
    title: "Main paper",
    href: "https://ieeexplore.ieee.org/document/11696756",
  },
  {
    title: "Project page",
    href: "https://sites.google.com/site/bashifunabashi/mhand-project/self-touch?authuser=0",
  },
];

const mediaVideoMp4Src = `${process.env.PUBLIC_URL}/tasa%20short.mp4`;
const mediaVideoMovSrc = `${process.env.PUBLIC_URL}/tasa%20short.mov`;

function Research() {
  return (
    <div className="container" id="research">
      <section className="research-container">
        <div className="research-hero">
          <h1 className="page-title-visually-hidden">Research</h1>

          <section className="research-current-work" aria-labelledby="cross-embodiment-title">
            <div className="research-current-meta">
              <span className="research-kicker">New research</span>
              <span className="research-review-status">Cross-embodiment · In progress</span>
            </div>
            <h2 id="cross-embodiment-title">
              Morphology Aware Opposition-Space for Kinematic-Regulated Grasping Across Robot Hands
            </h2>
            <p>
              One grasping policy, different robot hands. A shared opposition space
              describes opening, approach, and grip force, while each hand learns to
              turn these goals into joint commands through motor babbling. Simulation
              experiments span 11 hands and 22 objects, including five unseen hands.
            </p>
            <div className="research-demo-pair">
              <figure className="research-demo">
                <video controls playsInline preload="none"
                  poster={`${process.env.PUBLIC_URL}/cross-embodiment-poster.jpg`}
                  aria-label="Cross-embodiment zero-shot grasping demonstration">
                  <source src={`${process.env.PUBLIC_URL}/cross-embodiment-wuji.mp4`} type="video/mp4" />
                  <a href={`${process.env.PUBLIC_URL}/cross-embodiment-wuji.mp4`}>Download the grasping demo</a>
                </video>
                <figcaption>Zero-shot transfer: Wuji grasps 10 unseen objects in simulation with a frozen policy after motor babbling.</figcaption>
              </figure>
              <figure className="research-demo">
                <div className="research-hands-panel">
                  <img
                    src={`${process.env.PUBLIC_URL}/cross-embodiment-hands.png`}
                    alt="Training hands Allegro, Sharpa, Schunk, and Tesollo 5F; zero-shot transfer to LEAP, Wuji, and Inspire; few-shot transfer to Shadow."
                    loading="lazy"
                    width="1500"
                    height="1500"
                  />
                </div>
                <figcaption>One policy across training hands and new hands, with zero-shot and few-shot transfer.</figcaption>
              </figure>
            </div>
          </section>

          <section className="research-current-work" aria-labelledby="mtasa-title">
            <div className="research-current-meta">
              <span className="research-kicker">Current work</span>
              <span className="research-review-status">(Under review at IEEE T-RO)</span>
            </div>
            <h2 id="mtasa-title">
              M-TaSA: Two-Phased Deep Predictive Learning of Multi-Fingertip Tactile Sensory Attenuation for In-Hand
              Grasp and Manipulation
            </h2>
            <p>
              First, a four-fingered Allegro Hand learns to predict its own touch.
              The frozen predictor then guides manipulation alongside measured tactile
              feedback, helping distinguish finger contact from object contact.
              Across 13 objects, success rises from 46% to 70%, and from 41% to 64%
              on unseen objects.
            </p>
            <div className="research-media-grid">
              <a
                className="research-media-card"
                href="https://arxiv.org/abs/2612.00827"
                target="_blank"
                rel="noreferrer"
              >
                <h3>Main paper (arXiv)</h3>
              </a>
            </div>
            <figure className="research-demo research-demo-compact">
              <video controls playsInline preload="none"
                poster={`${process.env.PUBLIC_URL}/mtasa-poster.jpg`}
                aria-label="M-TaSA multi-finger manipulation demonstration">
                <source src={`${process.env.PUBLIC_URL}/mtasa-demo.mp4`} type="video/mp4" />
                <a href={`${process.env.PUBLIC_URL}/mtasa-demo.mp4`}>Download the M-TaSA demo</a>
              </video>
              <figcaption>Three-minute demo: rugby rotation, sheet extraction, bolt-head turning, and small-bolt turning.</figcaption>
            </figure>
          </section>

          <section className="research-project" aria-labelledby="tasa-title">
            <div className="research-project-meta">
              <span className="research-kicker">Conference paper</span>
              <span className="research-conference-status">
                IEEE International Conference on Robotics and Automation (IEEE ICRA 2026)
              </span>
            </div>
            <h2 id="tasa-title" className="research-title">
              TaSA: Two-Phased Deep Predictive Learning of Tactile Sensory Attenuation for
              Improving In-Grasp Manipulation
            </h2>

            <div className="research-media-grid">
              {mediaItems.map((item) => (
                <a
                  key={item.href}
                  className="research-media-card"
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <h3>{item.title}</h3>
                </a>
              ))}
            </div>

            <div className="research-video-panel">
              <div className="research-video-copy">
                <span>Demo video</span>
                <h3>TaSA short demo</h3>
                <p>Showcase of task-based manipulation where TaSA is applied.</p>
              </div>
              <div className="research-video-frame">
                <video autoPlay muted loop controls playsInline preload="auto">
                  <source src={mediaVideoMp4Src} type="video/mp4" />
                  <source src={mediaVideoMovSrc} type="video/quicktime" />
                  Your browser does not support the embedded video player.
                </video>
              </div>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}

export default Research;
