export function AvailabilityBadge({ text }: { text: string }) {
  return (
    <span className="inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5">
      <span className="relative flex h-1.5 w-1.5">
        <span
          aria-hidden
          className="absolute inline-flex h-full w-full animate-ping rounded-full bg-olive opacity-60"
        />
        <span aria-hidden className="relative inline-flex h-1.5 w-1.5 rounded-full bg-olive" />
      </span>
      <span className="text-xs tracking-wide text-beige/80">{text}</span>
    </span>
  );
}
