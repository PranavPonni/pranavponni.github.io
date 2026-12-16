import React from 'react';
import { render, screen, fireEvent, within, waitFor } from '@testing-library/react';
import App from './App';

beforeEach(() => window.history.replaceState({}, '', '/'));

test('home shows the updated biography and visit with advisor links', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /Pranav Ponnivalavan/ })).toBeInTheDocument();
  expect(screen.getByText('Exploring how robots sense, learn & interact.')).toBeInTheDocument();
  expect(screen.getByText('- seeking PhD opportunities :)')).toBeInTheDocument();
  expect(screen.getByText(/I am a 2nd year M.Eng/)).toBeInTheDocument();
  expect(screen.getByText(/January to April 2027/)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Justin W Hart' })).toHaveAttribute('href', 'https://justinhart.net');
  expect(screen.getByRole('link', { name: /View CV/ })).toHaveAttribute('href', '/cv.pdf');
  expect(screen.getByRole('link', { name: /View CV/ })).toHaveAttribute('target', '_blank');
  expect(screen.queryByRole('link', { name: /Explore my research/ })).not.toBeInTheDocument();
  expect(screen.queryByLabelText('Pranav Ponnivalavan home')).not.toBeInTheDocument();
  expect(screen.getByText(/Last Updated: Oct 2026/)).toBeInTheDocument();
  expect(screen.queryByText('Expertise')).not.toBeInTheDocument();
  expect(screen.queryByText('Manipulation')).not.toBeInTheDocument();
  expect(screen.queryByText('Tactile sensing')).not.toBeInTheDocument();
  expect(screen.queryByText('Cognition')).not.toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'TaSA short demo' })).not.toBeInTheDocument();
});

test.each([
  ['/research.html', 'Research'],
  ['/publications.html', 'Research Publications'],
  ['/3d-printing.html', '3D Printing'],
  ['/projects.html', 'Projects'],
  ['/photography.html', 'Travels in Light and Shadow'],
])('direct navigation to %s renders only the requested page', (path, title) => {
  window.history.replaceState({}, '', path);
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: title })).toBeInTheDocument();
  expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  expect(screen.queryByText(/I am a 2nd year M.Eng/)).not.toBeInTheDocument();
});

test('research shows the current paper review status', () => {
  window.history.replaceState({}, '', '/research.html');
  render(<App />);
  expect(screen.getByText('(Under review at IEEE T-RO)')).toBeInTheDocument();
  expect(screen.getByText('Conference paper')).toBeInTheDocument();
  expect(screen.getByText('IEEE International Conference on Robotics and Automation (IEEE ICRA 2026)')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Main paper' })).toHaveAttribute(
    'href',
    'https://ieeexplore.ieee.org/document/11696756',
  );
  expect(screen.getByRole('link', { name: 'Project page' })).toBeInTheDocument();
  expect(screen.queryByText('TaSA paper on arXiv.')).not.toBeInTheDocument();
});

test('publications links TaSA to its IEEE Xplore paper', () => {
  window.history.replaceState({}, '', '/publications.html');
  render(<App />);
  expect(screen.getByRole('link', { name: /IEEE Xplore/ })).toHaveAttribute(
    'href',
    'https://ieeexplore.ieee.org/document/11696756',
  );
});

test('publications links PACT Hand to its arXiv paper', () => {
  window.history.replaceState({}, '', '/publications.html');
  render(<App />);
  const pactEntry = screen.getByText(/^PACT: Posture-Aligned/).closest('li')!;
  expect(within(pactEntry).getByRole('link', { name: /arXiv/ })).toHaveAttribute(
    'href',
    'https://arxiv.org/pdf/2610.18443',
  );
});

