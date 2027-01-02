import type { Lesson } from "@/data/types";
import type { TurkishSpeaker } from "../../characters";

const lesson: Lesson<TurkishSpeaker> = {
  slug: "unit-1",
  episode: 3,
  title: "İlk ders",
  audio: "elif-ile-yusuf-ilk-ders.mp3",
  counterKey: "lesson-count:elif-ile-yusuf-ilk-ders",
  note: {
    text: "Yusuf ve nişanlısı Elif, yeni öğretmenle tanışıyor. **Kalın** kelimeler 100 kelimelik listeden.",
    translation: "Yusuf and his fiancée Elif meet his new teacher. The words in bold are from the 100-word list. The label under each line shows its level and grammar.",
  },
  scenes: [
    {
      title: "Okulda",
      translation: "At the school",
      lines: [
        {
          speaker: "ogretmen",
          text: "**Merhaba**, **günaydın**! [**Nasılsınız**]?",
          translation: "Hello, good morning! How are you?",
          grammar: {
            level: "A1",
            note: "personal endings",
            points: [
              {
                title: "Personal endings",
                build: "nasıl (how) + -sınız (you are)",
                explanation: "Turkish has no separate word for “am”, “is” or “are”. An ending on the noun, adjective or question word does that job: **-(y)Im** (I am), **-sIn** (you are), **-sInIz** (you are, polite or plural). Its vowel matches the last vowel of the word.",
                example: { text: "Yorgun**sunuz**.", translation: "You are tired." },
              },
            ],
          },
          words: [
            { word: "Merhaba", meaning: "hello" },
            {
              word: "günaydın",
              meaning: "good morning",
              parts: [
                { form: "gün", meaning: "day" },
                { form: "aydın", meaning: "bright" },
              ],
            },
            {
              word: "Nasılsınız",
              meaning: "how are you",
              parts: [
                { form: "nasıl", meaning: "how" },
                { form: "-sınız", meaning: "personal ending: you, polite or plural" },
              ],
            },
          ],
        },
        {
          speaker: "yusuf",
          text: "**İyiyim**, **teşekkür ederim**. Benim [**ismim**] Yusuf. [**Bu** da] nişanlım Elif.",
          translation: "I’m fine, thank you. My name is Yusuf. And this is my fiancée, Elif.",
          grammar: {
            level: "A1",
            note: "possessives",
            points: [
              {
                title: "Possessive endings: “my”",
                build: "isim (name) + -im (my)",
                explanation: "The owner is shown by an ending on the thing owned: **-(I)m** (my), **-(I)n** (your), **-(s)I** (his, her, its), **-(I)mIz** (our), **-(I)nIz** (your, polite or plural), **-lArI** (their). After a vowel only **-m** is added: **nişanlı** → **nişanlım**. **Benim** is optional, because the ending already says “my”. **İsim** is a little irregular: it loses its second **i** before this ending.",
                example: { text: "Kitab**ım** evde.", translation: "My book is at home." },
              },
              {
                title: "“Too” and “and”: de / da",
                build: "bu (this) · da (too, and)",
                explanation: "**de** or **da** goes right after the word it adds. It is always a separate word, and only its vowel changes: **siz de**, **bu da**. Don’t mix it up with the ending **-DA** (in, at), which is joined to the word, as in **okulda**.",
                example: { text: "Ben **de** geliyorum.", translation: "I’m coming too." },
              },
            ],
          },
          words: [
            {
              word: "İyiyim",
              meaning: "I’m fine",
              parts: [
                { form: "iyi", meaning: "good, fine" },
                { form: "-yim", meaning: "personal ending: I" },
              ],
            },
            {
              word: "teşekkür ederim",
              meaning: "thank you",
              parts: [
                { form: "teşekkür", meaning: "thanks" },
                { form: "et-", meaning: "verb stem: do" },
                { form: "-er", meaning: "the tense for habits, also used in set phrases" },
                { form: "-im", meaning: "personal ending: I" },
              ],
              note: "The t of et- softens to d before a vowel.",
            },
            {
              word: "Benim",
              meaning: "my",
              parts: [
                { form: "ben", meaning: "I" },
                { form: "-im", meaning: "of" },
              ],
            },
            {
              word: "ismim",
              meaning: "my name",
              parts: [
                { form: "isim", meaning: "name" },
                { form: "-im", meaning: "possessive ending: my" },
              ],
              note: "İsim loses its second i before this ending.",
            },
            { word: "Bu", meaning: "this" },
            { word: "da", meaning: "and, too" },
            {
              word: "nişanlım",
              meaning: "my fiancée",
              parts: [
                { form: "nişan", meaning: "engagement" },
                { form: "-lı", meaning: "with, having" },
                { form: "-m", meaning: "possessive ending: my" },
              ],
            },
          ],
        },
        {
          speaker: "ogretmen",
          text: "Hoş geldiniz! **Siz** [**nerelisiniz**]?",
          translation: "Welcome! Where are you from?",
          grammar: {
            level: "A1",
            note: "question words",
            points: [
              {
                title: "Question words",
                build: "nere (where) + -li (from) + -siniz (you are)",
                explanation: "A Turkish question word stands where the answer would go and takes the same endings as the answer: **Nerelisiniz?** → **İstanbulluyum.** The word order doesn’t change, and you don’t add **mi** when there is a question word.",
                example: { text: "**Kimsiniz**?", translation: "Who are you?" },
              },
            ],
          },
          words: [
            {
              word: "Hoş geldiniz",
              meaning: "welcome",
              parts: [
                { form: "hoş", meaning: "pleasant" },
                { form: "gel-", meaning: "verb stem: come" },
                { form: "-di", meaning: "past tense" },
                { form: "-niz", meaning: "personal ending: you, polite or plural" },
              ],
            },
            { word: "Siz", meaning: "you, polite or plural" },
            {
              word: "nerelisiniz",
              meaning: "where are you from",
              parts: [
                { form: "nere", meaning: "which place" },
                { form: "-li", meaning: "from" },
                { form: "-siniz", meaning: "personal ending: you, polite or plural" },
              ],
            },
          ],
        },
        {
          speaker: "yusuf",
          text: "**Ben** [Endonezyalıyım], **ama** **şimdi** [**burada**] yaşıyorum. **O** İstanbullu.",
          translation: "I’m Indonesian, but I live here now. She’s from Istanbul.",
          grammar: {
            level: "A1",
            note: "-lI",
            pattern: true,
            points: [
              {
                title: "Where you’re from: -lI",
                build: "Endonezya + -lı (from) + -yım (I am)",
                explanation: "**-lI** on a place name makes a word for a person from there. It has four forms that match the last vowel: **Endonezyalı**, **İzmirli**, **İstanbullu**, **Ürgüplü**. A personal ending follows it. “He is” and “she is” have no ending, so **O İstanbullu** is a complete sentence.",
                example: { text: "Ankara**lı** mısınız?", translation: "Are you from Ankara?" },
              },
              {
                title: "Place words: bura, ora, nere",
                build: "bura (this place) + -da (in, at)",
                explanation: "**bura** (this place), **ora** (that place) and **nere** (which place) take an ending that fits the sentence: **burada** (here), **buraya** (to here), **buradan** (from here). In the same way you get **orada** (there) and **nerede** (where).",
                example: { text: "**Orada** kim var?", translation: "Who is there?" },
              },
            ],
          },
          words: [
            { word: "Ben", meaning: "I" },
            {
              word: "Endonezyalıyım",
              meaning: "I’m Indonesian",
              parts: [
                { form: "Endonezya", meaning: "Indonesia" },
                { form: "-lı", meaning: "from" },
                { form: "-yım", meaning: "personal ending: I" },
              ],
            },
            { word: "ama", meaning: "but" },
            { word: "şimdi", meaning: "now" },
            {
              word: "burada",
              meaning: "here",
              parts: [
                { form: "bura", meaning: "this place" },
                { form: "-da", meaning: "place ending: in, at" },
              ],
            },
            {
              word: "yaşıyorum",
              meaning: "I live",
              parts: [
                { form: "yaşa-", meaning: "verb stem: live" },
                { form: "-yor", meaning: "present tense" },
                { form: "-um", meaning: "personal ending: I" },
              ],
              note: "Before -yor, the final a of yaşa- becomes ı.",
            },
            { word: "O", meaning: "he, she, it" },
            {
              word: "İstanbullu",
              meaning: "from Istanbul",
              parts: [
                { form: "İstanbul", meaning: "Istanbul" },
                { form: "-lu", meaning: "from" },
              ],
              note: "“He is” and “she is” have no personal ending.",
            },
          ],
        },
        {
          speaker: "ogretmen",
          text: "Elif Hanım, siz de [**öğrenci** **misiniz**]?",
          translation: "Elif Hanım, are you a student too?",
          grammar: {
            level: "A1",
            note: "mI",
            pattern: true,
            points: [
              {
                title: "Yes/no questions: mI",
                build: "öğrenci (student) · mi + -siniz (you are)",
                explanation: "**mI** turns a sentence into a yes/no question. It is written as a separate word, but its vowel still matches the word before it: **mı**, **mi**, **mu**, **mü**. It comes right after the word you are asking about. Here the personal ending goes on **mi**, not on the noun.",
                example: { text: "Hazır **mısın**?", translation: "Are you ready?" },
              },
            ],
          },
          words: [
            { word: "Hanım", meaning: "Ms, after a woman’s first name" },
            { word: "siz", meaning: "you, polite or plural" },
            { word: "de", meaning: "too" },
            { word: "öğrenci", meaning: "student" },
            {
              word: "misiniz",
              meaning: "are you …?",
              parts: [
                { form: "mi", meaning: "makes a yes/no question" },
                { form: "-siniz", meaning: "personal ending: you, polite or plural" },
              ],
            },
          ],
        },
        {
          speaker: "elif",
          text: "**Hayır**, [öğrenci **değilim**]. Ben **de** **öğretmenim**.",
          translation: "No, I’m not a student. I’m a teacher too.",
          grammar: {
            level: "A1",
            note: "değil",
            points: [
              {
                title: "“Not” with nouns and adjectives: değil",
                build: "öğrenci (student) · değil (not) + -im (I am)",
                explanation: "**değil** comes after a noun or adjective and makes it negative. The personal ending goes on **değil**, so the noun has none. Verbs normally work differently: they take **-mA-** inside the word, as in **konuşmuyorum**.",
                example: { text: "Yorgun **değiliz**.", translation: "We aren’t tired." },
              },
            ],
          },
          words: [
            { word: "Hayır", meaning: "no" },
            { word: "öğrenci", meaning: "student" },
            {
              word: "değilim",
              meaning: "I’m not",
              parts: [
                { form: "değil", meaning: "not" },
                { form: "-im", meaning: "personal ending: I" },
              ],
            },
            { word: "Ben", meaning: "I" },
            { word: "de", meaning: "too" },
            {
              word: "öğretmenim",
              meaning: "I’m a teacher",
              parts: [
                { form: "öğretmen", meaning: "teacher" },
                { form: "-im", meaning: "personal ending: I" },
              ],
              note: "The same form can also mean “my teacher”. The rest of the sentence tells you which.",
            },
          ],
        },
        {
          speaker: "ogretmen",
          text: "Yusuf Bey, **nerede** Türkçe [**konuşuyorsunuz**]?",
          translation: "Yusuf Bey, where do you speak Turkish?",
          grammar: {
            level: "A1",
            note: "-(I)yor",
            pattern: true,
            points: [
              {
                title: "Present tense: -(I)yor",
                build: "konuş- (speak) + -uyor (present) + -sunuz (you)",
                explanation: "**-(I)yor** is for what is happening now and for what you do regularly these days. Its first vowel matches the verb: **alıyor**, **geliyor**, **konuşuyor**, **gülüyor**. The **-yor** part never changes. If the verb ends in **a** or **e**, that vowel narrows: **başla-** → **başlıyor**.",
                example: { text: "Her gün Türkçe çalış**ıyorum**.", translation: "I study Turkish every day." },
              },
            ],
          },
          words: [
            { word: "Bey", meaning: "Mr, after a man’s first name" },
            {
              word: "nerede",
              meaning: "where",
              parts: [
                { form: "nere", meaning: "which place" },
                { form: "-de", meaning: "place ending: in, at" },
              ],
            },
            {
              word: "Türkçe",
              meaning: "Turkish, the language",
              parts: [
                { form: "Türk", meaning: "Turk" },
                { form: "-çe", meaning: "makes the name of a language" },
              ],
            },
            {
              word: "konuşuyorsunuz",
              meaning: "you speak",
              parts: [
                { form: "konuş-", meaning: "verb stem: speak" },
                { form: "-uyor", meaning: "present tense" },
                { form: "-sunuz", meaning: "personal ending: you, polite or plural" },
              ],
            },
          ],
        },
        {
          speaker: "yusuf",
          text: "[**Okulda**] [**arkadaşlarım**] **ile** konuşuyorum. **Az** **biliyorum**, ama **çok** [konuşmak **istiyorum**]!",
          translation: "At school, with my friends. I know a little, but I want to speak a lot!",
          grammar: {
            level: "A1",
            note: "-mAk istemek",
            pattern: true,
            points: [
              {
                title: "“In”, “at” and “on”: -DA",
                build: "okul (school) + -da (in, at)",
                explanation: "**-DA** shows where something is or happens, with no movement. It is **-da** or **-de**, and **-ta** or **-te** after the hard consonants **f, s, t, k, ç, ş, h, p**. On a time word it can mean “per”: **haftada üç gün** (three days a week).",
                example: { text: "Annem mutfak**ta**.", translation: "My mum is in the kitchen." },
              },
              {
                title: "Plural: -lAr",
                build: "arkadaş (friend) + -lar (plural) + -ım (my)",
                explanation: "Use **-lar** after **a, ı, o, u** and **-ler** after **e, i, ö, ü**. It goes straight on the noun, and the other endings follow it: **arkadaş** → **arkadaşlar** → **arkadaşlarım**. After a number or **çok** (many) the noun stays singular: **iki gün**, **çok kitap**.",
                example: { text: "Çocuk**lar** parkta oynuyor.", translation: "The children are playing in the park." },
              },
              {
                title: "“Want to”: -mAk istemek",
                build: "konuş- (speak) + -mak · iste- (want) + -iyor + -um (I)",
                explanation: "Put the first verb in its **-mak** or **-mek** form and add **istemek** after it. Only **istemek** takes the tense and the person. For “don’t want to”, make **istemek** negative: **konuşmak istemiyorum**. This works when the same person wants and acts.",
                example: { text: "Eve git**mek istiyor**.", translation: "She wants to go home." },
              },
            ],
          },
          words: [
            {
              word: "Okulda",
              meaning: "at school",
              parts: [
                { form: "okul", meaning: "school" },
                { form: "-da", meaning: "place ending: in, at" },
              ],
            },
            {
              word: "arkadaşlarım",
              meaning: "my friends",
              parts: [
                { form: "arkadaş", meaning: "friend" },
                { form: "-lar", meaning: "plural" },
                { form: "-ım", meaning: "possessive ending: my" },
              ],
            },
            { word: "ile", meaning: "with" },
            {
              word: "konuşuyorum",
              meaning: "I speak",
              parts: [
                { form: "konuş-", meaning: "verb stem: speak" },
                { form: "-uyor", meaning: "present tense" },
                { form: "-um", meaning: "personal ending: I" },
              ],
            },
            { word: "Az", meaning: "a little" },
            {
              word: "biliyorum",
              meaning: "I know",
              parts: [
                { form: "bil-", meaning: "verb stem: know" },
                { form: "-iyor", meaning: "present tense" },
                { form: "-um", meaning: "personal ending: I" },
              ],
            },
            { word: "ama", meaning: "but" },
            { word: "çok", meaning: "a lot" },
            {
              word: "konuşmak",
              meaning: "to speak",
              parts: [
                { form: "konuş-", meaning: "verb stem: speak" },
                { form: "-mak", meaning: "to, the basic form of a verb" },
              ],
            },
            {
              word: "istiyorum",
              meaning: "I want",
              parts: [
                { form: "iste-", meaning: "verb stem: want" },
                { form: "-yor", meaning: "present tense" },
                { form: "-um", meaning: "personal ending: I" },
              ],
              note: "Before -yor, the final e of iste- becomes i.",
            },
          ],
        },
        {
          speaker: "ogretmen",
          text: "**Ne** **güzel**! Bu [**kitabı**] **ne zaman** [**aldınız**]?",
          translation: "How nice! When did you get this book?",
          grammar: {
            level: "A1",
            note: "-DI",
            pattern: true,
            points: [
              {
                title: "The object ending: -(y)I",
                build: "kitap (book) + -ı (object)",
                explanation: "A specific object takes **-(y)I**. Without it, the object is not specific: **kitabı aldım** (I got the book), **kitap aldım** (I got a book). After a vowel it starts with **y**: **Türkçeyi**. The final **p** of **kitap** softens to **b** before a vowel.",
                example: { text: "Film**i** dün izledim.", translation: "I watched the film yesterday." },
              },
              {
                title: "Past tense: -DI",
                build: "al- (get) + -dı (past) + -nız (you)",
                explanation: "**-DI** is for finished events that you present as certain. It matches the verb: **-dı**, **-di**, **-du**, **-dü**, or **-tı**, **-ti**, **-tu**, **-tü** after the hard consonants **f, s, t, k, ç, ş, h, p**. The personal endings are short here: **-m** (I), **-n** (you), **-k** (we), **-nIz** (you, polite or plural), **-lAr** (they).",
                example: { text: "Dün parka git**tik**.", translation: "We went to the park yesterday." },
              },
            ],
          },
          words: [
            {
              word: "Ne güzel",
              meaning: "how nice",
              parts: [
                { form: "ne", meaning: "what, how" },
                { form: "güzel", meaning: "nice, beautiful" },
              ],
            },
            { word: "Bu", meaning: "this" },
            {
              word: "kitabı",
              meaning: "the book, as an object",
              parts: [
                { form: "kitap", meaning: "book" },
                { form: "-ı", meaning: "object ending" },
              ],
              note: "The p of kitap softens to b before a vowel.",
            },
            {
              word: "ne zaman",
              meaning: "when",
              parts: [
                { form: "ne", meaning: "what" },
                { form: "zaman", meaning: "time" },
              ],
            },
            {
              word: "aldınız",
              meaning: "you got",
              parts: [
                { form: "al-", meaning: "verb stem: get, buy" },
                { form: "-dı", meaning: "past tense" },
                { form: "-nız", meaning: "personal ending: you, polite or plural" },
              ],
            },
          ],
        },
        {
          speaker: "yusuf",
          text: "**İki** **gün** önce aldım. **Bugün** [**okuyacağım**].",
          translation: "I got it two days ago. I’m going to read it today.",
          grammar: {
            level: "A1",
            note: "-(y)AcAk",
            pattern: true,
            points: [
              {
                title: "Future: -(y)AcAk",
                build: "oku- (read) + -yacak (future) + -ım (I)",
                explanation: "**-(y)AcAk** is for plans and predictions. After a vowel it starts with **y**: **oku-** → **okuyacak**. The final **k** softens to **ğ** before an ending that starts with a vowel: **okuyacak** + **-ım** → **okuyacağım**.",
                example: { text: "Yarın gel**eceğiz**.", translation: "We will come tomorrow." },
              },
            ],
          },
          words: [
            { word: "İki", meaning: "two" },
            { word: "gün", meaning: "day, days" },
            { word: "önce", meaning: "ago, before" },
            {
              word: "aldım",
              meaning: "I got",
              parts: [
                { form: "al-", meaning: "verb stem: get, buy" },
                { form: "-dı", meaning: "past tense" },
                { form: "-m", meaning: "personal ending: I" },
              ],
            },
            {
              word: "Bugün",
              meaning: "today",
              parts: [
                { form: "bu", meaning: "this" },
                { form: "gün", meaning: "day" },
              ],
            },
            {
              word: "okuyacağım",
              meaning: "I’m going to read",
              parts: [
                { form: "oku-", meaning: "verb stem: read" },
                { form: "-yacak", meaning: "future" },
                { form: "-ım", meaning: "personal ending: I" },
              ],
              note: "The final k of -yacak softens to ğ before a vowel.",
            },
          ],
        },
        {
          speaker: "elif",
          text: "Yusuf, bu kitap çok [**eskiymiş**]! [İçinde] **bir** [öğrencinin ismi] [**var**].",
          translation: "Yusuf, it turns out this book is very old! There’s a student’s name inside.",
          grammar: {
            level: "A2",
            note: "-mIş",
            pattern: true,
            points: [
              {
                title: "Finding something out: -mIş",
                build: "eski (old) + -y- + -miş",
                explanation: "**-mIş** shows that you have just discovered something, or that you heard it from someone else. Elif has only now noticed how old the book is. **Eskiydi** would simply state that it was old. After a vowel, a **y** joins the ending to a noun or adjective.",
                example: { text: "Kapı açık**mış**.", translation: "It turns out the door is open." },
              },
              {
                title: "“In”, “on” and “under”: iç, üst, alt",
                level: "A1",
                build: "iç (inside) + -i (its) + -n- + -de (in)",
                explanation: "Turkish uses nouns for positions: **iç** (inside), **üst** (top), **alt** (underside). They take a possessive ending and then **-DA**, with an **n** between **-(s)I** and **-DA**. You can name the thing in front, with **-(n)In**: **kitabın içinde** (inside the book).",
                example: { text: "Telefon masanın üst**ünde**.", translation: "The phone is on the table." },
              },
              {
                title: "Whose it is: -(n)In … -(s)I",
                level: "A1",
                build: "öğrenci (student) + -nin (of) · isim (name) + -i (his, her)",
                explanation: "Both words take an ending: the owner gets **-(n)In** and the thing owned gets **-(s)I**. After a vowel they start with **n** and **s**: **anne** → **annenin**, **baba** → **babası**. After a name, an apostrophe goes before the ending: **Elif’in babası**.",
                example: { text: "Ali’**nin** araba**sı** yeni.", translation: "Ali’s car is new." },
              },
              {
                title: "“There is” and “have”: var, yok",
                level: "A1",
                build: "isim (name) + -i (his, her) · var (there is)",
                explanation: "**var** says that something exists, and **yok** says that it doesn’t. They come at the end of the sentence, and the question is **var mı?** With a possessive ending they also do the job of “have”: **kitabım var** (I have a book), **kitabım yok** (I don’t have a book).",
                example: { text: "Bugün ders **yok**.", translation: "There’s no lesson today." },
              },
            ],
          },
          words: [
            { word: "bu", meaning: "this" },
            { word: "kitap", meaning: "book" },
            { word: "çok", meaning: "very" },
            {
              word: "eskiymiş",
              meaning: "it turns out it’s old",
              parts: [
                { form: "eski", meaning: "old" },
                { form: "-y-", meaning: "joins the ending to a vowel" },
                { form: "-miş", meaning: "shows you have just found out or heard it" },
              ],
            },
            {
              word: "İçinde",
              meaning: "inside it",
              parts: [
                { form: "iç", meaning: "inside" },
                { form: "-i", meaning: "possessive ending: its" },
                { form: "-n-", meaning: "joins the two endings" },
                { form: "-de", meaning: "place ending: in, at" },
              ],
            },
            { word: "bir", meaning: "a, one" },
            {
              word: "öğrencinin",
              meaning: "a student’s",
              parts: [
                { form: "öğrenci", meaning: "student" },
                { form: "-nin", meaning: "owner ending: of" },
              ],
            },
            {
              word: "ismi",
              meaning: "name",
              parts: [
                { form: "isim", meaning: "name" },
                { form: "-i", meaning: "possessive ending: his, her" },
              ],
              note: "İsim loses its second i before this ending.",
            },
            { word: "var", meaning: "there is" },
          ],
        },
        {
          speaker: "ogretmen",
          text: "**Evet**, ama **yeni** [kitaplardan daha **iyi**]. [Derse] [başlamadan önce] **çay** [**içelim** mi]?",
          translation: "Yes, but it’s better than the new books. Shall we drink tea before we start the lesson?",
          grammar: {
            level: "A2",
            note: "daha, -mAdAn önce, -(y)AlIm",
            pattern: true,
            points: [
              {
                title: "Comparing: -DAn daha",
                build: "kitap (book) + -lar (plural) + -dan (than) · daha (more) · iyi (good)",
                explanation: "The thing you compare with takes **-DAn** (**-dan**, **-den**, **-tan**, **-ten**), which does the job of “than”. **daha** goes before the adjective, and the adjective itself never changes. There are no irregular forms like “better”: it is simply **daha iyi**.",
                example: { text: "İstanbul, Ankara’**dan daha** kalabalık.", translation: "Istanbul is more crowded than Ankara." },
              },
              {
                title: "“To”: -(y)A",
                level: "A1",
                build: "ders (lesson) + -e (to)",
                explanation: "**-(y)A** marks the place, person or thing an action goes toward. You need it for the person you talk to or give something to: **babama**, **size**. Some verbs take it where English has no “to”, so learn it with the verb: **derse başlamak** (start the lesson), **eve bakmak** (look at the house).",
                example: { text: "Ayşe’**ye** mektup yazdım.", translation: "I wrote a letter to Ayşe." },
              },
              {
                title: "“Before doing”: -mAdAn önce",
                build: "başla- (start) + -madan · önce (before)",
                explanation: "Add **-madan** or **-meden** to the verb stem, then **önce**. The form is the same whoever does the action: the person and the tense come from the main verb at the end.",
                example: { text: "Uyu**madan önce** kitap okurum.", translation: "I read a book before I go to sleep." },
              },
              {
                title: "“Shall we?”: -(y)AlIm mI",
                build: "iç- (drink) + -elim (let’s) · mi (question)",
                explanation: "**-(y)AlIm** means “let’s” and already includes “we”, so it needs no other ending. With **mI** after it, the suggestion becomes a question. After a vowel it starts with **y**: **başla-** → **başlayalım**.",
                example: { text: "Sinemaya gid**elim mi**?", translation: "Shall we go to the cinema?" },
              },
            ],
          },
          words: [
            { word: "Evet", meaning: "yes" },
            { word: "ama", meaning: "but" },
            { word: "yeni", meaning: "new" },
            {
              word: "kitaplardan",
              meaning: "than the books",
              parts: [
                { form: "kitap", meaning: "book" },
                { form: "-lar", meaning: "plural" },
                { form: "-dan", meaning: "comparison ending: than" },
              ],
            },
            {
              word: "daha iyi",
              meaning: "better",
              parts: [
                { form: "daha", meaning: "more" },
                { form: "iyi", meaning: "good" },
              ],
            },
            {
              word: "Derse",
              meaning: "to the lesson",
              parts: [
                { form: "ders", meaning: "lesson" },
                { form: "-e", meaning: "direction ending: to" },
              ],
              note: "Başlamak (to start) needs this ending.",
            },
            {
              word: "başlamadan önce",
              meaning: "before starting",
              parts: [
                { form: "başla-", meaning: "verb stem: start" },
                { form: "-madan", meaning: "used with önce: before doing" },
                { form: "önce", meaning: "before" },
              ],
            },
            { word: "çay", meaning: "tea" },
            {
              word: "içelim mi",
              meaning: "shall we drink",
              parts: [
                { form: "iç-", meaning: "verb stem: drink" },
                { form: "-elim", meaning: "let’s" },
                { form: "mi", meaning: "makes a yes/no question" },
              ],
            },
          ],
        },
        {
          speaker: "yusuf",
          text: "Evet, **lütfen**! Çayı **her zaman** **sıcak** [içerim]. **Soğuk** çay [içemem].",
          translation: "Yes, please! I always drink tea hot. I can’t drink cold tea.",
          grammar: {
            level: "A2",
            note: "-(A/I)r, -(y)AmA",
            pattern: true,
            points: [
              {
                title: "Habits: -(A/I)r",
                build: "iç- (drink) + -er + -im (I)",
                explanation: "This tense is for habits, general facts, offers and promises. Most one-syllable verbs take **-Ar** (**içer**, **yapar**), longer verbs take **-Ir** (**konuşur**), and verbs ending in a vowel take **-r** (**okur**). Some common short verbs take **-Ir** too: **alır**, **gelir**, **olur**, **verir**.",
                example: { text: "Babam sabahları kahve iç**er**.", translation: "My father drinks coffee in the mornings." },
              },
              {
                title: "“Can’t”: -(y)AmA",
                build: "iç- (drink) + -eme (can’t) + -m (I)",
                explanation: "**-(y)AmA** says that something is impossible. In this tense “I can’t” ends in **-(y)AmAm** and “he or she can’t” in **-(y)AmAz**: **içemem**, **içemez**. Compare **içmem** (I don’t drink) with **içemem** (I can’t drink): one extra **e** makes the difference.",
                example: { text: "Bu akşam gel**emem**.", translation: "I can’t come this evening." },
              },
            ],
          },
          words: [
            { word: "Evet", meaning: "yes" },
            { word: "lütfen", meaning: "please" },
            {
              word: "Çayı",
              meaning: "tea, as an object",
              parts: [
                { form: "çay", meaning: "tea" },
                { form: "-ı", meaning: "object ending" },
              ],
            },
            {
              word: "her zaman",
              meaning: "always",
              parts: [
                { form: "her", meaning: "every" },
                { form: "zaman", meaning: "time" },
              ],
            },
            { word: "sıcak", meaning: "hot" },
            {
              word: "içerim",
              meaning: "I drink",
              parts: [
                { form: "iç-", meaning: "verb stem: drink" },
                { form: "-er", meaning: "the tense for habits and general facts" },
                { form: "-im", meaning: "personal ending: I" },
              ],
            },
            { word: "Soğuk", meaning: "cold" },
            { word: "çay", meaning: "tea" },
            {
              word: "içemem",
              meaning: "I can’t drink",
              parts: [
                { form: "iç-", meaning: "verb stem: drink" },
                { form: "-eme", meaning: "can’t" },
                { form: "-m", meaning: "personal ending: I" },
              ],
            },
          ],
        },
        {
          speaker: "elif",
          text: "Ben **su** [alabilir miyim]? **Ekmek** de var mı?",
          translation: "May I have some water? Is there any bread too?",
          grammar: {
            level: "A2",
            note: "-(y)Abilir mi",
            pattern: true,
            points: [
              {
                title: "Asking politely: -(y)Abilir mI",
                build: "al- (get) + -abil (can) + -ir · mi + -yim (I)",
                explanation: "**-(y)Abil-** adds “can” or “may” to a verb, and with **mi** it makes a polite request. The personal ending goes on **mi**: **alabilir miyim?** (may I?), **alabilir misiniz?** (could you?). The **-bil** part never changes its vowel, so the question word here is always **mi**.",
                example: { text: "Pencereyi aç**abilir misiniz**?", translation: "Could you open the window?" },
              },
            ],
          },
          words: [
            { word: "Ben", meaning: "I" },
            { word: "su", meaning: "water" },
            {
              word: "alabilir miyim",
              meaning: "may I have",
              parts: [
                { form: "al-", meaning: "verb stem: get, take" },
                { form: "-abil", meaning: "can, may" },
                { form: "-ir", meaning: "the tense for habits and general facts" },
                { form: "mi", meaning: "makes a yes/no question" },
                { form: "-yim", meaning: "personal ending: I" },
              ],
            },
            { word: "Ekmek", meaning: "bread" },
            { word: "de", meaning: "too" },
            {
              word: "var mı",
              meaning: "is there",
              parts: [
                { form: "var", meaning: "there is" },
                { form: "mı", meaning: "makes a yes/no question" },
              ],
            },
          ],
        },
        {
          speaker: "ogretmen",
          text: "Ekmek **yok**, **özür dilerim**. Ama çay hazır [olunca] [**şunlardan**] **yiyebilirsiniz**.",
          translation: "There’s no bread, I’m sorry. But when the tea is ready, you can eat some of those.",
          grammar: {
            level: "A2",
            note: "-(y)IncA",
            pattern: true,
            points: [
              {
                title: "“When” or “once”: -(y)IncA",
                build: "ol- (become) + -unca (when)",
                explanation: "**-(y)IncA** links two events: once the first happens, the second follows. It shows no tense and no person, so you get those from the main verb at the end. After a vowel it starts with **y**: **başla-** → **başlayınca**.",
                example: { text: "Eve gel**ince** beni ara.", translation: "Call me when you get home." },
              },
              {
                title: "“From” and “some of”: -DAn",
                level: "A1",
                build: "şu (that) + -n- + -lar (plural) + -dan (from, of)",
                explanation: "**-DAn** shows where something comes from, like **okuldan** (from school), or the group you take a part of, as here. **sonra** needs it too: **dersten sonra** (after the lesson). **bu**, **şu** and **o** add an **n** before these endings: **bunu**, **şunlar**, **ondan**.",
                example: { text: "Ev**den** geliyorum.", translation: "I’m coming from home." },
              },
            ],
          },
          words: [
            { word: "Ekmek", meaning: "bread" },
            { word: "yok", meaning: "there isn’t" },
            {
              word: "özür dilerim",
              meaning: "I’m sorry",
              parts: [
                { form: "özür", meaning: "apology" },
                { form: "dile-", meaning: "verb stem: wish, ask for" },
                { form: "-r", meaning: "the tense for habits and general facts" },
                { form: "-im", meaning: "personal ending: I" },
              ],
            },
            { word: "Ama", meaning: "but" },
            { word: "çay", meaning: "tea" },
            { word: "hazır", meaning: "ready" },
            {
              word: "olunca",
              meaning: "when it is",
              parts: [
                { form: "ol-", meaning: "verb stem: be, become" },
                { form: "-unca", meaning: "when" },
              ],
            },
            {
              word: "şunlardan",
              meaning: "some of those",
              parts: [
                { form: "şu", meaning: "that" },
                { form: "-n-", meaning: "joins the ending" },
                { form: "-lar", meaning: "plural" },
                { form: "-dan", meaning: "from, some of" },
              ],
            },
            {
              word: "yiyebilirsiniz",
              meaning: "you can eat",
              parts: [
                { form: "ye-", meaning: "verb stem: eat" },
                { form: "-yebil", meaning: "can" },
                { form: "-ir", meaning: "the tense for habits and general facts" },
                { form: "-siniz", meaning: "personal ending: you, polite or plural" },
              ],
              note: "The e of ye- becomes i before y.",
            },
          ],
        },
        {
          speaker: "elif",
          text: "**Bunları** [yerken] çok **mutlu** oluyorum! **Kim** **yaptı**?",
          translation: "I feel so happy when I eat these! Who made them?",
          grammar: {
            level: "A2",
            note: "-(y)ken",
            pattern: true,
            points: [
              {
                title: "“While”: -(y)ken",
                build: "ye- (eat) + -r + -ken (while)",
                explanation: "**-ken** marks something that is going on while another thing happens. With verbs it follows a tense form, most often the **-(A/I)r** one: **çalışır** → **çalışırken**. Its vowel never changes. It also works on nouns and adjectives, with a **y** after a vowel: **öğrenciyken** (while a student).",
                example: { text: "Çalışır**ken** müzik dinlerim.", translation: "I listen to music while I work." },
              },
            ],
          },
          words: [
            {
              word: "Bunları",
              meaning: "these, as an object",
              parts: [
                { form: "bu", meaning: "this" },
                { form: "-n-", meaning: "joins the ending" },
                { form: "-lar", meaning: "plural" },
                { form: "-ı", meaning: "object ending" },
              ],
            },
            {
              word: "yerken",
              meaning: "while eating",
              parts: [
                { form: "ye-", meaning: "verb stem: eat" },
                { form: "-r", meaning: "the tense for habits and general facts" },
                { form: "-ken", meaning: "while" },
              ],
            },
            { word: "çok", meaning: "very" },
            { word: "mutlu", meaning: "happy" },
            {
              word: "oluyorum",
              meaning: "I become, I feel",
              parts: [
                { form: "ol-", meaning: "verb stem: be, become" },
                { form: "-uyor", meaning: "present tense" },
                { form: "-um", meaning: "personal ending: I" },
              ],
            },
            { word: "Kim", meaning: "who" },
            {
              word: "yaptı",
              meaning: "made",
              parts: [
                { form: "yap-", meaning: "verb stem: make, do" },
                { form: "-tı", meaning: "past tense" },
              ],
              note: "No personal ending means he, she or it.",
            },
          ],
        },
        {
          speaker: "ogretmen",
          text: "**Annem**. **Herkes** [annemin yaptığı] kurabiyeleri çok **sever**. Yusuf Bey, Türkçeyi **neden** öğreniyorsunuz?",
          translation: "My mum. Everyone loves the biscuits my mum makes. Yusuf Bey, why are you learning Turkish?",
          grammar: {
            level: "B1",
            note: "-DIğI",
            pattern: true,
            points: [
              {
                title: "“That someone makes”: -DIğI",
                build: "anne + -m (my) + -in (of) · yap- (make) + -tığ + -ı (her)",
                explanation: "**-DIğI** turns a whole sentence into a description that goes before the noun. The doer takes the “of” ending (**annemin**), and the verb takes a possessive ending that matches it (**yaptığı**). The same form is used for the present and the past; the context tells you which.",
                example: { text: "Oku**duğum** kitap çok güzel.", translation: "The book I’m reading is very good." },
              },
            ],
          },
          words: [
            {
              word: "Annem",
              meaning: "my mum",
              parts: [
                { form: "anne", meaning: "mum" },
                { form: "-m", meaning: "possessive ending: my" },
              ],
            },
            { word: "Herkes", meaning: "everyone" },
            {
              word: "annemin",
              meaning: "my mum’s",
              parts: [
                { form: "anne", meaning: "mum" },
                { form: "-m", meaning: "possessive ending: my" },
                { form: "-in", meaning: "owner ending: of" },
              ],
            },
            {
              word: "yaptığı",
              meaning: "that she makes",
              parts: [
                { form: "yap-", meaning: "verb stem: make, do" },
                { form: "-tık", meaning: "turns the verb into a “that …” or “which …” phrase" },
                { form: "-ı", meaning: "possessive ending: her" },
              ],
              note: "The final k of -tık softens to ğ before a vowel.",
            },
            {
              word: "kurabiyeleri",
              meaning: "biscuits, as an object",
              parts: [
                { form: "kurabiye", meaning: "biscuit" },
                { form: "-ler", meaning: "plural" },
                { form: "-i", meaning: "object ending" },
              ],
            },
            { word: "çok", meaning: "a lot" },
            {
              word: "sever",
              meaning: "loves",
              parts: [
                { form: "sev-", meaning: "verb stem: love, like" },
                { form: "-er", meaning: "the tense for habits and general facts" },
              ],
            },
            { word: "Bey", meaning: "Mr, after a man’s first name" },
            {
              word: "Türkçeyi",
              meaning: "Turkish, as an object",
              parts: [
                { form: "Türk", meaning: "Turk" },
                { form: "-çe", meaning: "makes the name of a language" },
                { form: "-yi", meaning: "object ending" },
              ],
            },
            {
              word: "neden",
              meaning: "why",
              parts: [
                { form: "ne", meaning: "what" },
                { form: "-den", meaning: "from" },
              ],
            },
            {
              word: "öğreniyorsunuz",
              meaning: "you are learning",
              parts: [
                { form: "öğren-", meaning: "verb stem: learn" },
                { form: "-iyor", meaning: "present tense" },
                { form: "-sunuz", meaning: "personal ending: you, polite or plural" },
              ],
            },
          ],
        },
        {
          speaker: "yusuf",
          text: "Elif’in [**babasıyla**] daha iyi [konuşabilmek **için**].",
          translation: "To be able to speak better with Elif’s father.",
          grammar: {
            level: "B1",
            note: "-mAk için",
            pattern: true,
            points: [
              {
                title: "“With”: -(y)lA",
                level: "A1",
                build: "baba (father) + -sı (her) + -yla (with)",
                explanation: "**-(y)lA** is the joined form of the word **ile**, and you can use either: **babasıyla** or **babası ile**. The **y** appears only after a vowel: **arabayla**, but **trenle**. Besides “with” a person, it shows what you use to do something: **kalemle** (with a pen).",
                example: { text: "Okula otobüs**le** gidiyorum.", translation: "I go to school by bus." },
              },
              {
                title: "Purpose: -mAk için",
                build: "konuş- (speak) + -abil (can) + -mek · için (for)",
                explanation: "**-mAk için** gives the goal of an action, like “in order to”. Use it when the same person does both actions. If the goal is about someone else, use **-mAsI için** instead. Here **-(y)Abil-** comes before **-mek**, so the goal is being able to do it.",
                example: { text: "Ekmek al**mak için** markete gittim.", translation: "I went to the shop to buy bread." },
              },
            ],
          },
          words: [
            {
              word: "Elif’in",
              meaning: "Elif’s",
              parts: [
                { form: "Elif", meaning: "a name" },
                { form: "-in", meaning: "owner ending: of" },
              ],
              note: "An apostrophe separates a name from its ending.",
            },
            {
              word: "babasıyla",
              meaning: "with her father",
              parts: [
                { form: "baba", meaning: "father" },
                { form: "-sı", meaning: "possessive ending: her" },
                { form: "-yla", meaning: "with" },
              ],
            },
            {
              word: "daha iyi",
              meaning: "better",
              parts: [
                { form: "daha", meaning: "more" },
                { form: "iyi", meaning: "good" },
              ],
            },
            {
              word: "konuşabilmek",
              meaning: "to be able to speak",
              parts: [
                { form: "konuş-", meaning: "verb stem: speak" },
                { form: "-abil", meaning: "can" },
                { form: "-mek", meaning: "to, the basic form of a verb" },
              ],
            },
            { word: "için", meaning: "for, in order to" },
          ],
        },
        {
          speaker: "elif",
          text: "Babam Yusuf’u çok [sevdiğini söylüyor], ama Yusuf bunu [anlamıyor]!",
          translation: "My dad says he loves Yusuf very much, but Yusuf doesn’t understand it!",
          grammar: {
            level: "B1",
            note: "-DIğInI söylemek",
            pattern: true,
            points: [
              {
                title: "Reporting what someone says: -DIğInI söylemek",
                build: "sev- (love) + -diğ + -i (his) + -ni (object) · söyle- (say) + -yor",
                explanation: "To report someone’s words, Turkish turns the sentence into a noun: the verb takes **-DIK**, a possessive ending for the person, and then the object ending. Compare **sevdiğimi** (that I love) with **sevdiğini** (that he or she loves). There is no separate word for “that”.",
                example: { text: "Ali hasta ol**duğunu söyledi**.", translation: "Ali said that he was ill." },
              },
              {
                title: "“Not” with verbs: -mA-",
                level: "A1",
                build: "anla- (understand) + -mı (not) + -yor (present)",
                explanation: "**-mA-** goes right after the verb stem, before the tense: **anlamadı**, **gelmeyecek**. Before **-yor** its vowel narrows: **anlamıyor**, **gelmiyor**, **okumuyor**, **görmüyor**. Nouns and adjectives use **değil** instead.",
                example: { text: "Et ye**mi**yorum.", translation: "I don’t eat meat." },
              },
            ],
          },
          words: [
            {
              word: "Babam",
              meaning: "my dad",
              parts: [
                { form: "baba", meaning: "father" },
                { form: "-m", meaning: "possessive ending: my" },
              ],
            },
            {
              word: "Yusuf’u",
              meaning: "Yusuf, as an object",
              parts: [
                { form: "Yusuf", meaning: "a name" },
                { form: "-u", meaning: "object ending" },
              ],
              note: "An apostrophe separates a name from its ending.",
            },
            { word: "çok", meaning: "very much" },
            {
              word: "sevdiğini",
              meaning: "that he loves",
              parts: [
                { form: "sev-", meaning: "verb stem: love, like" },
                { form: "-dik", meaning: "turns the verb into a “that …” or “which …” phrase" },
                { form: "-i", meaning: "possessive ending: his" },
                { form: "-ni", meaning: "object ending" },
              ],
              note: "The final k of -dik softens to ğ before a vowel.",
            },
            {
              word: "söylüyor",
              meaning: "says",
              parts: [
                { form: "söyle-", meaning: "verb stem: say" },
                { form: "-yor", meaning: "present tense" },
              ],
              note: "Before -yor, the final e of söyle- becomes ü.",
            },
            { word: "ama", meaning: "but" },
            {
              word: "bunu",
              meaning: "this, as an object",
              parts: [
                { form: "bu", meaning: "this" },
                { form: "-n-", meaning: "joins the ending" },
                { form: "-u", meaning: "object ending" },
              ],
            },
            {
              word: "anlamıyor",
              meaning: "doesn’t understand",
              parts: [
                { form: "anla-", meaning: "verb stem: understand" },
                { form: "-ma", meaning: "not" },
                { form: "-yor", meaning: "present tense" },
              ],
              note: "Before -yor, the a of -ma becomes ı.",
            },
          ],
        },
        {
          speaker: "ogretmen",
          text: "**Nasıl** yani? **Hangi** kelimeleri [bilmediğini biliyor] musunuz?",
          translation: "What do you mean? Do you know which words he doesn’t know?",
          grammar: {
            level: "B1",
            note: "-DIğInI bilmek",
            pattern: true,
            points: [
              {
                title: "A question inside a sentence: -DIğInI bilmek",
                build: "bil- (know) + -me (not) + -diğ + -i (his) + -ni (object) · bil- + -iyor",
                explanation: "A question word such as **hangi** can sit inside a **-DIK** clause. The whole clause then becomes the object of **bilmek**, so it takes the object ending. The negative **-mA-** comes right after the verb stem, before **-DIK**. The **musunuz** at the very end asks the main question.",
                example: { text: "Nerede otur**duğunu bilmiyorum**.", translation: "I don’t know where he lives." },
              },
            ],
          },
          words: [
            {
              word: "Nasıl yani",
              meaning: "what do you mean",
              parts: [
                { form: "nasıl", meaning: "how" },
                { form: "yani", meaning: "so, I mean" },
              ],
            },
            { word: "Hangi", meaning: "which" },
            {
              word: "kelimeleri",
              meaning: "words, as an object",
              parts: [
                { form: "kelime", meaning: "word" },
                { form: "-ler", meaning: "plural" },
                { form: "-i", meaning: "object ending" },
              ],
            },
            {
              word: "bilmediğini",
              meaning: "that he doesn’t know",
              parts: [
                { form: "bil-", meaning: "verb stem: know" },
                { form: "-me", meaning: "not" },
                { form: "-dik", meaning: "turns the verb into a “that …” or “which …” phrase" },
                { form: "-i", meaning: "possessive ending: his" },
                { form: "-ni", meaning: "object ending" },
              ],
              note: "The final k of -dik softens to ğ before a vowel.",
            },
            {
              word: "biliyor musunuz",
              meaning: "do you know",
              parts: [
                { form: "bil-", meaning: "verb stem: know" },
                { form: "-iyor", meaning: "present tense" },
                { form: "mu", meaning: "makes a yes/no question" },
                { form: "-sunuz", meaning: "personal ending: you, polite or plural" },
              ],
            },
          ],
        },
        {
          speaker: "elif",
          text: "Eskiden sabahları babama “**iyi akşamlar**” [diyordu]. Şimdi babam ona her gün sayı [saydırıyor]!",
          translation: "He used to say “good evening” to my dad in the mornings. Now my dad makes him count numbers every day!",
          grammar: {
            level: "B1",
            note: "-(I)yordu, -DIr",
            pattern: true,
            points: [
              {
                title: "“Used to” and “was doing”: -(I)yordu",
                build: "de- (say) + -yor + -du (past)",
                explanation: "**-(I)yor** plus the past ending describes something that was going on, or kept happening, in the past. Here **eskiden** (in the past) and **sabahları** (in the mornings) show that it was a habit. The verb **de-** is irregular: its **e** becomes **i** before **-yor**.",
                example: { text: "Sen aradığında uyu**yordum**.", translation: "I was sleeping when you called." },
              },
              {
                title: "Making someone do it: -DIr",
                build: "say- (count) + -dır (make) + -ıyor (present)",
                explanation: "**-DIr-** changes “do” into “make someone do” or “have something done”. The person who is made to do it takes the **-(y)A** ending: **ona**. Not every verb uses **-DIr-**: longer verbs ending in a vowel, **l** or **r** take **-t-** instead, as in **oku-** → **okut-**.",
                example: { text: "Saçımı kes**tirdim**.", translation: "I had my hair cut." },
              },
            ],
          },
          words: [
            {
              word: "Eskiden",
              meaning: "in the past",
              parts: [
                { form: "eski", meaning: "old" },
                { form: "-den", meaning: "from" },
              ],
            },
            {
              word: "sabahları",
              meaning: "in the mornings",
              parts: [
                { form: "sabah", meaning: "morning" },
                { form: "-ları", meaning: "on a time word: regularly" },
              ],
            },
            {
              word: "babama",
              meaning: "to my dad",
              parts: [
                { form: "baba", meaning: "father" },
                { form: "-m", meaning: "possessive ending: my" },
                { form: "-a", meaning: "direction ending: to" },
              ],
            },
            {
              word: "iyi akşamlar",
              meaning: "good evening",
              parts: [
                { form: "iyi", meaning: "good" },
                { form: "akşam", meaning: "evening" },
                { form: "-lar", meaning: "plural" },
              ],
            },
            {
              word: "diyordu",
              meaning: "he used to say",
              parts: [
                { form: "de-", meaning: "verb stem: say" },
                { form: "-yor", meaning: "going on or repeated" },
                { form: "-du", meaning: "past tense" },
              ],
              note: "Before -yor, the e of de- becomes i.",
            },
            { word: "Şimdi", meaning: "now" },
            {
              word: "babam",
              meaning: "my dad",
              parts: [
                { form: "baba", meaning: "father" },
                { form: "-m", meaning: "possessive ending: my" },
              ],
            },
            {
              word: "ona",
              meaning: "to him",
              parts: [
                { form: "o", meaning: "he, she, it" },
                { form: "-n-", meaning: "joins the ending" },
                { form: "-a", meaning: "direction ending: to" },
              ],
            },
            {
              word: "her gün",
              meaning: "every day",
              parts: [
                { form: "her", meaning: "every" },
                { form: "gün", meaning: "day" },
              ],
            },
            { word: "sayı", meaning: "number, numbers" },
            {
              word: "saydırıyor",
              meaning: "makes someone count",
              parts: [
                { form: "say-", meaning: "verb stem: count" },
                { form: "-dır", meaning: "make someone do it" },
                { form: "-ıyor", meaning: "present tense" },
              ],
            },
          ],
        },
        {
          speaker: "yusuf",
          text: "**Sıfır**, bir, iki, **üç**, **dört**, **beş**, **altı**, **yedi**, **sekiz**, **dokuz**, [**on**]! Ama ondan **sonra** çok **kötüyüm**.",
          translation: "Zero, one, two, three, four, five, six, seven, eight, nine, ten! But after ten I’m very bad.",
          grammar: {
            level: "A1",
            note: "numbers",
            points: [
              {
                title: "Numbers",
                build: "on (10) + bir (1) → on bir (11)",
                explanation: "Bigger numbers are built by putting smaller ones side by side, from big to small, with no “and”: **on bir** (11), **yirmi beş** (25), **yüz kırk iki** (142). After a number the noun stays singular: **üç gün**, not **üç günler**.",
                example: { text: "**Yirmi iki** yaşındayım.", translation: "I’m 22 years old." },
              },
            ],
          },
          words: [
            { word: "Sıfır", meaning: "zero" },
            { word: "bir", meaning: "one" },
            { word: "iki", meaning: "two" },
            { word: "üç", meaning: "three" },
            { word: "dört", meaning: "four" },
            { word: "beş", meaning: "five" },
            { word: "altı", meaning: "six" },
            { word: "yedi", meaning: "seven" },
            { word: "sekiz", meaning: "eight" },
            { word: "dokuz", meaning: "nine" },
            { word: "on", meaning: "ten" },
            { word: "Ama", meaning: "but" },
            {
              word: "ondan sonra",
              meaning: "after that",
              parts: [
                { form: "o", meaning: "that" },
                { form: "-n-", meaning: "joins the ending" },
                { form: "-dan", meaning: "from" },
                { form: "sonra", meaning: "after" },
              ],
            },
            { word: "çok", meaning: "very" },
            {
              word: "kötüyüm",
              meaning: "I’m bad",
              parts: [
                { form: "kötü", meaning: "bad" },
                { form: "-yüm", meaning: "personal ending: I" },
              ],
            },
          ],
        },
        {
          speaker: "ogretmen",
          text: "“Az biliyorum” [dediğiniz hâlde] çok iyi konuşuyorsunuz! Haftada **kaç** gün **gelebilirsiniz**?",
          translation: "You say “I know a little”, and yet you speak very well! How many days a week can you come?",
          grammar: {
            level: "B2",
            note: "-DIğI hâlde",
            pattern: true,
            points: [
              {
                title: "“Although”: -DIğI hâlde",
                build: "de- (say) + -diğ + -iniz (you) · hâlde",
                explanation: "**-DIK**, a possessive ending and **hâlde** mark something that makes the main statement surprising. The possessive ending shows the person: **dediğim hâlde** (although I say), **dediğiniz hâlde** (although you say). It closes the first half of the sentence, while English “although” opens it.",
                example: { text: "Yorgun ol**duğum hâlde** uyuyamadım.", translation: "Although I was tired, I couldn’t sleep." },
              },
            ],
          },
          words: [
            { word: "Az", meaning: "a little" },
            {
              word: "biliyorum",
              meaning: "I know",
              parts: [
                { form: "bil-", meaning: "verb stem: know" },
                { form: "-iyor", meaning: "present tense" },
                { form: "-um", meaning: "personal ending: I" },
              ],
            },
            {
              word: "dediğiniz hâlde",
              meaning: "although you say",
              parts: [
                { form: "de-", meaning: "verb stem: say" },
                { form: "-dik", meaning: "turns the verb into a “that …” or “which …” phrase" },
                { form: "-iniz", meaning: "possessive ending: your, polite or plural" },
                { form: "hâlde", meaning: "although" },
              ],
              note: "The final k of -dik softens to ğ before a vowel.",
            },
            {
              word: "çok iyi",
              meaning: "very well",
              parts: [
                { form: "çok", meaning: "very" },
                { form: "iyi", meaning: "good, well" },
              ],
            },
            {
              word: "konuşuyorsunuz",
              meaning: "you speak",
              parts: [
                { form: "konuş-", meaning: "verb stem: speak" },
                { form: "-uyor", meaning: "present tense" },
                { form: "-sunuz", meaning: "personal ending: you, polite or plural" },
              ],
            },
            {
              word: "Haftada",
              meaning: "per week",
              parts: [
                { form: "hafta", meaning: "week" },
                { form: "-da", meaning: "place ending, here: per" },
              ],
            },
            { word: "kaç", meaning: "how many" },
            { word: "gün", meaning: "day, days" },
            {
              word: "gelebilirsiniz",
              meaning: "you can come",
              parts: [
                { form: "gel-", meaning: "verb stem: come" },
                { form: "-ebil", meaning: "can" },
                { form: "-ir", meaning: "the tense for habits and general facts" },
                { form: "-siniz", meaning: "personal ending: you, polite or plural" },
              ],
            },
          ],
        },
        {
          speaker: "yusuf",
          text: "**İşimin** çok [olmasına rağmen] üç gün gelebilirim.",
          translation: "Even though I have a lot of work, I can come three days.",
          grammar: {
            level: "B2",
            note: "-mAsInA rağmen",
            pattern: true,
            points: [
              {
                title: "“Despite”: -mAsInA rağmen",
                build: "ol- (be) + -ma + -sı (its) + -na (to) · rağmen (despite)",
                explanation: "The word before **rağmen** always takes the **-(y)A** ending. To use a verb there, turn it into a noun with **-mA**, then add a possessive ending for the person and **-(n)A**. The meaning is close to **-DIğI hâlde**.",
                example: { text: "Hasta ol**masına rağmen** işe geldi.", translation: "He came to work despite being ill." },
              },
            ],
          },
          words: [
            {
              word: "İşimin",
              meaning: "of my work",
              parts: [
                { form: "iş", meaning: "work" },
                { form: "-im", meaning: "possessive ending: my" },
                { form: "-in", meaning: "owner ending: of" },
              ],
            },
            { word: "çok", meaning: "a lot" },
            {
              word: "olmasına rağmen",
              meaning: "despite being",
              parts: [
                { form: "ol-", meaning: "verb stem: be, become" },
                { form: "-ma", meaning: "turns the verb into a noun" },
                { form: "-sı", meaning: "possessive ending: its" },
                { form: "-na", meaning: "direction ending, needed by rağmen" },
                { form: "rağmen", meaning: "despite" },
              ],
            },
            { word: "üç", meaning: "three" },
            { word: "gün", meaning: "day, days" },
            {
              word: "gelebilirim",
              meaning: "I can come",
              parts: [
                { form: "gel-", meaning: "verb stem: come" },
                { form: "-ebil", meaning: "can" },
                { form: "-ir", meaning: "the tense for habits and general facts" },
                { form: "-im", meaning: "personal ending: I" },
              ],
            },
          ],
        },
        {
          speaker: "elif",
          text: "[Bence] evde **kendi** kendine [okumaktansa] [buraya] gelmesi daha iyi.",
          translation: "I think it’s better for him to come here than to read at home on his own.",
          grammar: {
            level: "B2",
            note: "-mAktAnsA",
            pattern: true,
            points: [
              {
                title: "Opinions and languages: -CA",
                level: "A2",
                build: "ben (I) + -ce (according to)",
                explanation: "On a word for a person, **-CA** gives that person’s view: **bence** (in my view), **sence** (in your view). On the name of a people it makes their language: **Türk** → **Türkçe**. It is **-ca** or **-ce**, and **-ça** or **-çe** after a hard consonant.",
                example: { text: "Sen**ce** bu renk güzel mi?", translation: "Do you think this colour is nice?" },
              },
              {
                title: "“Rather than”: -mAktAnsA",
                build: "oku- (read) + -mak + -tansa (rather than)",
                explanation: "**-mAktAnsA** goes on the option you like less, and the better option follows. The form is the same for every person. The second half often has **daha iyi** (better) or a suggestion.",
                example: { text: "Evde otur**maktansa** yürüyüşe çıkalım.", translation: "Let’s go for a walk rather than sit at home." },
              },
              {
                title: "Going somewhere: -(y)A",
                level: "A1",
                build: "bura (this place) + -ya (to)",
                explanation: "Verbs of movement such as **gelmek** (come) and **gitmek** (go) need **-(y)A** on the place you move to. English says “here” with or without movement, but Turkish changes the ending: **burada yaşıyorum** (I live here), **buraya gel** (come here).",
                example: { text: "Yarın Ankara’**ya** gidiyoruz.", translation: "We’re going to Ankara tomorrow." },
              },
            ],
          },
          words: [
            {
              word: "Bence",
              meaning: "in my view",
              parts: [
                { form: "ben", meaning: "I" },
                { form: "-ce", meaning: "in the view of" },
              ],
            },
            {
              word: "evde",
              meaning: "at home",
              parts: [
                { form: "ev", meaning: "home, house" },
                { form: "-de", meaning: "place ending: in, at" },
              ],
            },
            {
              word: "kendi kendine",
              meaning: "on his own",
              parts: [
                { form: "kendi", meaning: "self" },
                { form: "kendi", meaning: "self" },
                { form: "-n-", meaning: "joins the ending" },
                { form: "-e", meaning: "direction ending: to" },
              ],
            },
            {
              word: "okumaktansa",
              meaning: "rather than reading",
              parts: [
                { form: "oku-", meaning: "verb stem: read" },
                { form: "-mak", meaning: "to, the basic form of a verb" },
                { form: "-tansa", meaning: "rather than" },
              ],
            },
            {
              word: "buraya",
              meaning: "to here",
              parts: [
                { form: "bura", meaning: "this place" },
                { form: "-ya", meaning: "direction ending: to" },
              ],
            },
            {
              word: "gelmesi",
              meaning: "his coming",
              parts: [
                { form: "gel-", meaning: "verb stem: come" },
                { form: "-me", meaning: "turns the verb into a noun" },
                { form: "-si", meaning: "possessive ending: his" },
              ],
            },
            {
              word: "daha iyi",
              meaning: "better",
              parts: [
                { form: "daha", meaning: "more" },
                { form: "iyi", meaning: "good" },
              ],
            },
          ],
        },
        {
          speaker: "ogretmen",
          text: "Size **şu** kitabı da [**vereyim**]. Her gün [okuduğunuz sürece] Türkçeniz daha güzel **olur**.",
          translation: "Let me give you that book too. As long as you read every day, your Turkish will get better.",
          grammar: {
            level: "B2",
            note: "-(y)AyIm, -DIğI sürece",
            pattern: true,
            points: [
              {
                title: "Offering: -(y)AyIm",
                build: "ver- (give) + -eyim (let me)",
                explanation: "**-(y)AyIm** is an offer or a decision about yourself, and it already includes “I”. With **mi** or **mı** it asks what the other person wants: **Vereyim mi?** (Shall I give it?). It is the “I” partner of **-(y)AlIm** (let’s).",
                example: { text: "Kapıyı ben aç**ayım**.", translation: "Let me open the door." },
              },
              {
                title: "“As long as”: -DIğI sürece",
                build: "oku- (read) + -duğ + -unuz (you) · sürece",
                explanation: "**-DIK**, a possessive ending and **sürece** set a condition that has to stay true. The possessive ending shows the person: **okuduğum sürece** (as long as I read), **okuduğunuz sürece** (as long as you read). The main verb is often in the **-(A/I)r** tense, like **olur** here.",
                example: { text: "Yanımda ol**duğun sürece** korkmam.", translation: "I’m not afraid as long as you’re with me." },
              },
            ],
          },
          words: [
            {
              word: "Size",
              meaning: "to you",
              parts: [
                { form: "siz", meaning: "you, polite or plural" },
                { form: "-e", meaning: "direction ending: to" },
              ],
            },
            { word: "şu", meaning: "that" },
            {
              word: "kitabı",
              meaning: "the book, as an object",
              parts: [
                { form: "kitap", meaning: "book" },
                { form: "-ı", meaning: "object ending" },
              ],
              note: "The p of kitap softens to b before a vowel.",
            },
            { word: "da", meaning: "too" },
            {
              word: "vereyim",
              meaning: "let me give",
              parts: [
                { form: "ver-", meaning: "verb stem: give" },
                { form: "-eyim", meaning: "let me" },
              ],
            },
            {
              word: "Her gün",
              meaning: "every day",
              parts: [
                { form: "her", meaning: "every" },
                { form: "gün", meaning: "day" },
              ],
            },
            {
              word: "okuduğunuz sürece",
              meaning: "as long as you read",
              parts: [
                { form: "oku-", meaning: "verb stem: read" },
                { form: "-duk", meaning: "turns the verb into a “that …” or “which …” phrase" },
                { form: "-unuz", meaning: "possessive ending: your, polite or plural" },
                { form: "sürece", meaning: "as long as" },
              ],
              note: "The final k of -duk softens to ğ before a vowel.",
            },
            {
              word: "Türkçeniz",
              meaning: "your Turkish",
              parts: [
                { form: "Türk", meaning: "Turk" },
                { form: "-çe", meaning: "makes the name of a language" },
                { form: "-niz", meaning: "possessive ending: your, polite or plural" },
              ],
            },
            {
              word: "daha güzel",
              meaning: "nicer, better",
              parts: [
                { form: "daha", meaning: "more" },
                { form: "güzel", meaning: "nice, beautiful" },
              ],
            },
            {
              word: "olur",
              meaning: "becomes",
              parts: [
                { form: "ol-", meaning: "verb stem: be, become" },
                { form: "-ur", meaning: "the tense for habits and general facts" },
              ],
            },
          ],
        },
        {
          speaker: "yusuf",
          text: "Buraya bir yıl önce [gelseydim], şimdi Türkçe bir kitap [**yazıyor** olurdum]!",
          translation: "If I had come here a year ago, I’d be writing a book in Turkish now!",
          grammar: {
            level: "B2",
            note: "-sAydI, -(I)yor olurdu",
            pattern: true,
            points: [
              {
                title: "An unreal past: -sAydI",
                build: "gel- (come) + -se (if) + -ydi (past) + -m (I)",
                explanation: "**-sAydI** is for a condition that did not come true: Yusuf did not come a year ago. It joins **-sA** (if) and the past **-(y)DI**. The result usually takes **-(A/I)rdI**, which means “would” or “would have”.",
                example: { text: "Vaktim ol**saydı** gelirdim.", translation: "If I’d had time, I would have come." },
              },
              {
                title: "“Would be doing”: -(I)yor olurdu",
                build: "yaz- (write) + -ıyor · ol- (be) + -ur + -du + -m (I)",
                explanation: "This describes an action that would be in progress if things were different. **-(I)yor** shows the ongoing action and **olurdu** adds “would be”. Only **olmak** takes the personal ending.",
                example: { text: "Tatil olsaydı şimdi yüz**üyor olurduk**.", translation: "If it were a holiday, we’d be swimming now." },
              },
            ],
          },
          words: [
            {
              word: "Buraya",
              meaning: "to here",
              parts: [
                { form: "bura", meaning: "this place" },
                { form: "-ya", meaning: "direction ending: to" },
              ],
            },
            {
              word: "bir yıl önce",
              meaning: "a year ago",
              parts: [
                { form: "bir", meaning: "a, one" },
                { form: "yıl", meaning: "year" },
                { form: "önce", meaning: "ago, before" },
              ],
            },
            {
              word: "gelseydim",
              meaning: "if I had come",
              parts: [
                { form: "gel-", meaning: "verb stem: come" },
                { form: "-se", meaning: "if" },
                { form: "-ydi", meaning: "past tense" },
                { form: "-m", meaning: "personal ending: I" },
              ],
            },
            { word: "şimdi", meaning: "now" },
            {
              word: "Türkçe",
              meaning: "Turkish, in Turkish",
              parts: [
                { form: "Türk", meaning: "Turk" },
                { form: "-çe", meaning: "makes the name of a language" },
              ],
            },
            { word: "bir", meaning: "a, one" },
            { word: "kitap", meaning: "book" },
            {
              word: "yazıyor olurdum",
              meaning: "I would be writing",
              parts: [
                { form: "yaz-", meaning: "verb stem: write" },
                { form: "-ıyor", meaning: "going on now" },
                { form: "ol-", meaning: "verb stem: be" },
                { form: "-ur", meaning: "together with -du: would" },
                { form: "-du", meaning: "past tense" },
                { form: "-m", meaning: "personal ending: I" },
              ],
            },
          ],
        },
        {
          speaker: "ogretmen",
          text: "Arkadaşlarınız [varsa] **onlar** da [gelsin]. Ama burada sadece Türkçe [konuşulur]! **Yarın** başlayalım mı?",
          translation: "If you have friends, let them come too. But only Turkish is spoken here! Shall we start tomorrow?",
          grammar: {
            level: "B1",
            note: "-sA, -sIn, -(I)l",
            pattern: true,
            points: [
              {
                title: "“If”: -(y)sA",
                build: "var (there is) + -sa (if)",
                explanation: "**-(y)sA** makes a condition that may well be true. It goes at the end of the word, after any tense ending: **gelirse** (if he or she comes). After a vowel it starts with **y**: **hastaysa** (if he or she is ill).",
                example: { text: "Vaktin var**sa** kahve içelim.", translation: "If you have time, let’s have a coffee." },
              },
              {
                title: "“Let them”: -sIn",
                build: "gel- (come) + -sin (let him, her or them)",
                explanation: "**-sIn** is a wish or an instruction about someone you are not speaking to. For several people you can say **gelsin** or **gelsinler**. Don’t mix it up with the personal ending **-sIn** (you are): this one goes straight on the verb stem.",
                example: { text: "Ali biraz bekle**sin**.", translation: "Let Ali wait a bit." },
              },
              {
                title: "Passive: -(I)l",
                build: "konuş- (speak) + -ul (passive) + -ur",
                explanation: "The passive leaves out who does the action. With the **-(A/I)r** tense it often states a rule or a custom, as here. Most verbs take **-(I)l**. After a vowel it is **-n** (**okunur**), and after **l** it is **-(I)n** (**alınır**).",
                example: { text: "Burada sigara iç**il**mez.", translation: "No smoking here." },
              },
            ],
          },
          words: [
            {
              word: "Arkadaşlarınız",
              meaning: "your friends",
              parts: [
                { form: "arkadaş", meaning: "friend" },
                { form: "-lar", meaning: "plural" },
                { form: "-ınız", meaning: "possessive ending: your, polite or plural" },
              ],
            },
            {
              word: "varsa",
              meaning: "if there are",
              parts: [
                { form: "var", meaning: "there is, there are" },
                { form: "-sa", meaning: "if" },
              ],
            },
            {
              word: "onlar",
              meaning: "they",
              parts: [
                { form: "o", meaning: "he, she, it" },
                { form: "-n-", meaning: "joins the ending" },
                { form: "-lar", meaning: "plural" },
              ],
            },
            { word: "da", meaning: "too" },
            {
              word: "gelsin",
              meaning: "let them come",
              parts: [
                { form: "gel-", meaning: "verb stem: come" },
                { form: "-sin", meaning: "let him, her or them" },
              ],
            },
            { word: "Ama", meaning: "but" },
            {
              word: "burada",
              meaning: "here",
              parts: [
                { form: "bura", meaning: "this place" },
                { form: "-da", meaning: "place ending: in, at" },
              ],
            },
            { word: "sadece", meaning: "only" },
            {
              word: "Türkçe",
              meaning: "Turkish, the language",
              parts: [
                { form: "Türk", meaning: "Turk" },
                { form: "-çe", meaning: "makes the name of a language" },
              ],
            },
            {
              word: "konuşulur",
              meaning: "is spoken",
              parts: [
                { form: "konuş-", meaning: "verb stem: speak" },
                { form: "-ul", meaning: "passive: is done" },
                { form: "-ur", meaning: "the tense for habits and general facts" },
              ],
            },
            { word: "Yarın", meaning: "tomorrow" },
            {
              word: "başlayalım mı",
              meaning: "shall we start",
              parts: [
                { form: "başla-", meaning: "verb stem: start" },
                { form: "-yalım", meaning: "let’s" },
                { form: "mı", meaning: "makes a yes/no question" },
              ],
            },
          ],
        },
        {
          speaker: "elif",
          text: "Yarın **biz** [**gidip**] yeni **evimize** bakacağız. Ev [ne **büyük** ne de **küçük**], ama orada çok mutlu [olacağımıza inanıyorum].",
          translation: "Tomorrow we’re going to go and look at our new home. It’s neither big nor small, but I believe we’ll be very happy there.",
          grammar: {
            level: "B2",
            note: "-(y)Ip, ne… ne de, -(y)AcAğInA",
            pattern: true,
            points: [
              {
                title: "Linking two actions: -(y)Ip",
                build: "git- (go) + -ip (and)",
                explanation: "**-(y)Ip** links two actions, usually by the same person. It replaces the tense and personal ending of the first verb, so you only hear them on the last one: **gidip bakacağız** = **gideceğiz ve bakacağız**. The **t** of **git-** softens to **d** before a vowel.",
                example: { text: "Eve gid**ip** yemek yaptım.", translation: "I went home and cooked." },
              },
              {
                title: "“Neither … nor”: ne … ne de",
                build: "ne + büyük (big) · ne de + küçük (small)",
                explanation: "Put **ne** before the first word and **ne de** before the second. This is already negative, so the verb normally stays positive, and you don’t add **değil**.",
                example: { text: "**Ne** çay **ne de** kahve içerim.", translation: "I drink neither tea nor coffee." },
              },
              {
                title: "Believing what will happen: -(y)AcAğInA inanmak",
                build: "ol- (be) + -acağ (future) + -ımız (our) + -a (to) · inan- (believe) + -ıyor + -um (I)",
                explanation: "This is the future partner of the **-DIK** clause: **-(y)AcAk** plus a possessive ending for the person. The last ending depends on the main verb. **İnanmak** needs **-(y)A**, so you get **olacağımıza**. **Bilmek** would need the object ending: **olacağımızı**.",
                example: { text: "Sınavı geç**eceğine inanıyorum**.", translation: "I believe you’ll pass the exam." },
              },
            ],
          },
          words: [
            { word: "Yarın", meaning: "tomorrow" },
            { word: "biz", meaning: "we" },
            {
              word: "gidip",
              meaning: "go and",
              parts: [
                { form: "git-", meaning: "verb stem: go" },
                { form: "-ip", meaning: "and" },
              ],
              note: "The t of git- softens to d before a vowel.",
            },
            { word: "yeni", meaning: "new" },
            {
              word: "evimize",
              meaning: "to our home",
              parts: [
                { form: "ev", meaning: "home, house" },
                { form: "-imiz", meaning: "possessive ending: our" },
                { form: "-e", meaning: "direction ending: to" },
              ],
              note: "Bakmak (to look at) needs this ending.",
            },
            {
              word: "bakacağız",
              meaning: "we will look",
              parts: [
                { form: "bak-", meaning: "verb stem: look" },
                { form: "-acak", meaning: "future" },
                { form: "-ız", meaning: "personal ending: we" },
              ],
              note: "The final k of -acak softens to ğ before a vowel.",
            },
            { word: "Ev", meaning: "home, house" },
            {
              word: "ne büyük ne de küçük",
              meaning: "neither big nor small",
              parts: [
                { form: "ne", meaning: "neither" },
                { form: "büyük", meaning: "big" },
                { form: "ne de", meaning: "nor" },
                { form: "küçük", meaning: "small" },
              ],
            },
            { word: "ama", meaning: "but" },
            {
              word: "orada",
              meaning: "there",
              parts: [
                { form: "ora", meaning: "that place" },
                { form: "-da", meaning: "place ending: in, at" },
              ],
            },
            { word: "çok", meaning: "very" },
            { word: "mutlu", meaning: "happy" },
            {
              word: "olacağımıza",
              meaning: "that we will be",
              parts: [
                { form: "ol-", meaning: "verb stem: be, become" },
                { form: "-acak", meaning: "future" },
                { form: "-ımız", meaning: "possessive ending: our" },
                { form: "-a", meaning: "direction ending, needed by inanmak" },
              ],
              note: "The final k of -acak softens to ğ before a vowel.",
            },
            {
              word: "inanıyorum",
              meaning: "I believe",
              parts: [
                { form: "inan-", meaning: "verb stem: believe" },
                { form: "-ıyor", meaning: "present tense" },
                { form: "-um", meaning: "personal ending: I" },
              ],
            },
          ],
        },
        {
          speaker: "yusuf",
          text: "**Sen** **ve** ben beraber [olduktan sonra] her ev güzel!",
          translation: "As long as you and I are together, every home is beautiful!",
          grammar: {
            level: "B2",
            note: "-DIktAn sonra",
            pattern: true,
            points: [
              {
                title: "“After”: -DIktAn sonra",
                build: "ol- (be) + -duktan · sonra (after)",
                explanation: "**-DIktAn sonra** normally means “after doing”, and the form is the same for every person. With **olmak** it can also set the one condition that matters: once that is true, the rest is unimportant. That is how Yusuf uses it here.",
                example: { text: "Yemek ye**dikten sonra** yürüdük.", translation: "We went for a walk after eating." },
              },
            ],
          },
          words: [
            { word: "Sen", meaning: "you" },
            { word: "ve", meaning: "and" },
            { word: "ben", meaning: "I" },
            { word: "beraber", meaning: "together" },
            {
              word: "olduktan sonra",
              meaning: "after being, once we are",
              parts: [
                { form: "ol-", meaning: "verb stem: be, become" },
                { form: "-duktan", meaning: "used with sonra: after doing" },
                { form: "sonra", meaning: "after" },
              ],
            },
            { word: "her", meaning: "every" },
            { word: "ev", meaning: "home, house" },
            { word: "güzel", meaning: "nice, beautiful" },
          ],
        },
        {
          speaker: "ogretmen",
          text: "**Tamam**, pazartesi [görüşmek üzere]!",
          translation: "All right, see you on Monday!",
          grammar: {
            level: "B2",
            note: "-mAk üzere",
            pattern: true,
            points: [
              {
                title: "-mAk üzere",
                build: "görüş- (see each other) + -mek · üzere",
                explanation: "**-mAk üzere** has more than one use. In a goodbye it points to the next meeting. After a verb it often means “about to”, and then it can take a personal ending: **çıkmak üzereyim** (I’m about to leave). In formal language it can also show a purpose.",
                example: { text: "Film başla**mak üzere**.", translation: "The film is about to start." },
              },
            ],
          },
          words: [
            { word: "Tamam", meaning: "OK, all right" },
            { word: "pazartesi", meaning: "Monday, on Monday" },
            {
              word: "görüşmek üzere",
              meaning: "see you",
              parts: [
                { form: "görüş-", meaning: "verb stem: see each other" },
                { form: "-mek", meaning: "to, the basic form of a verb" },
                { form: "üzere", meaning: "with the aim of" },
              ],
            },
          ],
        },
        {
          speaker: "yusuf",
          text: "[**Hoşça kal**], hocam!",
          translation: "Bye, teacher!",
          grammar: {
            level: "A1",
            note: "goodbyes",
            points: [
              {
                title: "Informal and polite commands",
                build: "hoşça (pleasantly) · kal- (stay)",
                explanation: "**Kal** is the bare verb stem, which is the command for one person you know well. For a teacher, a stranger or several people, add **-(y)In**: **hoşça kalın**. The person leaving says **hoşça kal**, and the person staying can answer **güle güle**.",
                example: { text: "Lütfen otur**un**.", translation: "Please sit down." },
              },
            ],
          },
          words: [
            {
              word: "Hoşça kal",
              meaning: "goodbye",
              parts: [
                { form: "hoş", meaning: "pleasant" },
                { form: "-ça", meaning: "makes “-ly”: pleasantly" },
                { form: "kal-", meaning: "verb stem: stay" },
              ],
            },
            {
              word: "hocam",
              meaning: "my teacher",
              parts: [
                { form: "hoca", meaning: "teacher" },
                { form: "-m", meaning: "possessive ending: my" },
              ],
              note: "A respectful way to speak to a teacher.",
            },
          ],
        },
        {
          speaker: "elif",
          text: "Yusuf, öğretmene “hoşça kalın” [demen gerekiyor]!",
          translation: "Yusuf, you need to say “hoşça kalın” to a teacher!",
          grammar: {
            level: "B1",
            note: "-mAsI gerekmek",
            pattern: true,
            points: [
              {
                title: "“Need to”: -mAsI gerekmek",
                build: "de- (say) + -me + -n (your) · gerek- (be necessary) + -iyor",
                explanation: "The verb becomes a noun with **-mA** and takes a possessive ending for the person: **demem** (I), **demen** (you), **demesi** (he or she). **Gerekmek** itself never changes for the person, because the noun is its subject.",
                example: { text: "Erken kalk**mam gerekiyor**.", translation: "I need to get up early." },
              },
            ],
          },
          words: [
            {
              word: "öğretmene",
              meaning: "to a teacher",
              parts: [
                { form: "öğretmen", meaning: "teacher" },
                { form: "-e", meaning: "direction ending: to" },
              ],
            },
            {
              word: "hoşça kalın",
              meaning: "goodbye, polite or plural",
              parts: [
                { form: "hoş", meaning: "pleasant" },
                { form: "-ça", meaning: "makes “-ly”: pleasantly" },
                { form: "kal-", meaning: "verb stem: stay" },
                { form: "-ın", meaning: "polite or plural command" },
              ],
            },
            {
              word: "demen",
              meaning: "your saying",
              parts: [
                { form: "de-", meaning: "verb stem: say" },
                { form: "-me", meaning: "turns the verb into a noun" },
                { form: "-n", meaning: "possessive ending: your" },
              ],
            },
            {
              word: "gerekiyor",
              meaning: "is necessary",
              parts: [
                { form: "gerek-", meaning: "verb stem: be necessary" },
                { form: "-iyor", meaning: "present tense" },
              ],
            },
          ],
        },
        {
          speaker: "ogretmen",
          text: "[Önemli] değil. Hata [yapan] öğrenci, öğrenen [öğrencidir]! **Güle güle**!",
          translation: "It doesn’t matter. A student who makes mistakes is a student who learns! Goodbye!",
          grammar: {
            level: "B1",
            note: "-(y)An, -DIr",
            pattern: true,
            points: [
              {
                title: "“With” and “without”: -lI, -sIz",
                level: "A2",
                build: "önem (importance) + -li (with)",
                explanation: "**-lI** makes an adjective for something that has the thing named, and **-sIz** for something that lacks it: **önemli** (important), **önemsiz** (unimportant). It is spelled like the **-lI** in **İstanbullu**, where it means “from”.",
                example: { text: "Süt**lü** kahve, lütfen.", translation: "Coffee with milk, please." },
              },
              {
                title: "“Who does”: -(y)An",
                build: "yap- (make) + -an (who)",
                explanation: "**-(y)An** turns a verb into a description that goes before the noun. Use it when the noun does the action itself: **öğrenen öğrenci**. When someone else does the action, use **-DIğI** instead: **annemin yaptığı kurabiyeler**.",
                example: { text: "Kapıda bekle**yen** adam kim?", translation: "Who is the man waiting at the door?" },
              },
              {
                title: "Stating a general truth: -DIr",
                build: "öğrenci (student) + -dir (is)",
                explanation: "**-DIr** on a noun or adjective makes a sentence sound like a definition or a general truth, so you meet it in sayings and formal writing. In everyday speech you normally leave it out. It is not the **-DIr-** in **saydırıyor**, which goes on verb stems.",
                example: { text: "Su hayat**tır**.", translation: "Water is life." },
              },
            ],
          },
          words: [
            {
              word: "Önemli değil",
              meaning: "it doesn’t matter",
              parts: [
                { form: "önem", meaning: "importance" },
                { form: "-li", meaning: "with, having" },
                { form: "değil", meaning: "not" },
              ],
            },
            { word: "Hata", meaning: "mistake" },
            {
              word: "yapan",
              meaning: "who makes",
              parts: [
                { form: "yap-", meaning: "verb stem: make, do" },
                { form: "-an", meaning: "who, that" },
              ],
            },
            { word: "öğrenci", meaning: "student" },
            {
              word: "öğrenen",
              meaning: "who learns",
              parts: [
                { form: "öğren-", meaning: "verb stem: learn" },
                { form: "-en", meaning: "who, that" },
              ],
            },
            {
              word: "öğrencidir",
              meaning: "is a student",
              parts: [
                { form: "öğrenci", meaning: "student" },
                { form: "-dir", meaning: "is, for a general truth" },
              ],
            },
            {
              word: "Güle güle",
              meaning: "goodbye, said by the person who stays",
              parts: [
                { form: "gül-", meaning: "verb stem: laugh, smile" },
                { form: "-e", meaning: "while doing" },
              ],
              note: "Said twice, it literally means “smiling, smiling”.",
            },
          ],
        },
      ],
    },
  ],
};

export default lesson;
