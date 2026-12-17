import type { TextCategory, Difficulty, Language, TestMode } from "@/lib/types";

type TextEntry = {
  id: string;
  category: TextCategory;
  difficulty: Difficulty;
  language: Language;
  text: string;
};

const englishTexts: TextEntry[] = [
  // Common Words - Beginner
  { id: "en-cw-b-1", category: "common-words", difficulty: "beginner", language: "en", text: "the cat sat on the mat" },
  { id: "en-cw-b-2", category: "common-words", difficulty: "beginner", language: "en", text: "a big red ball and a small blue car" },
  { id: "en-cw-b-3", category: "common-words", difficulty: "beginner", language: "en", text: "he likes to eat apples and oranges" },
  { id: "en-cw-b-4", category: "common-words", difficulty: "beginner", language: "en", text: "she has a new pen and a notebook" },
  { id: "en-cw-b-5", category: "common-words", difficulty: "beginner", language: "en", text: "the sun is bright in the sky" },
  { id: "en-cw-b-6", category: "common-words", difficulty: "beginner", language: "en", text: "we go to school every day" },
  { id: "en-cw-b-7", category: "common-words", difficulty: "beginner", language: "en", text: "my dog likes to run in the park" },
  { id: "en-cw-b-8", category: "common-words", difficulty: "beginner", language: "en", text: "they play soccer in the field" },
  { id: "en-cw-b-9", category: "common-words", difficulty: "beginner", language: "en", text: "I drink water when I am thirsty" },
  { id: "en-cw-b-10", category: "common-words", difficulty: "beginner", language: "en", text: "the book is on the table" },
  { id: "en-cw-e-1", category: "common-words", difficulty: "easy", language: "en", text: "hello world this is a simple typing test for beginners" },
  { id: "en-cw-e-2", category: "common-words", difficulty: "easy", language: "en", text: "quick brown fox jumps over the lazy dog near the river" },
  { id: "en-cw-e-3", category: "common-words", difficulty: "easy", language: "en", text: "pack my box with five dozen liquor jugs for the party" },
  { id: "en-cw-e-4", category: "common-words", difficulty: "easy", language: "en", text: "the quick brown animal jumps high over the sleeping dog today" },
  { id: "en-cw-e-5", category: "common-words", difficulty: "easy", language: "en", text: "sphinx of black quartz judge my vow during the silent night" },
  { id: "en-cw-e-6", category: "common-words", difficulty: "easy", language: "en", text: "amazingly few discotheques provide jukeboxes for midnight dancing" },
  { id: "en-cw-e-7", category: "common-words", difficulty: "easy", language: "en", text: "the five boxing wizards jump quickly over the brown fence" },
  { id: "en-cw-e-8", category: "common-words", difficulty: "easy", language: "en", text: "how vexingly quick daft zebras jump over the lazy brown dog" },
  { id: "en-cw-e-9", category: "common-words", difficulty: "easy", language: "en", text: "jived fox nymph grabs quick waltz during the summer festival" },
  { id: "en-cw-e-10", category: "common-words", difficulty: "easy", language: "en", text: "glib jocks quiz nymph to vex dwarf during the winter season" },
  { id: "en-cw-i-1", category: "common-words", difficulty: "intermediate", language: "en", text: "the experience of learning something new is always exciting and rewarding at the same time" },
  { id: "en-cw-i-2", category: "common-words", difficulty: "intermediate", language: "en", text: "technology has changed the way we communicate with each other around the world today" },
  { id: "en-cw-i-3", category: "common-words", difficulty: "intermediate", language: "en", text: "people who read books every day tend to have better vocabulary and understanding of life" },
  { id: "en-cw-i-4", category: "common-words", difficulty: "intermediate", language: "en", text: "the weather outside is getting colder as winter approaches the northern hemisphere quickly" },
  { id: "en-cw-i-5", category: "common-words", difficulty: "intermediate", language: "en", text: "success in life comes from hard work dedication and never giving up on your dreams" },
  { id: "en-cw-a-1", category: "common-words", difficulty: "advanced", language: "en", text: "juxtaposition of seemingly unrelated concepts often leads to innovative breakthroughs in scientific research" },
  { id: "en-cw-a-2", category: "common-words", difficulty: "advanced", language: "en", text: "entrepreneurship requires taking calculated risks while maintaining a long-term vision for growth" },
  { id: "en-cw-a-3", category: "common-words", difficulty: "advanced", language: "en", text: "photosynthesis is the process by which plants convert sunlight into chemical energy for survival" },
  { id: "en-cw-a-4", category: "common-words", difficulty: "advanced", language: "en", text: "consternation arose among the committee members regarding the proposed policy changes" },
  { id: "en-cw-a-5", category: "common-words", difficulty: "advanced", language: "en", text: "onomatopoeia refers to words that phonetically imitate the sounds they describe or represent" },
  { id: "en-cw-p-1", category: "common-words", difficulty: "professional", language: "en", text: "idiosyncrasies in human behavior often defy conventional wisdom and require careful psychological analysis" },
  { id: "en-cw-p-2", category: "common-words", difficulty: "professional", language: "en", text: "paradigm shifts in scientific thinking occur when accumulating anomalies challenge established theoretical frameworks" },
  { id: "en-cw-p-3", category: "common-words", difficulty: "professional", language: "en", text: "epistemological questions about the nature of knowledge have puzzled philosophers for millennia" },
  { id: "en-cw-p-4", category: "common-words", difficulty: "professional", language: "en", text: "hemoglobin molecules transport oxygen throughout the human body via the circulatory system efficiently" },
  { id: "en-cw-p-5", category: "common-words", difficulty: "professional", language: "en", text: "electroencephalography measures electrical activity in the brain using sensors placed on the scalp" },

  // Sentences
  { id: "en-s-b-1", category: "sentences", difficulty: "beginner", language: "en", text: "I love coffee in the morning." },
  { id: "en-s-b-2", category: "sentences", difficulty: "beginner", language: "en", text: "The dog runs fast." },
  { id: "en-s-b-3", category: "sentences", difficulty: "beginner", language: "en", text: "She is a good student." },
  { id: "en-s-b-4", category: "sentences", difficulty: "beginner", language: "en", text: "We play tennis on weekends." },
  { id: "en-s-b-5", category: "sentences", difficulty: "beginner", language: "en", text: "The sky is blue today." },
  { id: "en-s-e-1", category: "sentences", difficulty: "easy", language: "en", text: "The quick brown fox jumps over the lazy dog." },
  { id: "en-s-e-2", category: "sentences", difficulty: "easy", language: "en", text: "She sells seashells by the seashore every summer." },
  { id: "en-s-e-3", category: "sentences", difficulty: "easy", language: "en", text: "Peter Piper picked a peck of pickled peppers last week." },
  { id: "en-s-e-4", category: "sentences", difficulty: "easy", language: "en", text: "How much wood would a woodchuck chuck if a woodchuck could chuck wood?" },
  { id: "en-s-e-5", category: "sentences", difficulty: "easy", language: "en", text: "The early bird catches the worm every single morning." },
  { id: "en-s-i-1", category: "sentences", difficulty: "intermediate", language: "en", text: "Technology continues to evolve at an unprecedented pace, transforming how we live and work every day." },
  { id: "en-s-i-2", category: "sentences", difficulty: "intermediate", language: "en", text: "Learning a new language opens doors to different cultures and opportunities around the world." },
  { id: "en-s-i-3", category: "sentences", difficulty: "intermediate", language: "en", text: "Regular exercise improves physical health and mental well-being for people of all ages." },
  { id: "en-s-i-4", category: "sentences", difficulty: "intermediate", language: "en", text: "The beautiful sunset painted the sky in shades of orange pink and purple." },
  { id: "en-s-i-5", category: "sentences", difficulty: "intermediate", language: "en", text: "Success is not final and failure is not fatal it is the courage to continue that counts." },
  { id: "en-s-a-1", category: "sentences", difficulty: "advanced", language: "en", text: "Artificial intelligence is reshaping industries across the globe with remarkable efficiency and precision." },
  { id: "en-s-a-2", category: "sentences", difficulty: "advanced", language: "en", text: "The complexities of quantum mechanics continue to challenge even the most brilliant physicists today." },
  { id: "en-s-a-3", category: "sentences", difficulty: "advanced", language: "en", text: "Climate change poses an existential threat that requires immediate global cooperation and action." },
  { id: "en-s-a-4", category: "sentences", difficulty: "advanced", language: "en", text: "The Renaissance period marked a profound transformation in art science and human thought." },
  { id: "en-s-a-5", category: "sentences", difficulty: "advanced", language: "en", text: "Blockchain technology offers decentralized solutions that could revolutionize financial systems worldwide." },
  { id: "en-s-p-1", category: "sentences", difficulty: "professional", language: "en", text: "The juxtaposition of contrasting ideologies often creates fertile ground for intellectual discourse and debate." },
  { id: "en-s-p-2", category: "sentences", difficulty: "professional", language: "en", text: "Epistemological inquiry examines the nature scope and limits of human knowledge and understanding." },
  { id: "en-s-p-3", category: "sentences", difficulty: "professional", language: "en", text: "Multidisciplinary approaches are essential for solving complex problems in modern society effectively." },
  { id: "en-s-p-4", category: "sentences", difficulty: "professional", language: "en", text: "Phenomenological analysis reveals the structures of consciousness as experienced from the first-person perspective." },
  { id: "en-s-p-5", category: "sentences", difficulty: "professional", language: "en", text: "Hermeneutical interpretation requires understanding the historical context in which texts were originally written." },

  // Paragraphs
  { id: "en-p-b-1", category: "paragraphs", difficulty: "beginner", language: "en", text: "I like to read books. Books are interesting. They teach me new things. I read every night before bed." },
  { id: "en-p-b-2", category: "paragraphs", difficulty: "beginner", language: "en", text: "My family has a dog. His name is Max. He is very friendly. We play together in the park every day." },
  { id: "en-p-e-1", category: "paragraphs", difficulty: "easy", language: "en", text: "The city is busy in the morning. People go to work and children go to school. Cars fill the streets everywhere." },
  { id: "en-p-e-2", category: "paragraphs", difficulty: "easy", language: "en", text: "Summer vacation is my favorite time of year. We go to the beach and swim in the ocean every day." },
  { id: "en-p-i-1", category: "paragraphs", difficulty: "intermediate", language: "en", text: "Reading is one of the best ways to learn new things. Books can take you to different worlds without leaving home." },
  { id: "en-p-i-2", category: "paragraphs", difficulty: "intermediate", language: "en", text: "Exercise is important for staying healthy. You should try to move your body every day for at least thirty minutes." },
  { id: "en-p-a-1", category: "paragraphs", difficulty: "advanced", language: "en", text: "The Industrial Revolution changed how people lived and worked forever. Factories replaced handmade goods with machines." },
  { id: "en-p-a-2", category: "paragraphs", difficulty: "advanced", language: "en", text: "Space exploration has taught us so much about our universe. Scientists continue to discover new planets every year." },
  { id: "en-p-p-1", category: "paragraphs", difficulty: "professional", language: "en", text: "Globalization has connected economies around the world in ways that were impossible just a few decades ago. Trade now flows across borders instantly." },
  { id: "en-p-p-2", category: "paragraphs", difficulty: "professional", language: "en", text: "Artificial intelligence systems can process vast amounts of data faster than any human ever could. This changes how decisions are made." },

  // Articles
  { id: "en-art-b-1", category: "articles", difficulty: "beginner", language: "en", text: "Cats are popular pets around the world. They are independent and clean animals that many people love to keep at home." },
  { id: "en-art-e-1", category: "articles", difficulty: "easy", language: "en", text: "Coffee is one of the most popular drinks in the world. Millions of people start their day with a cup of hot coffee every morning." },
  { id: "en-art-i-1", category: "articles", difficulty: "intermediate", language: "en", text: "The internet has revolutionized how we access information. Today anyone can learn almost anything online from anywhere." },
  { id: "en-art-a-1", category: "articles", difficulty: "advanced", language: "en", text: "Renewable energy sources like solar and wind power are becoming more affordable every year. They help reduce carbon emissions significantly." },
  { id: "en-art-p-1", category: "articles", difficulty: "professional", language: "en", text: "The rise of remote work has transformed traditional office culture. Companies now hire talent from anywhere in the world without geographic limitations." },

  // Programming
  { id: "en-prog-b-1", category: "programming", difficulty: "beginner", language: "en", text: "console.log('Hello World');" },
  { id: "en-prog-b-2", category: "programming", difficulty: "beginner", language: "en", text: "let x = 10;" },
  { id: "en-prog-e-1", category: "programming", difficulty: "easy", language: "en", text: "function add(a, b) { return a + b; }" },
  { id: "en-prog-e-2", category: "programming", difficulty: "easy", language: "en", text: "const name = 'TypeScript';" },
  { id: "en-prog-i-1", category: "programming", difficulty: "intermediate", language: "en", text: "const users = [{ name: 'Alice', age: 25 }, { name: 'Bob', age: 30 }];" },
  { id: "en-prog-i-2", category: "programming", difficulty: "intermediate", language: "en", text: "interface User { id: number; name: string; email: string; }" },
  { id: "en-prog-a-1", category: "programming", difficulty: "advanced", language: "en", text: "async function fetchData(url: string): Promise<Data> { const res = await fetch(url); return res.json(); }" },
  { id: "en-prog-a-2", category: "programming", difficulty: "advanced", language: "en", text: "class Animal { constructor(public name: string) {} makeSound(): void { console.log('...'); } }" },
  { id: "en-prog-p-1", category: "programming", difficulty: "professional", language: "en", text: "type Result<T, E = Error> = { ok: true; value: T } | { ok: false; error: E };" },
  { id: "en-prog-p-2", category: "programming", difficulty: "professional", language: "en", text: "React.memo((props: Props) => <Component {...props} />, (prev, next) => prev.data === next.data);" },

  // Numbers
  { id: "en-num-b-1", category: "numbers", difficulty: "beginner", language: "en", text: "1 2 3 4 5" },
  { id: "en-num-e-1", category: "numbers", difficulty: "easy", language: "en", text: "123 456 789 1011 1213" },
  { id: "en-num-i-1", category: "numbers", difficulty: "intermediate", language: "en", text: "Phone: 555-123-4567. Zip: 90210. Price: $19.99." },
  { id: "en-num-a-1", category: "numbers", difficulty: "advanced", language: "en", text: "Pi = 3.14159265358979. Temperature: -40 degrees Celsius." },
  { id: "en-num-p-1", category: "numbers", difficulty: "professional", language: "en", text: "IP: 192.168.1.1. Port: 8080. Version: 2.4.1-beta. Build: 20241217." },

  // Punctuation
  { id: "en-punct-b-1", category: "punctuation", difficulty: "beginner", language: "en", text: "Hello, world!" },
  { id: "en-punct-e-1", category: "punctuation", difficulty: "easy", language: "en", text: "What's your name? I'm John." },
  { id: "en-punct-i-1", category: "punctuation", difficulty: "intermediate", language: "en", text: "She said, \"I'll be there at 5:00 PM.\" - Don't be late!" },
  { id: "en-punct-a-1", category: "punctuation", difficulty: "advanced", language: "en", text: "The colors—red, blue, green, and yellow—were vibrant in the painting (which was huge)." },
  { id: "en-punct-p-1", category: "punctuation", difficulty: "professional", language: "en", text: "Semicolons; colons: dashes—hyphens-quotes' parentheses (brackets) [slashes] / ellipsis... backslash \\" },

  // Mixed
  { id: "en-mixed-b-1", category: "mixed", difficulty: "beginner", language: "en", text: "Hello 123 world!" },
  { id: "en-mixed-e-1", category: "mixed", difficulty: "easy", language: "en", text: "The price is $25.50 for 2 items." },
  { id: "en-mixed-i-1", category: "mixed", difficulty: "intermediate", language: "en", text: "Order #12345 ships on Dec 17, 2024 to 123 Main St." },
  { id: "en-mixed-a-1", category: "mixed", difficulty: "advanced", language: "en", text: "const config = { port: 8080, host: 'localhost', debug: true }; // Server config" },
  { id: "en-mixed-p-1", category: "mixed", difficulty: "professional", language: "en", text: "SELECT * FROM users WHERE age > 18 AND status = 'active' ORDER BY created_at DESC LIMIT 50;" },
];