test('published venues appear before authors for conference and workshop papers', () => {
  window.history.replaceState({}, '', '/publications.html');
  const { container } = render(<App />);

  const venueEntries = Array.from(container.querySelectorAll('.publication-entry:has(.pub-venue)'));
  expect(venueEntries).toHaveLength(3);

  venueEntries.forEach((entry) => {
    const venue = entry.querySelector('.pub-venue');
    const authors = entry.querySelector('.pub-authors');

    expect(venue).not.toBeNull();
    expect(authors).not.toBeNull();
    expect(venue!.compareDocumentPosition(authors!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});

test('mobile menu can be opened and closed', () => {
  render(<App />);
  const toggle = screen.getByRole('button', { name: 'Menu +' });
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
});

test('publication media dialog closes with Escape and restores focus', () => {
  window.history.replaceState({}, '', '/publications.html');
  render(<App />);

  const mediaButton = screen.getAllByRole('button', { name: /Open larger image/ })[0];
  fireEvent.click(mediaButton);
  expect(screen.getByRole('dialog', { name: 'Expanded media image' })).toBeInTheDocument();

  fireEvent.keyDown(document, { key: 'Escape' });
  expect(screen.queryByRole('dialog', { name: 'Expanded media image' })).not.toBeInTheDocument();
  expect(mediaButton).toHaveFocus();
});

test.each(['/experience.html', '/missing.html'])('removed or unknown page %s offers a route home', (path) => {
  window.history.replaceState({}, '', path);
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Return home/ })).toHaveAttribute('href', '/');
});

test('3D Printing has its own navigation link, build videos and jig downloads', () => {
  window.history.replaceState({}, '', '/3d-printing.html');
  render(<App />);
  expect(screen.getByRole('link', { name: '3D Printing' })).toHaveAttribute('aria-current', 'page');
  expect(screen.getByLabelText('The Green Goblin demonstration').querySelector('source')).toHaveAttribute('src', '/quad.mp4');
  for (const name of ['Tool flange', 'Brush jig', 'Scraper jig', 'Buckle jig']) {
    const article = screen.getByRole('heading', { name }).closest('article')!;
    expect(within(article).getByRole('link', { name: /STL/ })).toHaveAttribute('download');
    expect(within(article).getByRole('link', { name: 'View drawing' })).toHaveAttribute('href', expect.stringMatching(/-drawing\.png$/));
  }
});

test('the slideshow cycles through one orientation at a time and remembers both positions', () => {
  window.history.replaceState({}, '', '/photography.html');
  render(<App />);
  for (const [name, count] of [['Landscape', 14], ['Portrait', 8]] as const) {
    fireEvent.click(screen.getByRole('button', { name }));
    const group = within(screen.getByRole('region', { name }));
    const titles = new Set();
    const first = group.getByRole('img').getAttribute('alt');
    for (let i = 0; i < count; i++) {
      expect(screen.getAllByRole('img')).toHaveLength(1);
      titles.add(group.getByRole('heading').textContent);
      fireEvent.click(group.getByRole('button', { name: 'Next photo' }));
    }
    expect(titles.size).toBe(count);
    expect(group.getByRole('img')).toHaveAttribute('alt', first);
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(group.getByRole('img')).not.toHaveAttribute('alt', first);
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(group.getByRole('img')).toHaveAttribute('alt', first);
    fireEvent.click(group.getByRole('button', { name: 'Previous photo' }));
  }
  fireEvent.click(screen.getByRole('button', { name: 'Landscape' }));
  expect(screen.getByRole('heading', { name: 'Daylight underground' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Enlarge Daylight underground' })).toBeInTheDocument();
});

test('each personal print has its own rotation, render and CAD downloads', () => {
  window.history.replaceState({}, '', '/3d-printing.html');
  render(<App />);
  for (const name of ['The Green Goblin', 'Time in Hand', 'Smart Pot']) {
    const card = within(screen.getByRole('heading', { name }).closest('article')!);
    expect(card.getByLabelText(name + ' CAD rotation')).toHaveAttribute('controls');
    expect(card.getByRole('link', { name: 'View CAD render' })).toBeInTheDocument();
    for (const format of ['STEP', 'STL']) {
      expect(card.getByRole('link', { name: 'Download ' + format })).toHaveAttribute('download');
    }
  }
});

test.each(['/research.html', '/projects.html', '/3d-printing.html'])('videos on %s request muted inline autoplay', path => {
  window.history.replaceState({}, '', path);
  const { container } = render(<App />);
  const videos = container.querySelectorAll('video');
  expect(videos.length).toBeGreaterThan(0);
  videos.forEach(video => {
    expect(video.autoplay && video.muted && video.playsInline && video.controls).toBe(true);
  });
  container.querySelectorAll('iframe').forEach(frame => {
    const params = new URL(frame.src).searchParams;
    expect(params.get('autoplay')).toBe('1');
    expect(params.get('mute')).toBe('1');
    expect(frame.getAttribute('allow')).toContain('autoplay');
  });
});

test('jig rotations autoplay only while expanded', async () => {
  window.history.replaceState({}, '', '/3d-printing.html');
  render(<App />);
  const toggle = screen.getAllByText('360° CAD view', { selector: 'summary' })[0];
  const label = 'Tool flange CAD rotation';
  expect(screen.queryByLabelText(label)).toBeNull();
  fireEvent.click(toggle);
  const video = await screen.findByLabelText<HTMLVideoElement>(label);
  expect(video.autoplay && video.muted && video.playsInline).toBe(true);
  fireEvent.click(toggle);
  await waitFor(() => expect(screen.queryByLabelText(label)).toBeNull());
});
