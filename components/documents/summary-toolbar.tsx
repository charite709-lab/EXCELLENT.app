// Summary toolbar component placeholder
// Would provide controls to switch modes and regenerate summary

export interface SummaryToolbarProps {
  mode: 'short' | 'detailed';
  busy?: boolean;
  onRegenerate: (mode: 'short' | 'detailed') => void;
}

export function SummaryToolbar({ mode, busy, onRegenerate }: SummaryToolbarProps) {
  return (
    <div className="summary-toolbar">
      <button disabled={busy || mode === 'short'} onClick={() => onRegenerate('short')}>
        Court
      </button>
      <button disabled={busy || mode === 'detailed'} onClick={() => onRegenerate('detailed')}>
        Détaillé
      </button>
      <button disabled={busy} onClick={() => onRegenerate(mode)}>
        {busy ? 'Génération…' : 'Regénérer'}
      </button>
    </div>
  );
}
