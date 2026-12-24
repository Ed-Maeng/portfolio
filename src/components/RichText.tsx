/** Renders **marked** words in bold. */
export default function RichText({ text }: { text: string }) {
  return text
    .split('**')
    .map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part));
}
