import { useCallback, useEffect, useRef, useState } from 'react';
import '../assets/styles/Photography.scss';

const collection = [
  {
    file: 'distant', title: 'Across the water', place: 'Pearl River Estuary, China · 5 September 2024',
    alt: 'A distant skyline beneath shafts of light breaking through the clouds',
    settings: '120 mm · f/10 · 1/320 s · ISO 400',
    story: 'The towers look almost small enough to sit on the horizon line. I zoomed to 120 mm to bring their outlines into view, then left most of the frame to the break in the clouds above them.',
  },
  {
    file: 'passing', title: 'Two trains, one spring', place: 'Kominato Railway, Chiba · 14 April 2024',
    alt: 'Two cream and red trains side by side between blossoms and yellow flowers',
    settings: '49 mm · f/11 · 1/400 s · ISO 400', portrait: true,
    story: 'The rails come in from the bottom left and split just before the two trains. I turned the camera upright to keep that fork in the picture, along with the branches reaching in from above.',
  },
  {
    file: 'bamboo', title: 'Looking up', place: 'Hiyodorizaka, Sakura · 5 May 2024',
    alt: 'Tall bamboo stems curve inward around sunlit green leaves',
    settings: '16 mm · f/8 · 1/40 s · ISO 400', portrait: true,
    story: 'The path almost disappears at the bottom of the frame. I tipped the camera up at 16 mm and let the bamboo lean in from both sides, leaving a small opening for the evening sun.',
  },
  {
    file: 'frost', title: 'A winter window', place: 'Mount Fuji area, Japan · 27 December 2023',
    alt: 'Branching frost crystals on blue glass',
    settings: '50 mm · f/5.6 · 1/50 s · ISO 100',
    story: 'The smallest branches I photographed that winter were growing across a pane of glass. I focused on the frost at 50 mm and left a sliver of the window frame on the right as a clue.',
  },
  {
    file: 'ridges', title: 'The last gap', place: 'Mount Odake, Tokyo · 13 October 2024',
    alt: 'Sunlight slips past a silhouetted tree into a valley between overlapping ridges',
    settings: '23 mm · f/13 · 1/160 s · ISO 100',
    story: 'The nearest ridge is almost black. Each one behind it gets a little paler. I kept the sun just inside the branches on the left so the light would follow the slope down into the valley.',
  },
  {
    file: 'falls', title: 'A seam in the rock', place: 'Shiraito Falls, Fujinomiya · 27 December 2023',
    alt: 'A white waterfall flanked by fine threads of water and green moss',
    settings: '50 mm · f/10 · 1/250 s · ISO 800', portrait: true,
    story: 'The main fall catches your eye first. Look to the right and there are dozens of much thinner streams. I framed the cliff tightly at 50 mm and used 1/250 of a second to keep those strands separate.',
  },
  {
    file: 'gate', title: 'A little red in all that blue', place: 'Najima, Hayama · 27 April 2025',
    alt: 'A red torii on a rocky outcrop surrounded by blue sea and sky',
    settings: '210 mm · f/9 · 1/500 s · ISO 100', portrait: true,
    story: 'Even at 210 mm, the gate takes up only a fraction of the view. I set the rocks low in the frame so the two red posts would stand out against the hazy blue above the water.',
  },
  {
    file: 'blossom', title: 'Over the water', place: 'Kawagoe, Saitama · 5 April 2025',
    alt: 'White cherry blossoms hang over softly rippled green water',
    settings: '76 mm · f/5.6 · 1/640 s · ISO 100',
    story: 'I pointed down past the blossoms and used the water as a backdrop. At 76 mm the ripples soften into streaks, but you can still pick out the fine red threads at the centre of each flower.',
  },
  {
    file: 'butterfly', title: 'Under a leaf', place: 'Tamil Nadu, India · 19 September 2024',
    alt: 'A black butterfly with white patches and red markings hangs beneath a green leaf',
    settings: '210 mm · f/6.3 · 1/1000 s · ISO 4000',
    story: 'The butterfly was hanging upside down. I framed it from a distance at 210 mm and used 1/1000 of a second to hold the edges of the wings still. The tiny red spots stand out against a whole frame of green.',
  },
  {
    file: 'tracks', title: 'Above the tracks', place: 'Osaka Station, Umeda · 14 November 2024',
    alt: 'Parallel railway tracks lead past tall buildings in late afternoon light',
    settings: '21 mm · f/8 · 1/400 s · ISO 640', portrait: true,
    story: 'From above the railway, the tracks and overhead wires look like lines on a drawing. I used a vertical frame at 21 mm to follow them out of the shadows and up to the sunlit buildings.',
  },
  {
    file: 'snowline', title: 'Four in the afternoon', place: 'Mount Fuji, Japan · 26 December 2023',
    alt: 'Pink light on the snow streaks of Mount Fuji above a dark wooded lakeshore',
    settings: '36 mm · f/11 · 1/80 s · ISO 160', portrait: true,
    story: 'At four, the shore was already in shadow while the snow still caught the sun. I left room below the mountain for the curve of the beach, a dark echo of the slope above it.',
  },
  {
    file: 'harbour', title: 'Light on the crossing', place: 'Victoria Harbour, Hong Kong · 4 September 2024',
    alt: 'Towers along Victoria Harbour cast broken white and blue reflections across the water',
    settings: '22 mm · f/4 · 1/80 s · ISO 6400',
    story: 'The reflections break up almost as soon as they leave the shore. I raised the ISO to 6400 to shoot at 1/80 of a second, keeping the harbour in small, bright pieces.',
  },
  {
    file: 'snow', title: 'Red against the snow', place: 'Mount Akagi, Gunma · 9 March 2025',
    alt: 'A vermilion pavilion stands in snow beside a wooded slope',
    settings: '16 mm · f/11 · 1/200 s · ISO 100',
    story: 'The shadow of the roof stretches almost to the edge of the picture. I kept the camera at 16 mm to fit that whole patch of blue against the snow, with the red pillars just above it.',
  },
  {
    file: 'gorge', title: 'A clearing in the mist', place: 'Hatonosu, Okutama · 20 July 2024',
    alt: 'Two paddlers framed by dense green branches on misty water',
    settings: '46 mm · f/13 · 1/60 s · ISO 400',
    story: 'The mist ends just short of the paddlers. I left the branches in the frame so the little patch of white on the water would be the first thing to catch the eye.',
  },
  {
    file: 'sails', title: 'Fuji off the bow', place: 'Lake Ashi, Hakone · 23 March 2025',
    alt: 'A golden three-masted ship crosses Lake Ashi with Mount Fuji in the distance',
    settings: '50 mm · f/11 · 1/160 s · ISO 100',
    story: 'The ship takes up so much of the view that it’s easy to miss Fuji. Look just to the left of the first mast, where the snow blends into the clouds.',
  },
  {
    file: 'stillwater', title: 'A low ceiling', place: 'Nikko, Tochigi · 23 September 2025',
    alt: 'Low clouds drape a forested ridge reflected in a quiet lake',
    settings: '21 mm · f/5 · 1/100 s · ISO 100',
    story: 'The clouds hide the top of the ridge. Down in the reflection, a few ripples draw its outline back in.',
  },
  {
    file: 'ginkgo', title: 'The golden aisle', place: 'Ogikubo, Tokyo · 7 December 2024',
    alt: 'Tall dark trunks line a path beneath a canopy of golden ginkgo leaves',
    settings: '45 mm · f/8 · 1/100 s · ISO 640', portrait: true,
    story: 'I tilted the camera up until the people on the path were just silhouettes along the bottom. Above them, the two rows of ginkgo trees meet in a single sweep of yellow.',
  },
  {
    file: 'kegon', title: 'The long drop', place: 'Kegon Falls, Nikko · 23 September 2025',
    alt: 'Kegon Falls plunges between wooded cliffs into a rocky stream',
    settings: '21 mm · f/4 · 1/1600 s · ISO 320', portrait: true,
    story: 'The water falls in one straight line, then zigzags out between the rocks. I kept both stretches in the vertical frame.',
  },
  {
    file: 'dragonfly', title: 'A brief landing', place: 'Nikko, Tochigi · 23 September 2025',
    alt: 'A red dragonfly rests on a weathered railing with its transparent wings spread',
    settings: '50 mm · f/5.6 · 1/1000 s · ISO 320',
    story: 'One wing almost disappears against the pale railing. On the other side, the dark green behind it brings out the fine network of veins.',
  },
  {
    file: 'springfield', title: 'Two kinds of spring', place: 'Gongendo Park, Satte · 4 April 2025',
    alt: 'A field of yellow flowers stretches to a line of visitors beneath cherry blossoms',
    settings: '80 mm · f/5.6 · 1/500 s · ISO 100',
    story: 'From across the field, the crowd becomes a thin line between the yellow flowers and the cherry trees. A few bright jackets still stand out.',
  },
  {
    file: 'bali', title: 'The shape of a wave', place: 'Bali, Indonesia · December 2025',
    alt: 'White surf curves around a dark beach below green cliffs in Bali',
    settings: '16 mm · f/3.5 · 1/1250 s · ISO 320',
    story: 'From the cliff, I could see the same curve in the beach and in the line of breaking waves. At 16 mm I could fit both arcs in, right down to the leaves at my feet.',
  },
  {
    file: 'batu-caves', title: 'Daylight underground', place: 'Batu Caves, Selangor, Malaysia · December 2025',
    alt: 'A brightly lit temple and steps leading to daylight inside Batu Caves',
    settings: '16 mm · f/4 · 1/100 s · ISO 1000',
    story: 'The patch of daylight on the floor leads straight to the stairs. I tilted the camera up to include the dark ceiling and show the scale of the cavern above the temple.',
  },
];

