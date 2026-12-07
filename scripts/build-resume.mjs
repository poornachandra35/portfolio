/**
 * Builds the downloadable résumé from the same data that drives the website, so
 * the PDF can never drift from the published profile.
 *
 * Output: public/assets/resume/Poornachandra-S-K-Resume.pdf (A4, print-ready,
 * selectable text). Run with `npm run resume`, or automatically via `npm run build`.
 */
import { createWriteStream } from 'node:fs';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import PDFDocument from 'pdfkit';

import { profile } from '../site/src/data/profile.js';
import { experience } from '../site/src/data/experience.js';
import { skillGroups } from '../site/src/data/skills.js';
import { projects } from '../site/src/data/projects.js';
import { education, achievements } from '../site/src/data/education.js';
import { certifications } from '../site/src/data/certifications.js';

const repoRoot = path.resolve(import.meta.dirname, '..');
const output = path.join(repoRoot, 'public/assets/resume/Poornachandra-S-K-Resume.pdf');

const PAGE = { width: 595.28, height: 841.89 };
const M = { top: 46, bottom: 46, left: 48, right: 48 };
const CONTENT_W = PAGE.width - M.left - M.right;

const COLOR = {
  ink: '#11151a',
  body: '#333b46',
  muted: '#6c7583',
  accent: '#9a5a1e',
  rule: '#d8dce2',
  chipRule: '#e6e9ee',
};

const SUM_LABEL_W = 112;

const summary =
  'Java developer at Tata Consultancy Services, working on Java backend development and AI-integrated applications. ' +
  'Builds Spring Boot services, REST APIs and event-driven systems with Kafka, Docker and MySQL, and applies Spring AI, ' +
  'prompt engineering and retrieval-augmented generation to real application features. MCA graduate focused on clean ' +
  'service boundaries, explicit API contracts and testable backend code.';

const certPicks = [
  'Agentic AI Certified Foundations Associate',
  'Generative AI for Java and Spring Developers',
  'AWS Cloud Practitioner Training (CLF-C02)',
  'Certified AI Foundations Associate',
  'Prompt Design in Vertex AI',
  'Modern API Development',
];

const featuredProjects = projects.filter((project) => project.featured);

await mkdir(path.dirname(output), { recursive: true });

const doc = new PDFDocument({
  size: 'A4',
  margins: M,
  bufferPages: true,
  info: {
    Title: `${profile.name} — Résumé`,
    Author: profile.name,
    Subject: 'Java Developer · Spring Boot · Spring AI',
    Keywords: 'Java, Spring Boot, Spring AI, Microservices, Kafka, Docker, MySQL, AI',
    Creator: 'poornachandra35.github.io/portfolio',
  },
});

const stream = createWriteStream(output);
doc.pipe(stream);

/* ── Layout helpers ──────────────────────────────────────────────────────── */

const contentBottom = () => PAGE.height - M.bottom;

function ensure(space) {
  if (doc.y + space > contentBottom()) {
    doc.addPage();
  }
}

function heading(text, { first = false } = {}) {
  ensure(first ? 26 : 44);
  if (!first) doc.y += 14;
  const y = doc.y;

  doc.font('Helvetica-Bold').fontSize(8.1).fillColor(COLOR.accent).text(text.toUpperCase(), M.left, y, {
    width: CONTENT_W,
    lineBreak: false,
    characterSpacing: 1.15,
  });

  const ruleY = y + 12.5;
  doc
    .moveTo(M.left, ruleY)
    .lineTo(PAGE.width - M.right, ruleY)
    .lineWidth(0.6)
    .strokeColor(COLOR.rule)
    .stroke();

  doc.y = ruleY + 7;
}

function paragraph(text, { size = 8.9, color = COLOR.body, width = CONTENT_W, gap = 1.8 } = {}) {
  doc.font('Helvetica').fontSize(size).fillColor(color);
  const height = doc.heightOfString(text, { width, lineGap: gap });
  ensure(height + 2);
  doc.text(text, M.left, doc.y, { width, lineGap: gap, align: 'left' });
}

