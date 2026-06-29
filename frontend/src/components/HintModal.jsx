export default function HintModal({ isOpen, onClose, words, numberMap, color }) {
  if (!isOpen) return null;

  const across = words.filter(w => w.direction === 'across').sort((a, b) => a.word_order - b.word_order);
  const down = words.filter(w => w.direction === 'down').sort((a, b) => a.word_order - b.word_order);

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000 }}>
      <div style={{ background: '#fff', padding: 20, borderRadius: 12, maxWidth: 400, maxHeight: '80vh', overflowY: 'auto', textAlign: 'left', animation: 'fadeInScale 0.3s' }}>
        <h3 style={{ margin: '0 0 15px', color, textAlign: 'center' }}>Clues</h3>
        
        <div style={{ marginBottom: 15 }}>
          <div style={{ fontWeight: 700, color, marginBottom: 5 }}>→ Across</div>
          {across.map(w => (
            <div key={w.id} style={{ fontSize: 13, marginBottom: 3 }}>
              <span style={{ fontWeight: 700 }}>{numberMap[`${w.start_row},${w.start_col}`]}.</span> {w.clue_text}
            </div>
          ))}
        </div>

        <div>
          <div style={{ fontWeight: 700, color, marginBottom: 5 }}>↓ Down</div>
          {down.map(w => (
            <div key={w.id} style={{ fontSize: 13, marginBottom: 3 }}>
              <span style={{ fontWeight: 700 }}>{numberMap[`${w.start_row},${w.start_col}`]}.</span> {w.clue_text}
            </div>
          ))}
        </div>

        <button onClick={onClose} style={{ marginTop: 20, width: '100%', padding: '10px', borderRadius: 8, border: 'none', background: '#ccc' }}>Close</button>
      </div>
      <style>{`@keyframes fadeInScale { from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: scale(1); } }`}</style>
    </div>
  );
}
