/** Opens a live project in a new tab. Screen readers also hear which project. */
export default function VisitSite({
  url,
  title,
  className,
}: {
  url: string;
  title: string;
  className?: string;
}) {
  return (
    <a className={className} href={url} target="_blank" rel="noreferrer">
      Visit site<span className="sr-only">: {title} (opens a new tab)</span>
    </a>
  );
}