function bullet(text) {
  const width = CONTENT_W - 12;
  doc.font('Helvetica').fontSize(8.8);
  const height = doc.heightOfString(text, { width, lineGap: 1.5 });
  ensure(height + 3);

  const y = doc.y;
  doc.fillColor(COLOR.accent).text('•', M.left, y, { width: 8, lineBreak: false });
  doc.fillColor(COLOR.body).text(text, M.left + 12, y, { width, lineGap: 1.5 });
  doc.y += 2.4;
}

function entryHead(role, org, period) {
  doc.font('Helvetica-Bold').fontSize(9.7);
  const roleHeight = doc.heightOfString(role, { width: CONTENT_W - 128, lineGap: 1 });
  doc.font('Helvetica').fontSize(8.2);
  const periodHeight = doc.heightOfString(period, { width: 120 });

  ensure(Math.max(roleHeight, periodHeight) + 22);

  const y = doc.y;
  doc
    .font('Helvetica-Bold')
    .fontSize(9.7)
    .fillColor(COLOR.ink)
    .text(role, M.left, y, { width: CONTENT_W - 128, lineGap: 1 });
  doc
    .font('Helvetica')
    .fontSize(8.2)
    .fillColor(COLOR.muted)
    .text(period, M.left, y, { width: CONTENT_W, align: 'right' });

  let nextY = y + Math.max(roleHeight, periodHeight) + 1.5;
  if (org) {
    doc.font('Helvetica').fontSize(8.5).fillColor(COLOR.accent).text(org, M.left, nextY, { width: CONTENT_W });
    nextY = doc.y;
  }
  doc.y = nextY + 1.5;
}

function linkLine(segments, y) {
  doc.font('Helvetica').fontSize(8.1);
  const separate = '   ·   ';
  const separatorWidth = doc.widthOfString(separate);
  let x = M.left;
  let lineY = y;

  segments.forEach((segment, index) => {
    const width = doc.widthOfString(segment.text);
    if (index > 0) {
      if (x + separatorWidth + width > PAGE.width - M.right) {
        x = M.left;
        lineY += 11.5;
      } else {
        doc.fillColor(COLOR.muted).text(separate, x, lineY, { lineBreak: false });
        x += separatorWidth;
      }
    }

    doc.fillColor(segment.link ? COLOR.accent : COLOR.muted).text(segment.text, x, lineY, { lineBreak: false });
    if (segment.link) {
      doc.link(x, lineY - 1, width, 10, segment.link);
    }
    x += width;
  });

  return lineY + 11.5;
}

/* ── Header ──────────────────────────────────────────────────────────────── */

doc.font('Helvetica-Bold').fontSize(20).fillColor(COLOR.ink).text(profile.name, M.left, M.top, {
  width: CONTENT_W,
  characterSpacing: -0.2,
});

doc
  .font('Helvetica')
  .fontSize(9.4)
  .fillColor(COLOR.accent)
  .text('Java Developer  ·  Spring Boot  ·  Spring AI  ·  Backend Engineering', M.left, doc.y + 2, {
    width: CONTENT_W,
  });

const contactTop = doc.y + 5;
const contactEnd = linkLine(
  [
    { text: profile.email, link: `mailto:${profile.email}` },
    { text: profile.phone },
    { text: 'Bengaluru, Karnataka' },
  ],
  contactTop,
);

const linksEnd = linkLine(
  [
    { text: 'linkedin.com/in/poornachandra35', link: profile.linkedin },
    { text: 'github.com/poornachandra35', link: profile.github },
    { text: 'poornachandra35.github.io/portfolio', link: profile.siteUrl },
  ],
  contactEnd,
);

doc.y = linksEnd + 4;

/* ── Summary ─────────────────────────────────────────────────────────────── */

