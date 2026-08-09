interface DividerProps {
  label: string;
}

export default function Divider({ label }: DividerProps) {
  return (
    <div className="mx-auto flex max-w-7xl items-center gap-6 px-6 py-8 sm:py-12 lg:px-10">
      <span className="h-px flex-1 bg-white/15" />
      <span className="font-display text-lg italic text-brass-light sm:text-2xl">{label}</span>
      <span className="h-px flex-1 bg-white/15" />
    </div>
  );
}
