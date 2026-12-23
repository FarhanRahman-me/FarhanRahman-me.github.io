/* ============================================================
   FARHAN'S ACCOUNT BOOK: the lists you will want to update.
   Change the words between the quote marks, then save.
   Keep each line short. The pages look best with little text.
   ============================================================ */

const BOOK = {

  /* STUDY AND WORK page. 4 or 5 lines fit nicely. */
  timeline: [
    { key: "college", date: "2022 to 2024", title: "Business Studies", place: "Willes Little Flower School and College",
      text: "GPA 3.56. Best in Accounting and English." },

    // EDIT: swap the text below for one or two real things you did at Onestop IT.
    { key: "onestop", date: "2022 to 2024", title: "Operations Manager", place: "Onestop IT",
      text: "Managed operations while finishing college." },

    { key: "ali", date: "2024 to now", title: "Accounts and cash register", place: "Ali Fashion and Garments",
      text: "Daily cash flow, reconciliations and the cash register." },

    { key: "ewu", date: "2025 to now", title: "BBA in Accounting", place: "East West University",
      text: "CGPA 3.50, with a Merit Scholarship." }
  ],

  /* SKILLS page. Every name in "done" draws one ink mark.
     Every name in "doing" draws one pencil mark (work in progress).
     Each name must also be in "proof" below. */
  skills: [
    { name: "Presenting and writing", done: ["College", "Bangla Facts", "Mastercard", "Marketing paper", "Research paper"] },
    { name: "Accounting",             done: ["College", "Ali Fashion", "University", "Bank dashboard"], doing: ["Amar Hisab"] },
    { name: "Research",               done: ["EconProdigy", "Marketing paper", "Research paper"], doing: ["Reporting tracker"] },
    { name: "Teamwork",               done: ["Mastercard", "EconProdigy", "Research paper"] },
    { name: "Solving business cases", done: ["Mastercard", "EconProdigy"] },
    { name: "Running operations",     done: ["Onestop IT", "Ali Fashion"] },
    { name: "Excel and data",         done: ["Bank dashboard"], doing: ["Amar Hisab", "Reporting tracker"] }
  ],

  /* Where each name lives in the book, so a tap can turn to it. */
  proof: {
    "College": "college", "Onestop IT": "onestop", "Ali Fashion": "ali", "University": "ewu", "Marketing paper": "ewu",
    "Mastercard": "mastercard", "EconProdigy": "econ", "Research paper": "paper",
    "Amar Hisab": "hisab", "Reporting tracker": "tracker", "Bank dashboard": "banks", "Bangla Facts": "facts"
  },

  /* PROJECTS page, the four small ones under the research paper. */
  projects: [
    { key: "hisab",   name: "Amar Hisab",        status: "In progress", text: "An Android app that tracks my cash, bKash and bank money in one place." },
    { key: "tracker", name: "Reporting tracker", status: "In progress", text: "Checks how ready big Bangladeshi companies are for new sustainability reporting rules." },
    { key: "banks",   name: "Bank dashboard",    status: "Prototype",   text: "Puts Bangladesh's top banks next to its struggling ones." },
    { key: "facts",   name: "Bangla Facts",      status: "Running",     text: "My short Bangla explainer videos. One reached around 200,000 views." }
  ]
};