const uzbekTexts: TextEntry[] = [
  // Common Words - Beginner
  { id: "uz-cw-b-1", category: "common-words", difficulty: "beginner", language: "uz", text: "men kitob o'qiyman" },
  { id: "uz-cw-b-2", category: "common-words", difficulty: "beginner", language: "uz", text: "u maktabga borgan" },
  { id: "uz-cw-b-3", category: "common-words", difficulty: "beginner", language: "uz", text: "biz choy ichamiz" },
  { id: "uz-cw-b-4", category: "common-words", difficulty: "beginner", language: "uz", text: "u o'g'il bola" },
  { id: "uz-cw-b-5", category: "common-words", difficulty: "beginner", language: "uz", text: "qiz kitob o'qidi" },
  { id: "uz-cw-b-6", category: "common-words", difficulty: "beginner", language: "uz", text: "menga kitob kerak" },
  { id: "uz-cw-b-7", category: "common-words", difficulty: "beginner", language: "uz", text: "u qizil ballarni yaxshi ko'radi" },
  { id: "uz-cw-b-8", category: "common-words", difficulty: "beginner", language: "uz", text: "biz parkda yuramiz" },
  { id: "uz-cw-b-9", category: "common-words", difficulty: "beginner", language: "uz", text: "u non yeydi" },
  { id: "uz-cw-b-10", category: "common-words", difficulty: "beginner", language: "uz", text: "men uyga kirganman" },
  { id: "uz-cw-e-1", category: "common-words", difficulty: "easy", language: "uz", text: "salom dunyo bu oddiy yozish testi boshqatiruvchilarga mo'ljallangan" },
  { id: "uz-cw-e-2", category: "common-words", difficulty: "easy", language: "uz", text: "tez quyon quruq ot ustiga sakraydi yerga yaqin daryo kenarida" },
  { id: "uz-cw-e-3", category: "common-words", difficulty: "easy", language: "uz", text: "qutiq qutiqtirilgan besh tuslik jihozlarni partiya uchun omab chiqaring" },
  { id: "uz-cw-e-4", category: "common-words", difficulty: "easy", language: "uz", text: "tez qulon quruq o'zi ustiga sakraydi ertuning uyquy iti ortida bugun" },
  { id: "uz-cw-e-5", category: "common-words", difficulty: "easy", language: "uz", text: "qora qizil qumrz yig'ilgan yuron kechirgan sog'inch kechada" },
  { id: "uz-cw-e-6", category: "common-words", difficulty: "easy", language: "uz", text: "ajayib kam discotheques jukeboxlar uchun yarim kechada raqs etadi" },
  { id: "uz-cw-e-7", category: "common-words", difficulty: "easy", language: "uz", text: "besh qutiliq boy xadroflar tez quladlar quruq ot ustida" },
  { id: "uz-cw-e-8", category: "common-words", difficulty: "easy", language: "uz", text: "qanchalik zevqlidir tez bilan qiziqarli zebra lazgi it ustiga sakraydi" },
  { id: "uz-cw-e-9", category: "common-words", difficulty: "easy", language: "uz", text: "jived quyon nimfa quvqoldi tez walts yozish yozilish bayramida" },
  { id: "uz-cw-e-10", category: "common-words", difficulty: "easy", language: "uz", text: "glib jocks quiz nymph to vex dwarf during the winter season" },
  { id: "uz-cw-i-1", category: "common-words", difficulty: "intermediate", language: "uz", text: "yangi narsa o'rganish tajribasi har doim muzlatgan va qiziq bo'ladigan hoqiqatdir" },
  { id: "uz-cw-i-2", category: "common-words", difficulty: "intermediate", language: "uz", text: "texnologiya bizning bir-bilamiz bilan muloqot qurish tarizimizni o'zgartirdi dunyoni burchatgan" },
  { id: "uz-cw-i-3", category: "common-words", difficulty: "intermediate", language: "uz", text: "har kun kitob o'qigan odamlarda lug'at va hayot haqidagi tushuncha yaxshiroq bo'ladi" },
  { id: "uz-cw-i-4", category: "common-words", difficulty: "intermediate", language: "uz", text: "yirik ish boreyotganida havo sovuqlanadi qish kurchaydi shumoliy yarimgarada" },
  { id: "uz-cw-i-5", category: "common-words", difficulty: "intermediate", language: "uz", text: "hayotda muvaffaqiyat qattiq ish bilan keladi takalluf va o'zingizning o'zingizdan hech qachon beqo'rinmaslik" },
  { id: "uz-cw-a-1", category: "common-words", difficulty: "advanced", language: "uz", text: "tegishli bo'lmagan tushunchalar juxtapositionlarining tizimi bilim innovationlariga olib keladi" },
  { id: "uz-cw-a-2", category: "common-words", difficulty: "advanced", language: "uz", text: "biznesdorlik hisoblangan xatrlarga olishni talab qiladi uzoq muddatli rivojlanish uchun" },
  { id: "uz-cw-a-3", category: "common-words", difficulty: "advanced", language: "uz", text: "fotosintez odamlar quyoshni kimyoviy energiyaga aylantirish jarayoni" },
  { id: "uz-cw-a-4", category: "common-words", difficulty: "advanced", language: "uz", text: "komplekt a'zolariga konstitutsion shuningdek, ilova'ilsi siyosat o'zgarishlariga doir" },
  { id: "uz-cw-a-5", category: "common-words", difficulty: "advanced", language: "uz", text: "onomatopoeia ism entoniya sho'ng'lab chiqarish bilan omonat qaytaradi" },
  { id: "uz-cw-p-1", category: "common-words", difficulty: "professional", language: "uz", text: "shaxsiy oddiy xususiyatlar konventsional bilimga vaakillik talab qiladi psikologik tahlil" },
  { id: "uz-cw-p-2", category: "common-words", difficulty: "professional", language: "uz", text: "paradigmal yonlitirish bilim shiftlarda kuzatiladi teoretik qarashlarni sezadir" },
  { id: "uz-cw-p-3", category: "common-words", difficulty: "professional", language: "uz", text: "epistemologik savollar bilim tabiatini shunchaki millallar ichida yechmoqda" },
  { id: "uz-cw-p-4", category: "common-words", difficulty: "professional", language: "uz", text: "hemoglobin molekullari o'zdon qon ayirmoqchi po'xt yaxshiroq" },
  { id: "uz-cw-p-5", category: "common-words", difficulty: "professional", language: "uz", text: "elektroensefalografiqa o'z yonboshligini o'lchaydi" },

  // Sentences
  { id: "uz-s-b-1", category: "sentences", difficulty: "beginner", language: "uz", text: "Menga choy yoqdi." },
  { id: "uz-s-b-2", category: "sentences", difficulty: "beginner", language: "uz", text: "It tez yuguradi." },
  { id: "uz-s-b-3", category: "sentences", difficulty: "beginner", language: "uz", text: "U yaxshi talaba." },
  { id: "uz-s-b-4", category: "sentences", difficulty: "beginner", language: "uz", text: "Biz hafta oxiriga tennis o'ynaymiz." },
  { id: "uz-s-b-5", category: "sentences", difficulty: "beginner", language: "uz", text: "Avo qaymoq bugun." },
  { id: "uz-s-e-1", category: "sentences", difficulty: "easy", language: "uz", text: "Tez qizil ot lazgi it ustiga sakraydi." },
  { id: "uz-s-e-2", category: "sentences", difficulty: "easy", language: "uz", text: "U qumronni sahil orqali sotadi har yilda." },
  { id: "uz-s-e-3", category: "sentences", difficulty: "easy", language: "uz", text: "Peter Piper piyoz sotgan tugirilgan sovushlarni sotgan." },
  { id: "uz-s-e-4", category: "sentences", difficulty: "easy", language: "uz", text: "Qancha choʻlcha choʻlcha chaqaradi agar choʻlcha choʻlchar bo'lsa?" },
  { id: "uz-s-e-5", category: "sentences", difficulty: "easy", language: "uz", text: "Ertalangi quyon quvonchni topadi har bir tongda." },
  { id: "uz-s-i-1", category: "sentences", difficulty: "intermediate", language: "uz", text: "Texnologiya ba'zi dunyoga saralmoqda va bizning yashash tarizimizni o'zgartiradim." },
  { id: "uz-s-i-2", category: "sentences", difficulty: "intermediate", language: "uz", text: "Yangi til o'rganish boshqa madaniyatlarga ega bo'lish uchun ertaga." },
  { id: "uz-s-i-3", category: "sentences", difficulty: "intermediate", language: "uz", text: "Ba'zi mashqlar sog'lomlikni yaxshiradi va ro'ziyatni yaxshiradi." },
  { id: "uz-s-i-4", category: "sentences", difficulty: "intermediate", language: "uz", text: "Yoqimli quyosh havoni to'q olova rangida bo'yagan." },
  { id: "uz-s-i-5", category: "sentences", difficulty: "intermediate", language: "uz", text: "Muvaffaqiyat yakun emas va xatolar fatali emas." },
  { id: "uz-s-a-1", category: "sentences", difficulty: "advanced", language: "uz", text: "sun'iy intelekt donolari dunyoni burchaydi." },
  { id: "uz-s-a-2", category: "sentences", difficulty: "advanced", language: "uz", text: "Kvant mexanika murakkabligi bilimdonlar uchun qiyin." },
  { id: "uz-s-a-3", category: "sentences", difficulty: "advanced", language: "uz", text: "Iqlim o'zgarishi xalqaro hamkorlikni talab qiladi." },
  { id: "uz-s-a-4", category: "sentences", difficulty: "advanced", language: "uz", text: "Renessans san'ati axborotni o'zgartirgan." },
  { id: "uz-s-a-5", category: "sentences", difficulty: "advanced", language: "uz", text: "Blokcheyn texnologiyasi moliya tizimlarini o'zgartiradi." },
  { id: "uz-s-p-1", category: "sentences", difficulty: "professional", language: "uz", text: "Juxtaposition ideologiyalari intellektual bahisda yaxshiroq." },
  { id: "uz-s-p-2", category: "sentences", difficulty: "professional", language: "uz", text: "Epistemologik savollar bilim shakllarini o'rganadi." },
  { id: "uz-s-p-3", category: "sentences", difficulty: "professional", language: "uz", text: "Murakkab muammoni hal qilish uchun multidisziplinar yondashuv kerak." },
  { id: "uz-s-p-4", category: "sentences", difficulty: "professional", language: "uz", text: "Phenomenological tahlil xususiydagilarni tezkor ko'rsatadi." },
  { id: "uz-s-p-5", category: "sentences", difficulty: "professional", language: "uz", text: "Hermeneutik tarjima tarikhiy kontekstni talab qiladi." },

  // Paragraphs
  { id: "uz-p-b-1", category: "paragraphs", difficulty: "beginner", language: "uz", text: "Men kitob o'qishni yaxshi ko'raman. Kitoblar qiziqarli. Ular yangi narsalar o'rgatadi." },
  { id: "uz-p-b-2", category: "paragraphs", difficulty: "beginner", language: "uz", text: "Mening oilamda it bor. Uning nomi Makks. U do'stona. Biz har kuni parkda o'ynaymiz." },
  { id: "uz-p-e-1", category: "paragraphs", difficulty: "easy", language: "uz", text: "Shahar ertalanga qalin. Xodimlar ishga borgan va bolalar maktabga borgan." },
  { id: "uz-p-e-2", category: "paragraphs", difficulty: "easy", language: "uz", text: "Yoz muzlatmasi menga yoziladigan vaqt. Biz daryoda suzamiz har kuni." },
  { id: "uz-p-i-1", category: "paragraphs", difficulty: "intermediate", language: "uz", text: "Kitob o'qish bilim olishning yaxshili hisoblanadi. Ular sizga dunyoni ko'rsatadi." },
  { id: "uz-p-i-2", category: "paragraphs", difficulty: "intermediate", language: "uz", text: "Jismoniy mashq sog'likni saqlash uchun muhim. Siz har kuni harakat qilishingiz kerak." },
  { id: "uz-p-a-1", category: "paragraphs", difficulty: "advanced", language: "uz", text: "San'at inqilobi xodimlar yashash va ish qilish tariziini o'zgartirgan." },
  { id: "uz-p-a-2", category: "paragraphs", difficulty: "advanced", language: "uz", text: "Kosmos kechirimi'universum haqida ko'proq bilishni ta'minladi." },
  { id: "uz-p-p-1", category: "paragraphs", difficulty: "professional", language: "uz", text: "Globalizatsiya iqtisodiyalarni dunyoni birlashtirgan. Savdo chegaralardan o'tadi." },
  { id: "uz-p-p-2", category: "paragraphs", difficulty: "professional", language: "uz", text: "Sun'iy intelekt tizimlar katta ma'lumotlarni qisqa vaqtda qayta ishlaydi." },

  // Articles
  { id: "uz-art-b-1", category: "articles", difficulty: "beginner", language: "uz", text: "Mushuklar dunyobuy xususiyatli hayvonlar. Ular mustaqil va toza." },
  { id: "uz-art-e-1", category: "articles", difficulty: "easy", language: "uz", text: "Kofe eng mashhur ichimliklardan biri. Milliyardlar odamlar har tongda kofe ichad." },
  { id: "uz-art-i-1", category: "articles", difficulty: "intermediate", language: "uz", text: "Internet ma'lumot olishga yerini o'zgartirdi. Har bir shaxs har qayerdan o'rganishi mumkin." },
  { id: "uz-art-a-1", category: "articles", difficulty: "advanced", language: "uz", text: "Yangi energiya manbalari quyosh va shamol energiyasi. Ular karbon hozirlarini kamaytiradi." },
  { id: "uz-art-p-1", category: "articles", difficulty: "professional", language: "uz", text: "Ish jamoasi xodimlarni burchaydi. Kompaniyalar dunyodagi istiqod olishga ruhsat beradi." },

  // Programming
  { id: "uz-prog-b-1", category: "programming", difficulty: "beginner", language: "uz", text: "console.log('Salom Dunyo');" },
  { id: "uz-prog-b-2", category: "programming", difficulty: "beginner", language: "uz", text: "let x = 10;" },
  { id: "uz-prog-e-1", category: "programming", difficulty: "easy", language: "uz", text: "function add(a, b) { return a + b; }" },
  { id: "uz-prog-e-2", category: "programming", difficulty: "easy", language: "uz", text: "const name = 'TypeScript';" },
  { id: "uz-prog-i-1", category: "programming", difficulty: "intermediate", language: "uz", text: "const users = [{ name: 'Alice', age: 25 }, { name: 'Bob', age: 30 }];" },
  { id: "uz-prog-i-2", category: "programming", difficulty: "intermediate", language: "uz", text: "interface User { id: number; name: string; email: string; }" },
  { id: "uz-prog-a-1", category: "programming", difficulty: "advanced", language: "uz", text: "async function fetchData(url: string): Promise<Data> { const res = await fetch(url); return res.json(); }" },
  { id: "uz-prog-a-2", category: "programming", difficulty: "advanced", language: "uz", text: "class Animal { constructor(public name: string) {} makeSound(): void { console.log('...'); } }" },
  { id: "uz-prog-p-1", category: "programming", difficulty: "professional", language: "uz", text: "type Result<T, E = Error> = { ok: true; value: T } | { ok: false; error: E };" },
  { id: "uz-prog-p-2", category: "programming", difficulty: "professional", language: "uz", text: "React.memo((props: Props) => <Component {...props} />, (prev, next) => prev.data === next.data);" },

  // Numbers
  { id: "uz-num-b-1", category: "numbers", difficulty: "beginner", language: "uz", text: "1 2 3 4 5" },
  { id: "uz-num-e-1", category: "numbers", difficulty: "easy", language: "uz", text: "123 456 789 1011 1213" },
  { id: "uz-num-i-1", category: "numbers", difficulty: "intermediate", language: "uz", text: "Tel: 555-123-4567. Indeks: 90210. Narx: 19.99." },
  { id: "uz-num-a-1", category: "numbers", difficulty: "advanced", language: "uz", text: "Pi = 3.14159265358979. Harorat: -40 daraja Celsius." },
  { id: "uz-num-p-1", category: "numbers", difficulty: "professional", language: "uz", text: "IP: 192.168.1.1. Port: 8080. Versiya: 2.4.1-beta." },

  // Punctuation
  { id: "uz-punct-b-1", category: "punctuation", difficulty: "beginner", language: "uz", text: "Salom, dunyo!" },
  { id: "uz-punct-e-1", category: "punctuation", difficulty: "easy", language: "uz", text: "Ismingiz nima? Mening ismim John." },
  { id: "uz-punct-i-1", category: "punctuation", difficulty: "intermediate", language: "uz", text: "U dedi: \"Men 5:00 da kelaman.\" - Kechirmang!" },
  { id: "uz-punct-a-1", category: "punctuation", difficulty: "advanced", language: "uz", text: "Ranglar—qizil, ko'k, yashil va sariq—rasmdap parchamda." },
  { id: "uz-punct-p-1", category: "punctuation", difficulty: "professional", language: "uz", text: "Nuqtali vergul; ikkinota: qyrtiruvchi—chiziq—quot' qo'shiniq (bracket)" },

  // Mixed
  { id: "uz-mixed-b-1", category: "mixed", difficulty: "beginner", language: "uz", text: "Salom 123 dunyo!" },
  { id: "uz-mixed-e-1", category: "mixed", difficulty: "easy", language: "uz", text: "Narxi $25.50 2 xil uchun." },
  { id: "uz-mixed-i-1", category: "mixed", difficulty: "intermediate", language: "uz", text: "Buyurtma #12345 17-Dekabr 2024da 123 asosiy ko'chaga yetkaziladi." },
  { id: "uz-mixed-a-1", category: "mixed", difficulty: "advanced", language: "uz", text: "const config = { port: 8080, host: 'localhost', debug: true }; // Server config" },
  { id: "uz-mixed-p-1", category: "mixed", difficulty: "professional", language: "uz", text: "SELECT * FROM users WHERE age > 18 AND status = 'active' ORDER BY created_at DESC LIMIT 50;" },
];

