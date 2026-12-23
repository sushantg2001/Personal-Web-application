// Short rows of proof: one result per row, stated with its number.
export function FactList({ facts }: { facts: readonly { label: string; value: string }[] }) {
  return (
    <dl className="m-0">
      {facts.map((fact) => (
        <div key={fact.label} className="flex flex-wrap gap-x-6 gap-y-1 border-t py-3.5 last:border-b">
          <dt className="shrink-0 grow-0 basis-[220px] text-muted-foreground">{fact.label}</dt>
          <dd className="m-0 min-w-0 shrink grow basis-[360px] text-[17px]">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}