const sections = [
  { title: 'Landscape', photos: collection.filter(photo => !photo.portrait) },
  { title: 'Portrait', photos: collection.filter(photo => photo.portrait) },
];

export default function Photography() {
  const viewer = useRef<HTMLDialogElement>(null);
  const [section, setSection] = useState(0);
  const [positions, setPositions] = useState(() => sections.map(() => 0));
  const { title, photos } = sections[section];
  const photo = photos[positions[section]];
  const src = `${process.env.PUBLIC_URL}/photography/${photo.file}`;

  const move = useCallback((step: number) => {
    setPositions(previous => previous.map((position, i) =>
      i === section ? (position + step + photos.length) % photos.length : position
    ));
  }, [section, photos.length]);

  useEffect(() => {
    function navigate(event: KeyboardEvent) {
      if (event.altKey || event.metaKey || event.ctrlKey || event.defaultPrevented) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
    window.addEventListener('keydown', navigate);
    return () => window.removeEventListener('keydown', navigate);
  }, [move]);

  const arrows = (
    <>
      <button className="slide-arrow previous" aria-label="Previous photo" onClick={() => move(-1)}>←</button>
      <button className="slide-arrow next" aria-label="Next photo" onClick={() => move(1)}>→</button>
    </>
  );

  return (
    <section className="photography" data-orientation={photo.portrait ? 'portrait' : 'landscape'}>
      <header className="project-header">
        <h1>Travels in Light and Shadow</h1>
      </header>
      <div className="photo-switch" role="group" aria-label="Photo orientation">
        {sections.map(({ title }, i) => (
          <button key={title} aria-pressed={section === i} onClick={() => setSection(i)}>{title}</button>
        ))}
      </div>
      <section aria-label={title} aria-roledescription="slideshow">
        <figure>
          <div className="slide-stage">
            {arrows}
            <button className="slide-preview" aria-label={`Enlarge ${photo.title}`} onClick={() => viewer.current?.showModal()}>
              <img src={src + '.webp'} alt={photo.alt}
                srcSet={`${src}-small.webp 840w, ${src}.webp ${photo.portrait ? 1280 : 1920}w`}
                sizes={photo.portrait ? 'min(92vw, 40svh)' : 'min(92vw, 107svh, 1060px)'} />
              <span aria-hidden="true">⤢</span>
            </button>
          </div>
          <figcaption>
            <div aria-live="polite" aria-atomic="true">
              <h2>{photo.title}</h2>
              <span>{photo.place}</span>
            </div>
            <div>
              <p>{photo.story}</p>
              <small>{photo.settings}</small>
            </div>
          </figcaption>
        </figure>
      </section>
      <dialog ref={viewer} aria-label={title + ' slideshow'}>
        <button className="close-slide" onClick={() => viewer.current?.close()}>Close ×</button>
        <div className="slide-stage">
          {arrows}
          <img src={src + '.webp'} alt={photo.alt} />
        </div>
        <div aria-live="polite" aria-atomic="true">
          {photo.title}<br /><small>{photo.place}</small>
        </div>
      </dialog>
    </section>
  );
}
