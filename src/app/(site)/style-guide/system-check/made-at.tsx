export function MadeAt({ value }: { value: string }) {
  return <time dateTime={value} className="text-xl font-bold text-heading tabular-nums">{value.replace("T", " ").replace("Z", "")} UTC</time>;
}
