import { ChordProParser } from './chordpro.parser';

describe('ChordProParser', () => {
  const sampleChordPro = '[C]Noche de [G]paz, [Am]noche de a[F]mor';

  it('should strip chords from text', () => {
    const result = ChordProParser.stripChords(sampleChordPro);
    expect(result).toBe('Noche de paz, noche de amor');
  });

  it('should extract unique chords from text', () => {
    const result = ChordProParser.extractChords(sampleChordPro);
    expect(result).toEqual(['C', 'G', 'Am', 'F']);
  });

  it('should handle empty strings', () => {
    expect(ChordProParser.stripChords('')).toBe('');
    expect(ChordProParser.extractChords('')).toEqual([]);
  });
});
