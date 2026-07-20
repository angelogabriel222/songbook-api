export class ChordProParser {
  /**
   * Elimina todos los acordes (etiquetas entre corchetes) y devuelve la letra limpia.
   * @param content Texto en formato ChordPro
   */
  static stripChords(content: string): string {
    if (!content) return '';
    // Expresión regular para coincidir con cualquier cosa entre corchetes
    return content.replace(/\[.*?\]/g, '');
  }

  /**
   * Extrae una lista de acordes únicos utilizados en el texto.
   * @param content Texto en formato ChordPro
   */
  static extractChords(content: string): string[] {
    if (!content) return [];
    const chordRegex = /\[(.*?)\]/g;
    const chords = new Set<string>();
    let match;
    while ((match = chordRegex.exec(content)) !== null) {
      if (match[1] && match[1].trim() !== '') {
        chords.add(match[1].trim());
      }
    }
    return Array.from(chords);
  }
}
