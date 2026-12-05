import CommandBlock from "@/components/CommandBlock"

const CommandStepList = ({
  items,
  commands,
}: {
  items: readonly string[]
  commands: readonly (readonly string[])[]
}) => {
  if (commands.length !== items.length) {
    throw new Error(`CommandStepList got ${items.length} items but ${commands.length} command groups`)
  }

  return (
    <ol className="mb-8 max-w-2xl list-decimal space-y-6 pl-6 text-[1.0625rem] sm:text-lg leading-[1.65] text-foreground/90 marker:font-semibold marker:text-primary">
      {items.map((item, index) => (
        <li key={item} className="min-w-0 pl-1.5">
          {item}
          {commands[index].length > 0 && <CommandBlock lines={commands[index]} className="mt-3" />}
        </li>
      ))}
    </ol>
  )
}

export default CommandStepList
