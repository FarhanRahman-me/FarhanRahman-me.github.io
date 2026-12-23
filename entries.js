/* ============================================================
   THE BOOKS OF FARHAN RAHMAN
   This is the only file you need to edit to add new work.

   How it works: write the entry once in the JOURNAL below.
   The ledger, trial balance, income statement and balance sheet
   on the website are all calculated from it automatically.

   Rule: 1 = one real piece of work that used the skill.
         0.5 = work that is started but not finished.
   Each entry balances by itself, because the source is credited
   with the total of the skills it built.
   ============================================================ */

const BOOKS = {

  /* SKILLS (these become the T-accounts) */
  skills: {
    accounting: { no: 101, name: "Accounting and bookkeeping" },
    excel:      { no: 102, name: "Excel and data" },
    research:   { no: 103, name: "Research and analysis" },
    cases:      { no: 104, name: "Solving business cases" },
    team:       { no: 105, name: "Teamwork and leading" },
    speaking:   { no: 106, name: "Presenting and writing" },
    operations: { no: 107, name: "Running operations" }
  },

  /* LEVELS, shown beside the T-accounts */
  levels: { "Excel": "Intermediate", "Power BI": "Beginner", "Bangla": "Native", "English": "Fluent" },

  /* SOURCES (where the skills came from) */
  sources: {
    study:        { no: 401, name: "Study" },
    work:         { no: 402, name: "Work" },
    competitions: { no: 403, name: "Competitions" },
    projects:     { no: 404, name: "Projects" }
  },

  /* JOURNAL, oldest first.
     To add an entry: copy one { ... }, block, paste it at the bottom, change the words.
       date   = shown in the date column
       title  = the headline
       place  = where it happened
       text   = one or two plain sentences
       short  = a short name used in the ledger
       built  = the skills it used (names from the list above) and 1 for each
       source = study, work, competitions or projects
       more   = optional: true adds a link down to the Extracurriculars page */
  journal: [
    {
      date: "2022 to 2024", title: "Business Studies", place: "Willes Little Flower School and College",
      text: "GPA 3.56. Did best in Accounting and English, and was part of the English literature club.",
      short: "College", built: { accounting: 1, speaking: 1 }, source: "study"
    },
    {
      date: "2022 to 2024", title: "Operations Manager", place: "Onestop IT",
      // EDIT: add one or two real things you did here.
      text: "Managed operations while finishing college.",
      short: "Onestop IT", built: { operations: 1 }, source: "work"
    },
    {
      date: "2024 to now", title: "Accounts and cash register", place: "Ali Fashion and Garments",
      text: "Day-to-day cash flow, reconciliations and the cash register, alongside my degree.",
      short: "Ali Fashion", built: { accounting: 1, operations: 1 }, source: "work"
    },
    {
      date: "2025 to now", title: "BBA, majoring in Accounting", place: "East West University, Dhaka",
      text: "CGPA 3.50. Received the Merit Scholarship.",
      short: "University", built: { accounting: 1 }, source: "study"
    },
    {
      date: "2026", title: "Bangla Facts", place: "My YouTube and Facebook channel",
      text: "Short explainer videos in Bangla about everyday life in Bangladesh.",
      short: "Bangla Facts", built: { speaking: 1 }, source: "projects", more: true
    },
    {
      date: "Nov 2026", title: "Won the Mastercard Young Innovators Challenge", place: "Rise Above All 10X, Dhaka",
      text: "Winner, with a team of five from East West University.",
      short: "Mastercard win", built: { cases: 1, team: 1, speaking: 1 }, source: "competitions", more: true
    },
    {
      date: "Dec 2026", title: "Reached the semi-finals of EconProdigy 8.0", place: "Team Retribution",
      text: "Semi-finalist, as leader of a team of five.",
      short: "EconProdigy", built: { cases: 1, team: 1, research: 1 }, source: "competitions", more: true
    },
    {
      date: "Dec 2026", title: "VeggieBite marketing plan", place: "MKT 201 term paper",
      text: "A plan for chips made from seasonal vegetables bought straight from farmers, built on our own consumer survey.",
      short: "VeggieBite", built: { research: 1, speaking: 1 }, source: "study"
    },
    {
      date: "Dec 2026", title: "Bank comparison dashboard", place: "Dhaka Stock Exchange data",
      text: "A prototype that compares top banks with struggling ones, using their annual reports.",
      short: "Bank dashboard", built: { excel: 1, accounting: 1 }, source: "projects", more: true
    },
    {
      date: "18 to 19 Dec 2026", title: "Presented my first research paper", place: "International Conference on Building Resilient Supply Chains",
      text: "From China to Dhaka: how logistics companies help small importers.",
      short: "Research paper", built: { research: 1, speaking: 1, team: 1 }, source: "projects", more: true
    }
  ],

  /* ADJUSTMENTS: work in progress. When something is finished, move it up to the
     JOURNAL and change each 0.5 to 1. */
  adjustments: [
    {
      date: "Dec 2026", title: "Amar Hisab, my money-tracking app", place: "In progress",
      text: "It works towards a monthly income statement, but the app isn't finished. Counted as half.",
      short: "Amar Hisab", built: { excel: 0.5, accounting: 0.5 }, source: "projects"
    },
    {
      date: "Dec 2026", title: "IFRS S1 and S2 readiness tracker", place: "In progress",
      text: "How ready large listed companies are for the new sustainability reporting rules. Counted as half.",
      short: "IFRS tracker", built: { research: 0.5, excel: 0.5 }, source: "projects"
    }
  ],

  /* The one expense in these books. */
  expense: { no: 501, name: "Late nights", owed: { no: 201, name: "Sleep still owed" }, amount: 1 }
};
