import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import App from './App.tsx';
import { jobs, stack } from './data/profile.ts';

// Rendering also fails if any technology is missing its icon.
const html = renderToStaticMarkup(<App />);

test('shows every job and technology', () => {
  for (const job of jobs) {
    expect(html).toContain(`<h3>${job.company}</h3>`);
    expect(html).toContain(job.dates);
  }
  for (const { title } of stack) {
    expect(html).toContain(title);
  }
});

test('turns **marked** text bold', () => {
  expect(html).toContain('<b>300+ TB daily</b>');
  expect(html).not.toContain('**');
});

test('links to the resume and profiles', () => {
  expect(html).toContain('href="/resume.pdf"');
  expect(html).toContain('href="https://www.linkedin.com/in/edward-maeng/"');
  expect(html).toContain('href="https://github.com/Ed-Maeng"');
});
