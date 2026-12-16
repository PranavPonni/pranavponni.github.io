import { useRef, useState } from 'react';
import '../assets/styles/Photography.scss';

const photos = [
  {
    file: 'distant', title: 'Across the water', place: 'Hong Kong & Macao · September 2024',
    alt: 'A distant skyline beneath shafts of light breaking through the clouds',
    settings: '120 mm · f/10 · 1/320 s · ISO 400', featured: true,
    story: 'The towers look almost small enough to sit on the horizon line. I zoomed to 120 mm to bring their outlines into view, then left most of the frame to the break in the clouds above them.',
  },
  {
    file: 'passing', title: 'Two trains, one spring', place: 'Chiba · April 2024',
    alt: 'Two cream and red trains side by side between blossoms and yellow flowers',
    settings: '49 mm · f/11 · 1/400 s · ISO 400', portrait: true,
    story: 'The rails come in from the bottom left and split just before the two trains. I turned the camera upright to keep that fork in the picture, along with the branches reaching in from above.',
  },
  {
    file: 'bamboo', title: 'Looking up', place: 'Japan · May 2024',
    alt: 'Tall bamboo stems curve inward around sunlit green leaves',
    settings: '16 mm · f/8 · 1/40 s · ISO 400', portrait: true,
    story: 'The path almost disappears at the bottom of the frame. I tipped the camera up at 16 mm and let the bamboo lean in from both sides, leaving a small opening for the evening sun.',
  },
  {
    file: 'frost', title: 'A winter window', place: 'Japan · December 2023',
    alt: 'Branching frost crystals on blue glass',
    settings: '50 mm · f/5.6 · 1/50 s · ISO 100',
    story: 'The smallest branches I photographed that winter were growing across a pane of glass. I focused on the frost at 50 mm and left a sliver of the window frame on the right as a clue.',
  },
  {
    file: 'ridges', title: 'The last gap', place: 'Mount Odake · October 2024',
    alt: 'Sunlight slips past a silhouetted tree into a valley between overlapping ridges',
    settings: '23 mm · f/13 · 1/160 s · ISO 100',
    story: 'The nearest ridge is almost black. Each one behind it gets a little paler. I kept the sun just inside the branches on the left so the light would follow the slope down into the valley.',
  },
  {
    file: 'falls', title: 'A seam in the rock', place: 'Japan · December 2023',
    alt: 'A white waterfall flanked by fine threads of water and green moss',
    settings: '50 mm · f/10 · 1/250 s · ISO 800', portrait: true,
    story: 'The main fall catches your eye first. Look to the right and there are dozens of much thinner streams. I framed the cliff tightly at 50 mm and used 1/250 of a second to keep those strands separate.',
  },
  {
    file: 'gate', title: 'A little red in all that blue', place: 'Japan · April 2025',
    alt: 'A red torii on a rocky outcrop surrounded by blue sea and sky',
    settings: '210 mm · f/9 · 1/500 s · ISO 100', portrait: true,
    story: 'Even at 210 mm, the gate takes up only a fraction of the view. I set the rocks low in the frame so the two red posts would stand out against the hazy blue above the water.',
  },
  {
    file: 'facade', title: 'Windows out of line', place: 'Vienna · June 2026',
    alt: 'An undulating blue and white facade framed by trees',
    settings: '16 mm · f/5.6 · 1/125 s · ISO 125',
    story: 'Try following one row of windows across the building. The blue wall rises past it like a wave. I stepped back far enough to frame the roof with trees and kept the whole bend in view at 16 mm.',
  },
  {
    file: 'shutters', title: 'Behind the trees', place: 'October 2023',
    alt: 'A row of wooden shutters beneath dense foliage above a stone wall',
    settings: '181 mm · f/6.3 · 1/1600 s · ISO 800',
    story: 'A strip of warm wood shows through a gap in the foliage. I zoomed to 181 mm to isolate the repeated rectangles of the shutters, leaving a fringe of leaves across the roof.',
  },
  {
    file: 'wat-arun', title: 'Wat Arun at dusk', place: 'Bangkok · December 2025',
    alt: 'A riverboat passes Wat Arun under blue clouds and a peach evening sky',
    settings: '35 mm · f/8 · 1/200 s · ISO 250', wide: true, featured: true,
    story: 'The tallest spire reaches into a dark bank of cloud, but there’s still colour just above the roofs. I framed Wat Arun from across the river at 35 mm, leaving just enough water for the boat passing below.',
  },
  {
    file: 'mansions', title: 'At the crossing', place: 'Hong Kong · September 2024',
    alt: 'Pedestrians beneath the illuminated entrance of Chungking Mansions',
    settings: '27 mm · f/6.3 · 1/40 s · ISO 125', portrait: true,
    story: 'Across the street from Chungking Mansions, the advertisements take up more space than the entrance. I kept the crosswalk at the bottom of the frame. At 1/40 of a second, a few passing feet blur against the stripes.',
  },
  {
    file: 'signs', title: 'A hand above the street', place: 'Osaka · November 2024',
    alt: 'A giant hand holding a red sushi roll among glowing vertical shop signs',
    settings: '50 mm · f/5.6 · 1/250 s · ISO 500', portrait: true,
    story: 'A giant hand reaches out between two buildings with a piece of sushi. I aimed above the crowd and zoomed to 50 mm, packing the signs together until there was barely a gap between them.',
  },
  {
    file: 'blossom', title: 'Over the water', place: 'Kawagoe · April 2025',
    alt: 'White cherry blossoms hang over softly rippled green water',
    settings: '76 mm · f/5.6 · 1/640 s · ISO 100',
    story: 'I pointed down past the blossoms and used the water as a backdrop. At 76 mm the ripples soften into streaks, but you can still pick out the fine red threads at the centre of each flower.',
  },
  {
    file: 'butterfly', title: 'Under a leaf', place: 'India · September 2024',
    alt: 'A black butterfly with white patches and red markings hangs beneath a green leaf',
    settings: '210 mm · f/6.3 · 1/1000 s · ISO 4000',
    story: 'The butterfly was hanging upside down. I framed it from a distance at 210 mm and used 1/1000 of a second to hold the edges of the wings still. The tiny red spots stand out against a whole frame of green.',
  },
  {
    file: 'coast', title: 'The shape of a wave', place: 'Bali · December 2025',
    alt: 'White surf curls around a dark beach beneath green cliffs',
    settings: '16 mm · f/3.5 · 1/1250 s · ISO 320', wide: true,
    story: 'From the cliff, I could see the same curve in the beach and in the line of breaking waves. I used the wide end of the lens to fit both arcs in, right down to the leaves at my feet.',
  },
  {
    file: 'caves', title: 'Daylight underground', place: 'Batu Caves · December 2025',
    alt: 'A colourful shrine beside a sunlit opening in a dark limestone cavern',
    settings: '16 mm · f/4 · 1/100 s · ISO 1000', wide: true,
    story: 'The patch of daylight on the floor leads straight to the stairs. I tilted the camera up at 16 mm to include the dark ceiling, so you can see how small even the tallest shrine looks inside the cave.',
  },
  {
    file: 'tracks', title: 'Above the tracks', place: 'Japan · November 2024',
    alt: 'Parallel railway tracks lead past tall buildings in late afternoon light',
    settings: '21 mm · f/8 · 1/400 s · ISO 640', portrait: true,
    story: 'From above the railway, the tracks and overhead wires look like lines on a drawing. I used a vertical frame at 21 mm to follow them out of the shadows and up to the sunlit buildings.',
  },
  {
    file: 'snowline', title: 'Four in the afternoon', place: 'Mount Fuji · December 2023',
    alt: 'Pink light on the snow streaks of Mount Fuji above a dark wooded lakeshore',
    settings: '36 mm · f/11 · 1/80 s · ISO 160', portrait: true,
    story: 'At four, the shore was already in shadow while the snow still caught the sun. I left room below the mountain for the curve of the beach, a dark echo of the slope above it.',
  },
  {
    file: 'harbour', title: 'Light on the crossing', place: 'Hong Kong · September 2024',
    alt: 'Towers along Victoria Harbour cast broken white and blue reflections across the water',
    settings: '22 mm · f/4 · 1/80 s · ISO 6400',
    story: 'The reflections break up almost as soon as they leave the shore. I raised the ISO to 6400 to shoot at 1/80 of a second, keeping the harbour in small, bright pieces.',
  },
  {
    file: 'snow', title: 'Red against the snow', place: 'Akagi · March 2025',
    alt: 'A vermilion pavilion stands in snow beside a wooded slope',
    settings: '16 mm · f/11 · 1/200 s · ISO 100',
    story: 'The shadow of the roof stretches almost to the edge of the picture. I kept the camera at 16 mm to fit that whole patch of blue against the snow, with the red pillars just above it.',
  },
];