const russianTexts: TextEntry[] = [
  // Common Words - Beginner
  { id: "ru-cw-b-1", category: "common-words", difficulty: "beginner", language: "ru", text: "я читаю книгу" },
  { id: "ru-cw-b-2", category: "common-words", difficulty: "beginner", language: "ru", text: "он идет в школу" },
  { id: "ru-cw-b-3", category: "common-words", difficulty: "beginner", language: "ru", text: "мы пьем чай" },
  { id: "ru-cw-b-4", category: "common-words", difficulty: "beginner", language: "ru", text: "она девочка" },
  { id: "ru-cw-b-5", category: "common-words", difficulty: "beginner", language: "ru", text: "мальчик читает" },
  { id: "ru-cw-b-6", category: "common-words", difficulty: "beginner", language: "ru", text: "мне нужна книга" },
  { id: "ru-cw-b-7", category: "common-words", difficulty: "beginner", language: "ru", text: "он любит красный мяч" },
  { id: "ru-cw-b-8", category: "common-words", difficulty: "beginner", language: "ru", text: "мы гуляем в парке" },
  { id: "ru-cw-b-9", category: "common-words", difficulty: "beginner", language: "ru", text: "она ест хлеб" },
  { id: "ru-cw-b-10", category: "common-words", difficulty: "beginner", language: "ru", text: "я пришел домой" },
  { id: "ru-cw-e-1", category: "common-words", difficulty: "easy", language: "ru", text: "привет мир это простой тест на печать для начинающих" },
  { id: "ru-cw-e-2", category: "common-words", difficulty: "easy", language: "ru", text: "быстрая лисица прыгает через ленивую собаку около реки" },
  { id: "ru-cw-e-3", category: "common-words", difficulty: "easy", language: "ru", text: "уложи коробку пять дюжин ликерных бутылок для вечеринки" },
  { id: "ru-cw-e-4", category: "common-words", difficulty: "easy", language: "ru", text: "быстрая коричневая狐ка прыгает高 над спящей собакой сегодня" },
  { id: "ru-cw-e-5", category: "common-words", difficulty: "easy", language: "ru", text: "сфинкс из черного кварца судят мой обет в тихую ночь" },
  { id: "ru-cw-e-6", category: "common-words", difficulty: "easy", language: "ru", text: "удивительно немного дискотек предоставляют дюкбоксы для полуночных танцев" },
  { id: "ru-cw-e-7", category: "common-words", difficulty: "easy", language: "ru", text: "пять боксирующих волшебников быстро прыгают через коричневый забор" },
  { id: "ru-cw-e-8", category: "common-words", difficulty: "easy", language: "ru", text: "как жераздражительно быстро неловкие zebras прыгают через ленивую коричневую собаку" },
  { id: "ru-cw-e-9", category: "common-words", difficulty: "easy", language: "ru", text: "дживед лисица нимфа хватает быстрый вальс во время летнего фестиваля" },
  { id: "ru-cw-e-10", category: "common-words", difficulty: "easy", language: "ru", text: "глиб спортсмены квиз нимфа чтобы видеть карлика зимой" },
  { id: "ru-cw-i-1", category: "common-words", difficulty: "intermediate", language: "ru", text: "опыт изучения чего-то нового всегда волнующий и плодотворный опыт в одно и то же время" },
  { id: "ru-cw-i-2", category: "common-words", difficulty: "intermediate", language: "ru", text: "технологии изменили способ нашего общения друг с другом по всему миру сегодня" },
  { id: "ru-cw-i-3", category: "common-words", difficulty: "intermediate", language: "ru", text: "люди которые читают книги каждый день tendency иметь лучший словарный запас" },
  { id: "ru-cw-i-4", category: "common-words", difficulty: "intermediate", language: "ru", text: "погода за окном становится холоднее с приближением зимы в северном полушарии" },
  { id: "ru-cw-i-5", category: "common-words", difficulty: "intermediate", language: "ru", text: "успех в жизни приходит от тяжелой работы и преданности и никогда не сдаваться на свои мечты" },
  { id: "ru-cw-a-1", category: "common-words", difficulty: "advanced", language: "ru", text: " juxtaposition кажущихся неподдающихся концепции часто приводит к инновациям в научных исследованиях" },
  { id: "ru-cw-a-2", category: "common-words", difficulty: "advanced", language: "ru", text: "предпринимательство требует принятия обдуманных рисков при сохранении долгосрочного видения роста" },
  { id: "ru-cw-a-3", category: "common-words", difficulty: "advanced", language: "ru", text: "фотосинтез это процесс посредством которого растения превращают солнечный свет в химическую энергию" },
  { id: "ru-cw-a-4", category: "common-words", difficulty: "advanced", language: "ru", text: "конsternation возникла среди членов комитета относительно предложенных изменений политики" },
  { id: "ru-cw-a-5", category: "common-words", difficulty: "advanced", language: "ru", text: "омоноэпоя относится к словам которые фонетически имитируют звуки которые они описывают" },
  { id: "ru-cw-p-1", category: "common-words", difficulty: "professional", language: "ru", text: "идиосинкразии в поведении людей часто бросают вызов традиционной мудрости и требуют тщательного психологического анализа" },
  { id: "ru-cw-p-2", category: "common-words", difficulty: "professional", language: "ru", text: "парадигмальные сдвиги в научном мышлении возникают когда накапливающиеся аномалии бросают вызов установленным теоретическим рамкам" },
  { id: "ru-cw-p-3", category: "common-words", difficulty: "professional", language: "ru", text: "эпистемологические вопросы о природе знания мучили философов тысячелетиями" },
  { id: "ru-cw-p-4", category: "common-words", difficulty: "professional", language: "ru", text: "гемоглобиновые молекулы транспортируют кислород по всему человеческому телу через кровеносную систему эффективно" },
  { id: "ru-cw-p-5", category: "common-words", difficulty: "professional", language: "ru", text: "электроэнцефалография измеряет электрическую активность мозга с помощью датчиков размещенных на коже головы" },

  // Sentences
  { id: "ru-s-b-1", category: "sentences", difficulty: "beginner", language: "ru", text: "Я люблю кофе утром." },
  { id: "ru-s-b-2", category: "sentences", difficulty: "beginner", language: "ru", text: "Собака быстро бегает." },
  { id: "ru-s-b-3", category: "sentences", difficulty: "beginner", language: "ru", text: "Она хорошая ученица." },
  { id: "ru-s-b-4", category: "sentences", difficulty: "beginner", language: "ru", text: "Мы играем в теннис по выходным." },
  { id: "ru-s-b-5", category: "sentences", difficulty: "beginner", language: "ru", text: "Небо сегодня голубое." },
  { id: "ru-s-e-1", category: "sentences", difficulty: "easy", language: "ru", text: "Быстрая коричневая лиса прыгает через ленивую собаку." },
  { id: "ru-s-e-2", category: "sentences", difficulty: "easy", language: "ru", text: "Она продает морские ракушки у моря каждое лето." },
  { id: "ru-s-e-3", category: "sentences", difficulty: "easy", language: "ru", text: "Питер Пайпер собрал корзину маринованных перцев на прошлой неделе." },
  { id: "ru-s-e-4", category: "sentences", difficulty: "easy", language: "ru", text: "Сколько дров настругал бы лесоруб если бы лесоруб мог стругать дрова?" },
  { id: "ru-s-e-5", category: "sentences", difficulty: "easy", language: "ru", text: "Ранняя пташка ловит червяка каждое утро." },
  { id: "ru-s-i-1", category: "sentences", difficulty: "intermediate", language: "ru", text: "Технологии продолжают развиваться с беспрецедентной скоростью превращая наш образ жизни и работу каждый день." },
  { id: "ru-s-i-2", category: "sentences", difficulty: "intermediate", language: "ru", text: "Изучение нового языка открывает двери к другим культурам и возможностям по всему миру." },
  { id: "ru-s-i-3", category: "sentences", difficulty: "intermediate", language: "ru", text: "Регулярные упражнения улучшают физическое здоровье и психологическое благополучие людей всех возрастов." },
  { id: "ru-s-i-4", category: "sentences", difficulty: "intermediate", language: "ru", text: "Красивый закат окрасил небо в оттенки оранжевого розового и фиолетового цветов." },
  { id: "ru-s-i-5", category: "sentences", difficulty: "intermediate", language: "ru", text: "Успех не final и неудача не fatal это храбрость продолжать которая имеет значение." },
  { id: "ru-s-a-1", category: "sentences", difficulty: "advanced", language: "ru", text: "Искусственный интеллект меняет отрасли по всему миру с выдающейся эффективностью и точностью." },
  { id: "ru-s-a-2", category: "sentences", difficulty: "advanced", language: "ru", text: "Сложности квантовой механики продолжают бросать вызов даже самым блестящим физикам сегодня." },
  { id: "ru-s-a-3", category: "sentences", difficulty: "advanced", language: "ru", text: "Изменение климата представляет экзистенциальную угрозу требующую немедленного глобального сотрудничества и действий." },
  { id: "ru-s-a-4", category: "sentences", difficulty: "advanced", language: "ru", text: "Эпоха Возрождения ознаменовала深окую трансформацию в искусстве науке и человеческой мысли." },
  { id: "ru-s-a-5", category: "sentences", difficulty: "advanced", language: "ru", text: "Технология блокчейн предлагает децентрализованные решения которые могут революционизировать финансовые системы по всему миру." },
  { id: "ru-s-p-1", category: "sentences", difficulty: "professional", language: "ru", text: "Противоположность контрастирующих идей часто создает плодотворную почву для интеллектуального дискурса и дебатов." },
  { id: "ru-s-p-2", category: "sentences", difficulty: "professional", language: "ru", text: "Эпистемологическое исследование исследует природу объем и пределы человеческого знания и понимания." },
  { id: "ru-s-p-3", category: "sentences", difficulty: "professional", language: "ru", text: "Мультидисциплинарные подходы необходимы для решения сложных проблем в современном обществе эффективно." },
  { id: "ru-s-p-4", category: "sentences", difficulty: "professional", language: "ru", text: "Феноменологический анализ раскрывает структуры сознания испытываемые от первого лица." },
  { id: "ru-s-p-5", category: "sentences", difficulty: "professional", language: "ru", text: "Герменевтическая интерпретация требует понимания исторического контекста в котором тексты были изначально написаны." },

  // Paragraphs
  { id: "ru-p-b-1", category: "paragraphs", difficulty: "beginner", language: "ru", text: "Мне нравится читать книги. Книги интересные. Они учат меня новому. Я читаю каждый вечер перед сном." },
  { id: "ru-p-b-2", category: "paragraphs", difficulty: "beginner", language: "ru", text: "В нашей семье есть собака. Ее зовут Макс. Она очень дружелюбная. Мы играем вместе в парке каждый день." },
  { id: "ru-p-e-1", category: "paragraphs", difficulty: "easy", language: "ru", text: "Город оживлен утром. Люди идут на работу а дети в школу. Машины заполняют улицы." },
  { id: "ru-p-e-2", category: "paragraphs", difficulty: "easy", language: "ru", text: "Летние каникулы мое любимое время года. Мы ездим на море и плаваем в океане каждый день." },
  { id: "ru-p-i-1", category: "paragraphs", difficulty: "intermediate", language: "ru", text: "Чтение один из лучших способов учиться новому. Книги могут перенести вас в другие миры не выходя из дома." },
  { id: "ru-p-i-2", category: "paragraphs", difficulty: "intermediate", language: "ru", text: "Физические упражнения важны для поддержания здоровья. Вы должны двигаться каждый день минимум тридцать минут." },
  { id: "ru-p-a-1", category: "paragraphs", difficulty: "advanced", language: "ru", text: "Промышленная революция изменила как люди жили и работали навсегда. Фабрики заменили ручные изделия машинами." },
  { id: "ru-p-a-2", category: "paragraphs", difficulty: "advanced", language: "ru", text: "Исследование космоса научило нас многому о нашей вселенной. Ученые продолжают открывать новые планеты каждый год." },
  { id: "ru-p-p-1", category: "paragraphs", difficulty: "professional", language: "ru", text: "Глобализация соединила экономики по всему миру способами которые были невозможны всего несколько десятилетий назад." },
  { id: "ru-p-p-2", category: "paragraphs", difficulty: "professional", language: "ru", text: "Системы искусственного интеллекта могут обрабатывать огромные объемы данных быстрее любого человека." },

  // Articles
  { id: "ru-art-b-1", category: "articles", difficulty: "beginner", language: "ru", text: "Кошки популярные домашние животные по всему миру. Они независимые и чистые животные." },
  { id: "ru-art-e-1", category: "articles", difficulty: "easy", language: "ru", text: "Кофе один из самых популярных напитков в мире. Миллионы людей начинают день с чашки горячего кофе каждое утро." },
  { id: "ru-art-i-1", category: "articles", difficulty: "intermediate", language: "ru", text: "Интернет revolucionровал способ доступа к информации. Сегодня каждый может学ть почти всё онлайн из любого места." },
  { id: "ru-art-a-1", category: "articles", difficulty: "advanced", language: "ru", text: "Источники возобновляемой энергии такие как солнечная и ветровая энергия становятся все более доступными каждый год." },
  { id: "ru-art-p-1", category: "articles", difficulty: "professional", language: "ru", text: "Возникновение удаленной работы трансформировало традиционную офисную культуру. Компании нанимают таланты из любого уголка мира." },

  // Programming
  { id: "ru-prog-b-1", category: "programming", difficulty: "beginner", language: "ru", text: "console.log('Привет Мир');" },
  { id: "ru-prog-b-2", category: "programming", difficulty: "beginner", language: "ru", text: "let x = 10;" },
  { id: "ru-prog-e-1", category: "programming", difficulty: "easy", language: "ru", text: "function add(a, b) { return a + b; }" },
  { id: "ru-prog-e-2", category: "programming", difficulty: "easy", language: "ru", text: "const name = 'TypeScript';" },
  { id: "ru-prog-i-1", category: "programming", difficulty: "intermediate", language: "ru", text: "const users = [{ name: 'Alice', age: 25 }, { name: 'Bob', age: 30 }];" },
  { id: "ru-prog-i-2", category: "programming", difficulty: "intermediate", language: "ru", text: "interface User { id: number; name: string; email: string; }" },
  { id: "ru-prog-a-1", category: "programming", difficulty: "advanced", language: "ru", text: "async function fetchData(url: string): Promise<Data> { const res = await fetch(url); return res.json(); }" },
  { id: "ru-prog-a-2", category: "programming", difficulty: "advanced", language: "ru", text: "class Animal { constructor(public name: string) {} makeSound(): void { console.log('...'); } }" },
  { id: "ru-prog-p-1", category: "programming", difficulty: "professional", language: "ru", text: "type Result<T, E = Error> = { ok: true; value: T } | { ok: false; error: E };" },
  { id: "ru-prog-p-2", category: "programming", difficulty: "professional", language: "ru", text: "React.memo((props: Props) => <Component {...props} />, (prev, next) => prev.data === next.data);" },

  // Numbers
  { id: "ru-num-b-1", category: "numbers", difficulty: "beginner", language: "ru", text: "1 2 3 4 5" },
  { id: "ru-num-e-1", category: "numbers", difficulty: "easy", language: "ru", text: "123 456 789 1011 1213" },
  { id: "ru-num-i-1", category: "numbers", difficulty: "intermediate", language: "ru", text: "Телефон: 555-123-4567. Индекс: 90210. Цена: 19.99." },
  { id: "ru-num-a-1", category: "numbers", difficulty: "advanced", language: "ru", text: "Pi = 3.14159265358979. Температура: -40 градусов Цельсия." },
  { id: "ru-num-p-1", category: "numbers", difficulty: "professional", language: "ru", text: "IP: 192.168.1.1. Порт: 8080. Версия: 2.4.1-beta. Сборка: 20241217." },

  // Punctuation
  { id: "ru-punct-b-1", category: "punctuation", difficulty: "beginner", language: "ru", text: "Привет, мир!" },
  { id: "ru-punct-e-1", category: "punctuation", difficulty: "easy", language: "ru", text: "Как вас зовут? Я Джон." },
  { id: "ru-punct-i-1", category: "punctuation", difficulty: "intermediate", language: "ru", text: "Он сказал: \"Я буду там в 5:00 вечера.\" - Не опаздывайте!" },
  { id: "ru-punct-a-1", category: "punctuation", difficulty: "advanced", language: "ru", text: "Цвета—красный, синий, зеленый и желтый—были яркими на картине (которая была огромной)." },
  { id: "ru-punct-p-1", category: "punctuation", difficulty: "professional", language: "ru", text: "Точка с запятой; двоеточие: тире—дефис-кавычки' скобки (квадратные) [косая черта] / многоточие... обратная косая черта \\" },

  // Mixed
  { id: "ru-mixed-b-1", category: "mixed", difficulty: "beginner", language: "ru", text: "Привет 123 мир!" },
  { id: "ru-mixed-e-1", category: "mixed", difficulty: "easy", language: "ru", text: "Цена $25.50 за 2 товара." },
  { id: "ru-mixed-i-1", category: "mixed", difficulty: "intermediate", language: "ru", text: "Заказ #12345 отправляется 17 декабря 2024 на ул. Главная 123." },
  { id: "ru-mixed-a-1", category: "mixed", difficulty: "advanced", language: "ru", text: "const config = { port: 8080, host: 'localhost', debug: true }; // Конфиг сервера" },
  { id: "ru-mixed-p-1", category: "mixed", difficulty: "professional", language: "ru", text: "SELECT * FROM users WHERE age > 18 AND status = 'active' ORDER BY created_at DESC LIMIT 50;" },
];

export const ALL_TEXTS: TextEntry[] = [...englishTexts, ...uzbekTexts, ...russianTexts];

export function getTextsFor(
  language: Language,
  category: TextCategory,
  difficulty: Difficulty
): string[] {
  return ALL_TEXTS.filter(
    (t) => t.language === language && t.category === category && t.difficulty === difficulty
  ).map((t) => t.text);
}

export function getRandomText(
  language: Language,
  category: TextCategory,
  difficulty: Difficulty
): string | null {
  const texts = getTextsFor(language, category, difficulty);
  if (texts.length === 0) return null;
  return texts[Math.floor(Math.random() * texts.length)];
}
