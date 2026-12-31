// Text on a lesson page. The lesson itself, the series name and the Turkish UI words come from the data.
export const lessonContent = {
  /** Browser tab title: "Elif ile Yusuf 3: İlk ders" */
  pageTitle: (seriesName: string, episode: number, title: string) => `${seriesName} ${episode}: ${title}`,
  /** Where a lesson's recording lives, under public/ */
  audioSrc: (languageSlug: string, levelSlug: string, file: string) => `/audio/${languageSlug}/${levelSlug}/${file}`,
  hideEnglish: "Hide English",
  showEnglish: "Show English",
  counterHint: "Tap the button each time you finish the lesson.",
  addOne: "Add one",
  undo: "Undo",
  reset: "Reset",
  resetConfirm: "Reset the count to 0?",
};
