// The speakers in the Turkish lessons
//
// satici (the seller) has had different avatar colours: teal (#2f6b66)
// in A1 units 3 and 8, blue (#2c4a7c) in unit 10, and orange (#b5541c) in the
// A2 unit 6 draft. It now uses teal everywhere.
// doktor is teal in A1 unit 4; the A2 unit 3 and 7 drafts made it blue (#2c4a7c). It stays teal.
// lukas is teal in A1 unit 7; the A2 unit 4 draft made him blue (#2c4a7c). He stays teal.
// sunucu is blue in A2 unit 2; the A2 unit 7 draft made it teal (#2f6b66). It stays blue.
// gorevli keeps #2f6b66 from earlier lessons; the A2 unit 8 draft used #5a4a30.
// polis keeps #2c4a7c from earlier lessons; the A2 unit 12 draft used #5a4a30.
// ogrenci keeps #2f6b66 from earlier lessons; the A2 unit 12 draft used #8a3f6b.
// gazeteci keeps #2f6b66 from earlier lessons; the A2 unit 13 draft used #5a4a30.
// garson keeps #2c4a7c from earlier lessons; the A2 unit 13 draft used #8a3f6b.
// hemsire keeps #6b3f7a from earlier lessons; the A2 unit 14 draft used #8a3f6b.
// babaanne keeps #8a3f6b from earlier lessons; the A2 unit 14 draft used #5a4a30.
// dede keeps #2c4a7c from earlier lessons; the A2 unit 14 draft used #5a4a30.
import type { Speaker } from "@/data/types";

export const characters = {
  yusuf: { name: "Yusuf", initial: "Y", color: "#c9a24b", textColor: "#2b1b12", learner: true },
  adam: { name: "Adam", initial: "A", color: "#5a4a30" },
  anne: { name: "Anne", initial: "A", color: "#8c0a13" },
  ayse: { name: "Ayşe", initial: "A", color: "#8a3f6b" },
  baba: { name: "Baba", initial: "B", color: "#5a4a30" },
  babaanne: { name: "Babaanne", initial: "B", color: "#8a3f6b" },
  bankaci: { name: "Bankacı", initial: "B", color: "#2c4a7c" },
  buyukanne: { name: "Büyükanne", initial: "B", color: "#8a3f6b" },
  carlos: { name: "Carlos", initial: "C", color: "#b5541c" },
  ciftci: { name: "Çiftçi", initial: "Ç", color: "#2f6b66" },
  dede: { name: "Dede", initial: "D", color: "#2c4a7c" },
  defne: { name: "Defne", initial: "D", color: "#8a3f6b" },
  dinleyici: { name: "Dinleyici", initial: "D", color: "#2f6b66" },
  doktor: { name: "Doktor", initial: "D", color: "#2f6b66" },
  eczaci: { name: "Eczacı", initial: "E", color: "#2f6b66" },
  elif: { name: "Elif", initial: "E", color: "#E30A17" },
  emre: { name: "Emre", initial: "E", color: "#4f6b2f" },
  fatma: { name: "Fatma Hanım", initial: "F", color: "#2f6b66" },
  garson: { name: "Garson", initial: "G", color: "#2c4a7c" },
  gazeteci: { name: "Gazeteci", initial: "G", color: "#2f6b66" },
  gorevli: { name: "Görevli", initial: "G", color: "#2f6b66" },
  gozetmen: { name: "Gözetmen", initial: "G", color: "#8a3f6b" },
  halit: { name: "Halit", initial: "H", color: "#2c4a7c" },
  hasan: { name: "Hasan", initial: "H", color: "#b5541c" },
  hemsire: { name: "Hemşire", initial: "H", color: "#6b3f7a" },
  hostes: { name: "Hostes", initial: "H", color: "#8a3f6b" },
  itfaiyeci: { name: "İtfaiyeci", initial: "İ", color: "#b5541c" },
  ivan: { name: "Ivan", initial: "I", color: "#2f6b66" },
  kaan: { name: "Kaan", initial: "K", color: "#2c4a7c" },
  kadin: { name: "Kadın", initial: "K", color: "#6b3f7a" },
  kadir: { name: "Kadir", initial: "K", color: "#b5541c" },
  komsu: { name: "Komşu", initial: "K", color: "#2f6b66" },
  kuyumcu: { name: "Kuyumcu", initial: "K", color: "#b5541c" },
  lukas: { name: "Lukas", initial: "L", color: "#2f6b66" },
  memur: { name: "Memur", initial: "M", color: "#2f6b66" },
  mina: { name: "Mina", initial: "M", color: "#6b3f7a" },
  mudur: { name: "Müdür", initial: "M", color: "#2c4a7c" },
  ogrenci: { name: "Öğrenci", initial: "Ö", color: "#2f6b66" },
  ogretmen: { name: "Öğretmen", initial: "Ö", color: "#2f6b66" },
  papagan: { name: "Papağan", initial: "P", color: "#2e7d32" },
  patron: { name: "Patron", initial: "P", color: "#2c4a7c" },
  polis: { name: "Polis", initial: "P", color: "#2c4a7c" },
  profesor: { name: "Profesör", initial: "P", color: "#2c4a7c" },
  rani: { name: "Rani", initial: "R", color: "#8a3f6b" },
  rehber: { name: "Rehber", initial: "R", color: "#2f6b66" },
  riza: { name: "Rıza", initial: "R", color: "#1f4e5f" },
  satici: { name: "Satıcı", initial: "S", color: "#2f6b66" },
  sekreter: { name: "Sekreter", initial: "S", color: "#2c4a7c" },
  selin: { name: "Selin", initial: "S", color: "#8a3f6b" },
  sunucu: { name: "Sunucu", initial: "S", color: "#2c4a7c" },
  tamirci: { name: "Tamirci", initial: "T", color: "#2c4a7c" },
  temel: { name: "Temel", initial: "T", color: "#b5541c" },
  usta: { name: "Usta", initial: "U", color: "#b5541c" },
  yonetmen: { name: "Yönetmen", initial: "Y", color: "#b5541c" },
  zehra: { name: "Zehra", initial: "Z", color: "#b4447a" },
} satisfies Record<string, Speaker>;

export type TurkishSpeaker = keyof typeof characters;
