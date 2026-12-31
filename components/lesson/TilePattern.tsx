// Faint dots in the language colour behind a lesson, like a tiled wall. Fixed, so it stays put while scrolling.
export default function TilePattern() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 bg-[radial-gradient(var(--lang)_2px,transparent_2px)] bg-size-[34px_34px] opacity-5"
    />
  );
}
