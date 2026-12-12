import type { Project } from '@/data/projects';

const bar = 'h-1.5 rounded-full bg-[rgba(213,208,189,0.16)]';
const frame = 'rounded-md border';

function VariantWorkspace() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-[rgba(213,208,189,0.25)]" />
        <span className="h-2 w-2 rounded-full bg-[rgba(213,208,189,0.18)]" />
        <span className="h-2 w-2 rounded-full bg-[rgba(213,208,189,0.12)]" />
        <span className={`${bar} ml-3 w-24`} />
      </div>
      <div className="mt-4 grid flex-1 grid-cols-2 gap-3">
        <div className={`${frame} border-olive/40 bg-olive/10`} />
        <div className={frame} />
        <div className={frame} />
        <div className={`${frame} border-strong`} />
      </div>
      <div className="mt-3 flex items-center gap-2">
        <span className="h-2 w-2 rounded-sm bg-olive" />
        <span className={`${bar} w-16`} />
        <span className={`${bar} w-10`} />
      </div>
    </div>
  );
}

function VariantRecords() {
  return (
    <div className="flex h-full gap-4">
      <div className={`${frame} flex w-1/4 flex-col gap-2 p-2.5`}>
        <span className={`${bar} w-full`} />
        <span className={`${bar} w-3/4`} />
        <span className={`${bar} w-1/2`} />
      </div>
      <div className="flex flex-1 flex-col gap-2.5 pt-1">
        <span className={`${bar} w-2/3`} />
        <span className={`${bar} w-full`} />
        <span className={`${bar} w-5/6`} />
        <span className={`${bar} w-1/2`} />
        <div className="mt-auto flex items-center gap-2">
          <span className="h-2 w-2 rounded-sm bg-olive" />
          <span className={`${bar} w-20`} />
        </div>
      </div>
    </div>
  );
}

function VariantCatalog() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between">
        <span className={`${bar} w-24`} />
        <span className="h-3 w-14 rounded-full border border-strong" />
      </div>
      <div className="mt-4 grid flex-1 grid-cols-3 gap-3">
        <div className={`${frame} bg-olive/10`} />
        <div className={frame} />
        <div className={frame} />
      </div>
      <div className="mt-3 flex justify-end">
        <span className="h-3.5 w-16 rounded-full bg-olive/25" />
      </div>
    </div>
  );
}

function VariantEditorial() {
  return (
    <div className="flex h-full gap-5">
      <div className="flex flex-1 flex-col gap-2.5 pt-1">
        <span className={`${bar} w-3/4`} />
        <span className={`${bar} w-full`} />
        <span className={`${bar} w-full`} />
        <span className={`${bar} w-2/3`} />
        <span className={`${bar} w-1/2`} />
      </div>
      <div className={`${frame} w-2/5 border-olive/40 bg-olive/10 p-3`}>
        <span className={`${bar} w-full`} />
        <span className={`${bar} mt-2 w-2/3`} />
      </div>
    </div>
  );
}

function VariantConversation() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-olive" />
        <span className={`${bar} w-20`} />
      </div>
      <div className="mt-3 flex flex-1 flex-col justify-center gap-2.5">
        <span className="h-4 w-3/5 rounded-lg rounded-bl-sm bg-[rgba(213,208,189,0.14)]" />
        <span className="ml-auto h-4 w-2/5 rounded-lg rounded-br-sm bg-olive/25" />
        <span className="h-4 w-1/2 rounded-lg rounded-bl-sm bg-[rgba(213,208,189,0.14)]" />
      </div>
      <div className={`${frame} flex items-center gap-2 p-2`}>
        <span className={`${bar} w-1/2`} />
        <span className="ml-auto h-3 w-8 rounded-full bg-olive/30" />
      </div>
    </div>
  );
}

const variants = [VariantWorkspace, VariantRecords, VariantCatalog, VariantEditorial, VariantConversation];

export function ProjectVisual({ project }: { project: Project }) {
  const letter = project.title.charAt(0);
  const Variant = variants[project.visual % variants.length];

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-2" aria-hidden>
      <span className="absolute -bottom-8 -right-3 select-none font-serif text-[7rem] italic leading-none text-ivory/[0.05]">
        {letter}
      </span>
      <div className="absolute inset-0 p-5 transition-transform duration-500 ease-out group-hover:scale-[1.03] sm:p-6">
        <Variant />
      </div>
    </div>
  );
}
