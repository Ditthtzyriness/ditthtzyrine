import { cn } from '@/lib/utils';

export function SectionLabel({
  index,
  children,
  muted = false
}: {
  index?: string;
  children: React.ReactNode;
  muted?: boolean;
}) {
  return (
    <p className={cn('flex items-center gap-3', muted ? 'label-muted' : 'label')}>
      {index ? (
        <>
          <span>{index}</span>
          <span aria-hidden className="h-px w-8 bg-current opacity-40" />
        </>
      ) : null}
      <span>{children}</span>
    </p>
  );
}
