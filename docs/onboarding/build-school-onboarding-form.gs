/**
 * Builds the school onboarding Google Form.
 * How to use: go to script.google.com, New project, paste this file, press Run on buildOnboardingForm
 * and approve access. The form link is printed in the Execution log. Needs no school-specific edits:
 * set SCHOOL_NAME below (and the "confirm" values only when onboarding a school that already has
 * draft content, as Sunland does).
 *
 * Rule behind every question: the school's website shows only what the school tells us. Nothing is
 * written for them. A blank answer means that section stays empty until the school fills it in.
 */
var SCHOOL_NAME = 'Sunland Baptist Academy';

// Each section: title, intro, and questions. Types: text, long, choice, date, confirm.
// "confirm" = we have a draft the owner approved; the school says Correct or gives the fixed text.
var SECTIONS = [
  { title: 'About you', intro: 'Thank you for filling this in. Please answer in your own words. If you do not know an answer, leave it blank, we will not guess.', questions: [
    ['text', 'Your name'], ['text', 'Your role at the school'], ['text', 'Best email and phone to reach you']
  ]},
  { title: 'School details', intro: 'These appear in the website footer and on the Contact page.', questions: [
    ['confirm', 'Street address', 'Gambier Drive, Freeport, Grand Bahama'],
    ['confirm', 'Office phone', '(242) 373-3700'],
    ['confirm', 'Office email', 'sunlandschool@jcaschool.org'],
    ['confirm', 'Office hours', 'Monday to Friday, 8:00 am to 3:30 pm'],
    ['text', 'Bank name for fee payments'],
    ['text', 'Account name and number for fee payments'],
    ['long', 'Do you want a different payment reference format (for example child name and grade)?']
  ]},
  { title: 'Why families choose the school', intro: 'We have a first draft of five reasons. Please confirm or rewrite each in your own words.', questions: [
    ['confirm', 'Reason 1', 'Pre-K to Grade 12: Sunland teaches children from Pre-K through Grade 12.'],
    ['confirm', 'Reason 2', 'A Christ-centered school: The school day begins with devotions.'],
    ['confirm', 'Reason 3', 'Uniform and rules: Students wear the school uniform and follow clear rules.'],
    ['confirm', 'Reason 4', 'Leaders in every year group: Prefects, a head boy and a head girl give students real responsibility before they graduate.'],
    ['confirm', 'Reason 5', 'Stinger Nation: Our athletics teams are known across The Bahamas, and many of our players have earned college scholarships.'],
    ['long', 'Anything else families should know about why they would choose the school?']
  ]},
  { title: 'Principles', intro: 'Please confirm or rewrite.', questions: [
    ['confirm', 'Discipline', 'Students arrive on time, in full uniform and ready to learn. Rules are clear and applied fairly, and parents are kept informed.'],
    ['confirm', 'Christian values', 'We teach honesty, kindness, service and respect, and we model them. Chapel, devotions and Bible class help students build a faith of their own.'],
    ['confirm', 'Knowledge', 'A demanding curriculum prepares students for the BJC and BGCSE examinations, and for college and work after Sunland.']
  ]},
  { title: 'School history', intro: 'The History timeline starts empty. Add as many moments as you like, one per line, as year then what happened.', questions: [
    ['text', 'Year the school opened'], ['text', 'Church or ministry the school belongs to (if any)'],
    ['long', 'Year the high school opened and the first graduating class'],
    ['long', 'Other important moments (one per line: year, what happened)']
  ]},
  { title: 'Academics', intro: 'Courses and grades come from our school records. We need what they do not cover.', questions: [
    ['long', 'Please check the list of subjects we have for each grade (we will send it). Any subject missing or wrong?'],
    ['long', 'Our draft structure: Elementary has Early elementary (Pre-K to Grade 3, Ms. Prince) and Upper elementary (Grades 4 to 6, Ms. Saunders); High school has Junior high (Grades 7 to 9, Ms. Sinclair) and Senior high (Grades 10 to 12, Ms. Petterson). Are the names and leaders right? What does the school call Grades 4 to 6? What are their official titles?'],
    ['long', 'One photo for each of Elementary and High school (links or "I will email them"), and a one-sentence description of each if you want one shown'],
    ['long', 'Subjects taught in Pre-K, Kindergarten, Grade 1 and Grade 2 that are not in the records'],
    ['long', 'Optional: a one-line description for any subject you want shown on the website'],
    ['text', 'Where can we get the curriculum documents and book lists, per subject and grade? (link or "I will email them")']
  ]},
  { title: 'Admissions', intro: 'We have a first draft of the steps. Please confirm or fix, and fill the details we left empty.', questions: [
    ['confirm', 'Step 1', 'Visit the school: Call the office to arrange a tour and meet the principal.'],
    ['confirm', 'Step 2', 'Return the application form: Download it above or collect a copy from the office, and bring the documents listed below.'],
    ['confirm', 'Step 3', 'Pay the application fee: [$ amount], paid at the school office. The fee is not refundable.'],
    ['confirm', 'Step 4', 'Entrance assessment: A short assessment in English and maths helps us place your child. Pre-K children have an informal meeting instead.'],
    ['confirm', 'Step 5', 'Enrol: If a place is offered, pay the registration fee and collect the book list and uniform guide.'],
    ['text', 'Which school year are admissions open for? (for example 2027-28)'],
    ['date', 'Applications open'], ['date', 'Open house'], ['date', 'Entrance assessments'], ['date', 'First day of school'],
    ['text', 'Application and registration fee, with amount and what is not refundable'],
    ['text', 'Yearly fee: Pre-K to Grade 3'], ['text', 'Yearly fee: Grades 4 to 6'], ['text', 'Yearly fee: Grades 7 to 9'], ['text', 'Yearly fee: Grades 10 to 12'],
    ['long', 'Documents families must bring (our draft: application form; birth certificate, original and a copy; latest report card and test results; immunisation record; two passport-sized photographs; recommendation letter for Grades 7 to 12). Correct, or what changes?'],
    ['long', 'Ways to pay (our draft: at the school office, bank transfer, payment plans). Correct, with hours and the bursar\'s phone?']
  ]},
  { title: 'Calendar and terms', intro: 'Terms come from our records. We have the printed calendar for September to December 2026.', questions: [
    ['text', 'Second term: when are the midterm days?'],
    ['long', 'Please send the printed calendar for January to June 2027 (link, or "I will email it")'],
    ['long', 'Which public holidays does the school observe (Bahamas holidays are in our draft)? Any others?']
  ]},
  { title: 'People', intro: 'Leaders and staff shown on the website. Staff and prefect photos need written consent for students.', questions: [
    ['long', 'Please check the names, titles and photos we have for the principal, senior mistresses, lead teachers and prefects (we will send them). What is wrong or missing?'],
    ['choice', 'Do you have written parent consent for each student shown as a prefect?', ['Yes, for all', 'For some', 'No']]
  ]},
  { title: 'Athletics', intro: 'We have these teams: Basketball, Volleyball, Track and field, Softball, Soccer.', questions: [
    ['long', 'Is this list of teams right? Anything to add or remove?'],
    ['long', 'For each team: who coaches it (Coach Hamilton for high school and Coach Forbes for lower school are our notes), and which groups play (for example junior and senior, boys and girls)?'],
    ['long', 'Honours we hold: 2026 Zion Bradford 1st in the 200m and 2nd in the 400m, Devine Charlton Invitational; 2023 Hugh Campbell Basketball Classic champions, senior boys; 2022 Grand Bahama senior boys basketball champions; 2020 Hugh Campbell Basketball Classic champions, senior boys. Correct, with any to add?']
  ]},
  { title: 'Uniforms and lunch', intro: 'We have the current uniform guide and lunch menu in draft.', questions: [
    ['long', 'Please check the uniform pages and the lunch menu (we will send them). What needs to change?'],
    ['confirm', 'School day (shown on the Academics page)', 'Monday to Friday, 8:25 am to 3:00 pm'],
    ['text', 'Who updates the lunch menu each week, and by what day?']
  ]},
  { title: 'Documents and photos', intro: 'The site has no sample documents. Please send the real ones.', questions: [
    ['long', 'Please send, as links or by email: parent and student handbook, application form, medical form, field trip permission slip, athletics permission form, uniform guide, term lunch menu'],
    ['long', 'School photos for the gallery (links or "I will email them"). Please tell us who may be shown and what each photo is of.']
  ]},
  { title: 'Website access', intro: 'Who edits the website?', questions: [
    ['long', 'Names and emails of staff who should be school admins (can publish) and editors (submit for approval). Which sections should each editor handle?'],
    ['long', 'Anything else we should know?']
  ]}
];

