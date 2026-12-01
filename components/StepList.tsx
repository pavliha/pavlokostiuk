const StepList = ({ items }: { items: readonly string[] }) => (
  <ol className="mb-8 max-w-2xl list-decimal space-y-3 pl-6 text-base leading-[1.6] text-ink-2 marker:font-semibold marker:text-muted-foreground">
    {items.map((item) => (
      <li key={item} className="pl-1">
        {item}
      </li>
    ))}
  </ol>
)

export default StepList
