/* Assembles the complete 125-question ISC2 CC Bank from modular domain files (Sept 1, 2026 Blueprint)
   D1: 30 (24.0%) · D2: 22 (17.6%) · D3: 25 (20.0%) · D4: 27 (21.6%) · D5: 21 (16.8%) = 125 Unique Items
*/
window.ISC2Questions = [].concat(
  window.ISC2QuestionsD1 || [],
  window.ISC2QuestionsD2 || [],
  window.ISC2QuestionsD3 || [],
  window.ISC2QuestionsD4 || [],
  window.ISC2QuestionsD5 || []
);
