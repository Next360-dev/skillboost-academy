export default function HighlightText({ text }: { text?: string }) {
  return (
    <span className="inline-block animate-gradient bg-linear-to-r bg-size-[200%_auto] from-[#10b981] via-[#34d399] to-[#10b981] bg-clip-text pb-1 font-bold text-transparent tracking-tighter">
      {" "}
      {text}
    </span>
  );
}
