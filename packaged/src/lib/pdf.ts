import PDFDocument from 'pdfkit';
import { PRODUCT_NAME, REFUND_COPY, SUPPORT_EMAIL } from './constants';
import type { StudyPlan } from './sequencer';

function collectPdf(doc: PDFKit.PDFDocument): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    doc.on('data', (chunk) => chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);
  });
}

function ensureSpace(doc: PDFKit.PDFDocument, height: number) {
  if (doc.y + height > doc.page.height - 64) {
    doc.addPage();
  }
}

function writeWrapped(doc: PDFKit.PDFDocument, text: string, options?: { indent?: number; size?: number; color?: string }) {
  doc.font('Times-Roman').fontSize(options?.size ?? 11).fillColor(options?.color ?? '#1c2430');
  doc.text(text, {
    width: doc.page.width - 108 - (options?.indent ?? 0),
    indent: options?.indent ?? 0,
    align: 'left',
  });
}

export async function buildStudyPlanPdf(plan: StudyPlan): Promise<Buffer> {
  const doc = new PDFDocument({
    size: 'LETTER',
    margins: { top: 64, bottom: 64, left: 54, right: 54 },
    info: {
      Title: `${PRODUCT_NAME} — ${plan.input.weeks}-week plan`,
      Author: 'AIMLCalculus',
      Subject: 'Printable calculus-for-ML study plan',
    },
  });
  const done = collectPdf(doc);

  doc.font('Times-Bold').fontSize(26).fillColor('#12352f').text(PRODUCT_NAME);
  doc.moveDown(0.3);
  doc.font('Times-Roman').fontSize(13).fillColor('#3d4a46').text('Printable multi-week study plan');
  doc.moveDown(1);
  doc.font('Times-Bold').fontSize(12).fillColor('#12352f').text('Your choices');
  doc.moveDown(0.3);
  writeWrapped(doc, `Goal: ${plan.goalLabel}`);
  writeWrapped(doc, `Level: ${plan.levelLabel}`);
  writeWrapped(doc, `Duration: ${plan.input.weeks} weeks`);
  writeWrapped(doc, `Hours per week: ${plan.input.hoursPerWeek}`);
  writeWrapped(doc, `Scheduled topics: ${plan.scheduledTopicCount} of ${plan.totalTopicsInSyllabus}`);
  writeWrapped(doc, `Practice problems included: ${plan.practiceProblemCount}`);
  writeWrapped(
    doc,
    plan.lectureCount === 1
      ? 'Full lecture notes: 1 topic in this plan includes the existing lecture text.'
      : 'Full lecture notes: this plan does not include full lecture notes for every topic.',
  );

  doc.moveDown(0.8);
  doc.font('Times-Bold').fontSize(12).fillColor('#12352f').text('How to use this plan');
  doc.moveDown(0.3);
  for (const note of plan.notes) {
    writeWrapped(doc, `• ${note}`);
    doc.moveDown(0.2);
  }

  doc.addPage();
  doc.font('Times-Bold').fontSize(18).fillColor('#12352f').text('Roadmap');
  doc.moveDown(0.6);
  for (const unit of plan.roadmap) {
    ensureSpace(doc, 72);
    doc.font('Times-Bold').fontSize(12).fillColor('#12352f').text(`Unit ${unit.unitNumber}. ${unit.title}`);
    writeWrapped(doc, unit.description, { size: 10, color: '#3d4a46' });
    writeWrapped(
      doc,
      `Scheduled ${unit.scheduledCount} of ${unit.topicCount} topics` +
        (unit.weeks.length ? ` · Weeks ${unit.weeks.join(', ')}` : ' · Not scheduled in this time budget'),
      { size: 10 },
    );
    doc.moveDown(0.5);
  }

  for (const week of plan.weeks) {
    doc.addPage();
    doc.font('Times-Bold').fontSize(18).fillColor('#12352f').text(week.title);
    doc.moveDown(0.2);
    writeWrapped(doc, week.focus, { size: 11, color: '#3d4a46' });
    writeWrapped(
      doc,
      `Planned ${week.minutesPlanned} minutes of a ${week.minutesBudget}-minute weekly budget.`,
      { size: 10 },
    );
    doc.moveDown(0.6);

    for (const topic of week.topics) {
      ensureSpace(doc, 120);
      doc.font('Times-Bold').fontSize(13).fillColor('#12352f').text(
        `${topic.id}  ${topic.title}${topic.review ? ' (review)' : ''}`,
      );
      writeWrapped(doc, `Unit ${topic.unitNumber}: ${topic.unitTitle}`, { size: 10, color: '#3d4a46' });
      writeWrapped(doc, `Estimated time: ${topic.estimatedMinutes} minutes`, { size: 10 });
      doc.moveDown(0.25);
      doc.font('Times-Bold').fontSize(11).fillColor('#12352f').text('Academic explanation');
      writeWrapped(doc, topic.academicStandard);
      doc.moveDown(0.25);
      doc.font('Times-Bold').fontSize(11).fillColor('#12352f').text('Why this matters for ML');
      writeWrapped(doc, topic.engineersTranslation);
      if (topic.lecture) {
        doc.moveDown(0.25);
        doc.font('Times-Bold').fontSize(11).fillColor('#12352f').text('Lecture');
        writeWrapped(doc, topic.lecture);
      }
      if (topic.practiceProblems.length > 0) {
        doc.moveDown(0.25);
        doc.font('Times-Bold').fontSize(11).fillColor('#12352f').text('Practice problems');
        topic.practiceProblems.forEach((problem, index) => {
          writeWrapped(doc, `${index + 1}. [${problem.difficulty}] ${problem.question}`);
          writeWrapped(doc, `Answer: ${problem.answer}`, { size: 10, color: '#3d4a46' });
          doc.moveDown(0.15);
        });
      } else {
        doc.moveDown(0.2);
        writeWrapped(doc, 'No practice problems are stored for this topic yet.', { size: 10, color: '#3d4a46' });
      }
      doc.moveDown(0.7);
    }
  }

  doc.addPage();
  doc.font('Times-Bold').fontSize(18).fillColor('#12352f').text('Checklist');
  doc.moveDown(0.5);
  writeWrapped(doc, 'Tick each topic after you finish the explanation, the ML translation, and any practice problems.');
  doc.moveDown(0.5);
  for (const week of plan.weeks) {
    ensureSpace(doc, 40);
    doc.font('Times-Bold').fontSize(12).fillColor('#12352f').text(`Week ${week.week}`);
    for (const topic of week.topics) {
      ensureSpace(doc, 22);
      writeWrapped(doc, `☐  ${topic.id}  ${topic.title}${topic.review ? ' (review)' : ''}`);
    }
    doc.moveDown(0.4);
  }

  doc.moveDown(1);
  ensureSpace(doc, 80);
  doc.font('Times-Bold').fontSize(12).fillColor('#12352f').text('Refunds');
  writeWrapped(doc, REFUND_COPY);
  writeWrapped(doc, `Support: ${SUPPORT_EMAIL}`, { size: 10 });

  doc.end();
  return done;
}
