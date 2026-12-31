// Text on the tips pages (e.g. /turkish/tips). Skill names and the tips themselves come from the data.
export const tipsContent = {
  title: "Tips",
  allTips: "All tips",
  pageTitle: (skillName: string) => `${skillName} Tips`,
  tipCount: (count: number) => `${count} ${count === 1 ? "tip" : "tips"}`,
  comingSoon: "Coming soon",
  comingSoonText: (skillName: string) => `Tips for ${skillName.toLowerCase()} are coming soon.`,
};
