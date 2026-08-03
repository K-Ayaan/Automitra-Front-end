import './Transcript.css';

export interface TranscriptTurn {
  /** Speaker key rendered verbatim as the bold prefix ("assistant:", "user:"). */
  speaker: string;
  text: string;
}

export interface TranscriptProps {
  turns: readonly TranscriptTurn[];
  emptyMessage?: string;
}

/** Scrolling speaker/utterance list on a tinted panel. */
export function Transcript({ turns, emptyMessage = 'No transcript available.' }: TranscriptProps) {
  return (
    <div className="am-transcript">
      {turns.length === 0 ? (
        <p className="am-transcript__empty">{emptyMessage}</p>
      ) : (
        turns.map((turn, index) => (
          <p key={`${turn.speaker}-${index}`} className="am-transcript__turn">
            <span className="am-transcript__speaker">{turn.speaker}:</span>{' '}
            <span className="am-transcript__text">{turn.text}</span>
          </p>
        ))
      )}
    </div>
  );
}
