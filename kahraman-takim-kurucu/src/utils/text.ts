// Arama için: büyük/küçük harf farkı kalkar, İ-I-ı harflerinin hepsi "i" olur.
// Böylece Türkçe klavyede "İgnis" yazınca da "Ignis" bulunur.
export function simplify(text: string) {
  return text.replace(/[İIı]/g, 'i').toLowerCase();
}
