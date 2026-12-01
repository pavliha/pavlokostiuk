const CodeBlock = ({ lines }: { lines: readonly string[] }) => (
  <pre className="mb-8 overflow-x-auto rounded-xl border border-rule bg-card p-4 font-mono text-sm leading-relaxed text-ink">
    <code>{lines.join("\n")}</code>
  </pre>
)

export default CodeBlock