function buildOnboardingForm() {
  var form = FormApp.create(SCHOOL_NAME + ' website onboarding');
  form.setDescription('Your answers become the content of the ' + SCHOOL_NAME + ' website. We will not invent anything: leave a question blank if you do not know.');
  form.setCollectEmail(true).setProgressBar(true);
  SECTIONS.forEach(function (section, index) {
    if (index > 0) form.addPageBreakItem().setTitle(section.title).setHelpText(section.intro);
    else { form.addSectionHeaderItem().setTitle(section.title).setHelpText(section.intro); }
    section.questions.forEach(function (q) {
      var kind = q[0], title = q[1];
      if (kind === 'text') form.addTextItem().setTitle(title);
      else if (kind === 'long') form.addParagraphTextItem().setTitle(title);
      else if (kind === 'date') form.addDateItem().setTitle(title);
      else if (kind === 'choice') form.addMultipleChoiceItem().setTitle(title).setChoiceValues(q[2]);
      else if (kind === 'confirm') {
        form.addParagraphTextItem().setTitle(title + ': is this correct?')
          .setHelpText('Our draft: ' + q[2] + '\n\nType "Correct" or write the text you want instead.');
      }
    });
  });
  Logger.log('Edit: ' + form.getEditUrl());
  Logger.log('Send to the school: ' + form.getPublishedUrl());
}
