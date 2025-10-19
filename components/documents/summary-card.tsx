// Summary card component placeholder
// Would render structured summary content

export interface SummaryCardProps {
  mode: 'short' | 'detailed';
  summary: string;
  keyPoints: string[];
  details?: { background: string; arguments: string[]; conclusion: string };
}

export function SummaryCard(props: SummaryCardProps) {
  return (
    <div className="summary-card">
      <h3>{props.mode === 'short' ? 'Résumé court' : 'Résumé détaillé'}</h3>
      <p>{props.summary}</p>
      <ul>
        {props.keyPoints.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>
      {props.details && (
        <div className="details">
          <h4>Contexte</h4>
          <p>{props.details.background}</p>
          <h4>Arguments</h4>
          <ul>
            {props.details.arguments.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
          <h4>Conclusion</h4>
          <p>{props.details.conclusion}</p>
        </div>
      )}
    </div>
  );
}
