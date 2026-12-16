import { useId } from 'react'

// Shared frame: filename-style bar, body, optional data table, caption.
export default function FigureFrame({ number, label, caption, table, tableLabel = 'Show the data as a table', children }) {
  const capId = useId()
  return (
    <figure aria-labelledby={capId}>
      <div className="figure-frame">
        <div className="figure-bar">
          <span>{label}</span>
          <span>Figure {number}</span>
        </div>
        <div className="figure-body">{children}</div>
        {table && (
          <details className="data-table-toggle">
            <summary>{tableLabel}</summary>
            <div>{table}</div>
          </details>
        )}
      </div>
      <figcaption id={capId}>
        <strong>Figure {number}.</strong> {caption}
      </figcaption>
    </figure>
  )
}
