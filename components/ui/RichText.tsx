type RichTextProps = {
  /** Text in which **double asterisks** mark bold words */
  text: string;
  /** Language of the bold words, e.g. "tr" */
  strongLang?: string;
  strongClassName?: string;
};

// Renders content text, turning **double asterisks** into <strong>
export default function RichText({ text, strongLang, strongClassName }: RichTextProps) {
  // Splitting on ** puts the bold parts at the odd positions
  const parts = text.split("**");
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <strong key={index} lang={strongLang} className={strongClassName}>
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}
