const StepList = ({ items }: { items: readonly string[] }) => (
  <ol className="mb-8 max-w-2xl list-decimal space-y-4 pl-6 text-[1.0625rem] sm:text-lg leading-[1.65] text-foreground/90 marker:font-semibold marker:text-primary">
    {items.map((item) => (
      <li key={item} className="pl-1.5">
        {item}
      </li>
    ))}
  </ol>
)

export default StepList