const source = (file: string) => `${process.env.PUBLIC_URL}/photography/${file}`;

export default function Photography() {
  const viewer = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const current = photos[index];
  const move = (step: number) => setIndex(i => (i + step + photos.length) % photos.length);

  return (
    <section className="photography">
      <header>
        <h1>Photography</h1>
        <span>Sony α6400 · {photos.length} photographs · 2023–2026</span>
      </header>
      <div className="photo-grid">
        {photos.map((photo, i) => (
          <figure key={photo.file} className={photo.featured ? 'featured' : ''}>
            <button aria-label={`Enlarge ${photo.title}`} onClick={() => {
              setIndex(i);
              viewer.current?.showModal();
            }}>
              <img src={source(photo.file) + '.webp'}
                srcSet={`${source(photo.file)}-small.webp 840w, ${source(photo.file)}.webp ${photo.portrait ? 1280 : 1920}w`}
                sizes={`(max-width: 760px) 100vw, ${photo.featured ? 'min(70vw, 860px)' : 'min(48vw, 584px)'}`}
                width={photo.portrait ? 1280 : 1920} height={photo.wide ? 1080 : photo.portrait ? 1920 : 1280}
                loading={i ? 'lazy' : 'eager'} alt={photo.alt} />
            </button>
            <figcaption>
              <span>{String(i + 1).padStart(2, '0')} / {photo.place}</span>
              <h2>{photo.title}</h2>
              <p>{photo.story}</p>
              <small>{photo.settings}</small>
            </figcaption>
          </figure>
        ))}
      </div>
      <dialog ref={viewer} aria-label="Photograph viewer" onKeyDown={event => {
        if (event.key === 'ArrowLeft') move(-1);
        if (event.key === 'ArrowRight') move(1);
      }}>
        <img src={source(current.file) + '.webp'} alt={current.alt} />
        <div>
          <button onClick={() => move(-1)}>← Previous</button>
          <span aria-live="polite">{index + 1} / {photos.length} · {current.title}</span>
          <button onClick={() => move(1)}>Next →</button>
          <button onClick={() => viewer.current?.close()}>Close ×</button>
        </div>
      </dialog>
    </section>
  );
}
