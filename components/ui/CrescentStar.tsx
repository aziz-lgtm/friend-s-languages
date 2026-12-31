type CrescentStarProps = {
  /** Classes for the wrapper (layout, gap) */
  className?: string;
  /** Classes for each of the two icons (size, fill colour) */
  iconClassName?: string;
};

// The crescent and star from the Turkish flag, used as Turkish's emblem
export default function CrescentStar({ className = "", iconClassName = "" }: CrescentStarProps) {
  return (
    <span aria-hidden="true" className={`flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 24 24" className={iconClassName}>
        <path d="M14.5 2C8.7 2 4 6.7 4 12.5S8.7 23 14.5 23c2.6 0 5-1 6.8-2.6-1.3.5-2.7.8-4.2.8-6 0-10.9-4.9-10.9-10.9 0-4 2.2-7.5 5.5-9.3-1.2.3-2.4.8-3.4 1.5C10.4 3 12.4 2 14.5 2z" />
      </svg>
      <svg viewBox="0 0 24 24" className={iconClassName}>
        <path d="M12 2l2.4 6.5L21 9l-5 4.6L17.5 21 12 17.3 6.5 21 8 13.6 3 9l6.6-.5z" />
      </svg>
    </span>
  );
}