heading('Summary', { first: true });
paragraph(summary);

/* ── Experience ──────────────────────────────────────────────────────────── */

heading('Experience');

for (const job of experience) {
  const points = job.companyShort === 'Softmusk' ? job.points.slice(0, 2) : job.points;
  const entryHeight = points.length * 13 + 26;
  ensure(Math.min(entryHeight, 90));

  entryHead(job.role, `${job.company} · ${job.location}`, job.period);
  points.forEach(bullet);
  doc.y += 6;
}

/* ── Projects ────────────────────────────────────────────────────────────── */

heading('Selected Projects');

for (const project of featuredProjects) {
  ensure(64);
  entryHead(project.name, project.tech.slice(0, 7).join(' · '), '');
  project.points.slice(0, 4).forEach(bullet);
  doc.y += 6;
}

/* ── Skills ──────────────────────────────────────────────────────────────── */

heading('Technical Skills');

for (const group of skillGroups) {
  const text = group.skills.join(', ');
  const width = CONTENT_W - SUM_LABEL_W;
  doc.font('Helvetica').fontSize(8.5);
  const height = doc.heightOfString(text, { width, lineGap: 1.4 });
  ensure(height + 4);

  const y = doc.y;
  doc
    .font('Helvetica-Bold')
    .fontSize(8.5)
    .fillColor(COLOR.ink)
    .text(group.title, M.left, y, { width: SUM_LABEL_W - 8, lineGap: 1.4 });
  doc
    .font('Helvetica')
    .fontSize(8.5)
    .fillColor(COLOR.body)
    .text(text, M.left + SUM_LABEL_W, y, { width, lineGap: 1.4 });
  doc.y += 3.2;
}

/* ── Education ───────────────────────────────────────────────────────────── */

heading('Education');

for (const item of education) {
  ensure(30);
  entryHead(item.degree, `${item.institution} · ${item.location}`, item.period);
  paragraph(`${item.affiliation}  ·  ${item.grade}`, { size: 8.3, color: COLOR.muted, gap: 0.6 });
  doc.y += 4;
}

/* ── Certifications ──────────────────────────────────────────────────────── */

heading('Certifications');

for (const name of certPicks) {
  const cert = certifications.find((item) => item.name === name);
  if (!cert) continue;

  ensure(15);
  const y = doc.y;
  doc.font('Helvetica').fontSize(8.5).fillColor(COLOR.body).text(cert.name, M.left, y, {
    width: CONTENT_W - 90,
    lineBreak: false,
  });
  doc
    .font('Helvetica')
    .fontSize(8.5)
    .fillColor(COLOR.muted)
    .text(`${cert.issuer} · ${cert.date}`, M.left, y, { width: CONTENT_W, align: 'right', lineBreak: false });
  doc.y = y + 13;
}

/* ── Achievements ────────────────────────────────────────────────────────── */

heading('Achievements');
achievements.forEach((item) => bullet(`${item.title} — ${item.meta}`));

/* ── Footer with page numbers ────────────────────────────────────────────── */

const range = doc.bufferedPageRange();
for (let index = range.start; index < range.start + range.count; index += 1) {
  doc.switchToPage(index);
  const previousBottom = doc.page.margins.bottom;
  doc.page.margins.bottom = 0;

  const y = PAGE.height - 32;
  doc.font('Helvetica').fontSize(7.4).fillColor(COLOR.muted);
  doc.text(`${profile.name} · Java Developer`, M.left, y, { width: CONTENT_W, align: 'left', lineBreak: false });
  doc.text(`${index + 1} / ${range.count}`, M.left, y, { width: CONTENT_W, align: 'right', lineBreak: false });

  doc.page.margins.bottom = previousBottom;
}

doc.end();

await new Promise((resolve, reject) => {
  stream.on('finish', resolve);
  stream.on('error', reject);
});

console.log(`Résumé written to ${path.relative(repoRoot, output)}`);
