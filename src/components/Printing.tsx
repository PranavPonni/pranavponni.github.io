import React from 'react';
import '../assets/styles/Printing.scss';

const builds = [
  {
    title: 'The Green Goblin', file: 'quad',
    description: 'I designed and printed this four-legged robot to experiment with how the legs move together as it walks.',
  },
  {
    title: 'Time in Hand', file: 'hand', render: 'handclock',
    description: 'A working wall clock with five printed fingers. The palm doubles as the clock face.',
  },
  {
    title: 'Smart Pot', file: 'smart-pot-h2o-stand', render: 'pot3',
    description: 'I combined a planter, water monitor and pen holder in a single print for my desk.',
  },
];

const jigs = [
  {
    file: 'flange', title: 'Tool flange',
    description: 'The circular mounting plate connects the printed tool holders to the wrist of the UR5e robot.',
  },
  {
    file: 'brush', title: 'Brush jig',
    description: 'This holder keeps the brush in place during a stroke. I selected it for the motion study after comparing the force readings from the different tools.',
  },
  {
    file: 'scraper', title: 'Scraper jig',
    description: 'A raised socket grips the scraper handle and leaves the blade clear to move across the test surface.',
  },
  {
    file: 'buckle', title: 'Buckle jig',
    description: 'The recessed block holds one half of a buckle in a repeatable position for insertion tests.',
  },
];

const assets = process.env.PUBLIC_URL + '/printing/';

export default function Printing() {
  return (
    <div id="printing" className="projects-grid">
      <section>
        <header className="project-header"><h1>3D Printing</h1></header>
        <div className="print-builds">
          {builds.map(({ title, file, description, render }) => (
            <article className="project-media-card" key={file}>
              <h2>{title}</h2>
              <p>{description}</p>
              <div className="print-media">
                <video poster={assets + file + ".jpg"} aria-label={title + " demonstration"} controls muted loop playsInline preload="metadata">
                  <source src={process.env.PUBLIC_URL + '/' + file + '.mp4'} type="video/mp4" />
                  <source src={process.env.PUBLIC_URL + '/' + file + '.mov'} type="video/quicktime" />
                </video>
                {render && <img src={assets + render + '.webp'} alt={title + ' design render'} loading="lazy" />}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section>
        <header className="project-header">
          <h2>TCS internship · Robot tool jigs</h2>
          <p>I designed these jigs in Fusion 360 and printed them to study how contact forces change as a UR5e robot performs different tasks.</p>
        </header>
        <div className="project-series-grid">
          {jigs.map(({ file, title, description }) => (
            <article className="project-media-card" key={file}>
              <div className="jig-images">
                <a href={assets + file + '.webp'}><img src={assets + file + '.webp'} alt={'Printed ' + title.toLowerCase()} loading="lazy" /></a>
                <a href={assets + file + '-drawing.png'}><img src={assets + file + '-drawing.png'} alt={title + ' dimensioned drawing'} loading="lazy" /></a>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <details>
                <summary>360° CAD view</summary>
                <video aria-label={title + ' CAD rotation'} src={assets + file + '-360.mp4'} controls muted loop playsInline preload="none" />
              </details>
              <div className="jig-files">
                <a href={assets + file + '-drawing.png'}>View drawing</a>
                <a href={assets + file + '.stl'} download>{file === 'flange' ? 'STL v5' : 'Download STL'}</a>
                {file === 'flange' && <>
                  <a href={assets + 'flange-v5.pdf'}>PDF v5</a>
                  <a href={assets + 'flange-v6.step'} download>STEP v6</a>
                </>}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
