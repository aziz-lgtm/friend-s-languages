"use client";

type AudioPlayerProps = {
  src: string;
  /** Label above the player, e.g. "Diyaloğu dinle" */
  label: string;
  /** Shown by browsers that cannot play audio */
  unsupported: string;
};

// The lesson recording: loops, loads only when played, and offers no download button or right-click menu
export default function AudioPlayer({ src, label, unsupported }: AudioPlayerProps) {
  return (
    <div className="mx-8 mt-6.5 rounded-[10px] border border-audio-border bg-[linear-gradient(135deg,var(--soft),var(--soft-2))] px-5 py-4.5 text-center max-sm:mx-4 max-sm:mt-5.5">
      <p className="mb-2.5 text-[0.85rem] font-semibold tracking-[0.08em] text-lang-dark">
        <span aria-hidden="true">🎧</span> {label}
      </p>
      <audio
        controls
        loop
        controlsList="nodownload"
        onContextMenu={(event) => event.preventDefault()}
        preload="none"
        src={src}
        // Inline, as browsers show it by default (Tailwind's base styles make it a block), so it centres in the box
        className="inline w-full max-w-130 align-baseline accent-lang"
      >
        {unsupported}
      </audio>
    </div>
  );
}
