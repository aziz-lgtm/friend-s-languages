// Three tulips in the language colour, closing a lesson's story
export default function TulipRow() {
  return (
    <div aria-hidden="true" className="flex justify-center gap-3.5 pt-9 pb-3.5">
      {[0, 1, 2].map((tulip) => (
        <svg key={tulip} viewBox="0 0 24 24" className="size-6.5 fill-lang opacity-85">
          <path d="M12 2c-2 2-3 5-3 7 0 1.7.9 3 2 3.6V17h2v-4.4c1.1-.6 2-1.9 2-3.6 0-2-1-5-3-7z" />
        </svg>
      ))}
    </div>
  );
}
