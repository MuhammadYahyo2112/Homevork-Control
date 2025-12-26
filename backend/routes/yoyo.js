import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import YoyoGame from '../models/YoyoGame.js';
import House from '../models/House.js';

const router = express.Router();


router.get('/questions/:subject', authenticateToken, async (req, res) => {
  try {
    const { subject } = req.params;
    
    const questions = {
      html: [
        { question: "HTML nima?", options: ["Markup Language", "Programming Language", "Database", "Framework"], correct: 0 },
        { question: "<p> tegi nima uchun ishlatiladi?", options: ["Paragraf yaratish", "Rasm qo'yish", "Link yaratish", "Jadval yaratish"], correct: 0 },
        { question: "<img> tegining asosiy atributi qaysi?", options: ["href", "src", "link", "url"], correct: 1 },
        { question: "HTML da ro'yxat yaratish uchun qaysi teg ishlatiladi?", options: ["<list>", "<ul>", "<ol>", "B va C to'g'ri"], correct: 3 },
        { question: "<a> tegi nima uchun ishlatiladi?", options: ["Audio qo'yish", "Link yaratish", "Rasm qo'yish", "Video qo'yish"], correct: 1 },
        { question: "HTML5 da yangi qaysi semantic teglar qo'shilgan?", options: ["<header>", "<footer>", "<article>", "Hammasi to'g'ri"], correct: 3 },
        { question: "<table> tegida qatorlar qaysi teg bilan yaratiladi?", options: ["<td>", "<tr>", "<th>", "<tc>"], correct: 1 },
        { question: "Form yaratish uchun qaysi teg ishlatiladi?", options: ["<input>", "<form>", "<button>", "<submit>"], correct: 1 },
        { question: "HTML da izoh qoldirish uchun qanday yoziladi?", options: ["// izoh", "<!-- izoh -->", "/* izoh */", "# izoh"], correct: 1 },
        { question: "<head> qismida qaysi teglar bo'lishi mumkin?", options: ["<title>", "<meta>", "<link>", "Hammasi to'g'ri"], correct: 3 },
        { question: "HTML da matn qalin qilish uchun qaysi teg ishlatiladi?", options: ["<strong>", "<bold>", "<b>", "A va C to'g'ri"], correct: 3 },
        { question: "Input tegida type='email' nima uchun ishlatiladi?", options: ["Email yuborish", "Email validatsiya", "Email qabul qilish", "Hammasi"], correct: 1 },
        { question: "HTML5 da video qo'yish uchun qaysi teg ishlatiladi?", options: ["<movie>", "<video>", "<media>", "<film>"], correct: 1 },
        { question: "<div> va <span> orasidagi farq nima?", options: ["Farqi yo'q", "div - block, span - inline", "span - block, div - inline", "Ikkalasi ham inline"], correct: 1 },
        { question: "HTML da maxsus belgilar qanday yoziladi?", options: ["&belgi;", "#belgi", "@belgi", "*belgi"], correct: 0 },
        { question: "Placeholder atributi nima uchun ishlatiladi?", options: ["O'chirib bo'lmaydigan matn", "Ko'rsatma matni", "Majburiy matn", "Doimiy matn"], correct: 1 },
        { question: "HTML da ro'yxat elementlari qaysi teg bilan yaratiladi?", options: ["<item>", "<li>", "<list>", "<element>"], correct: 1 },
        { question: "<iframe> tegi nima uchun ishlatiladi?", options: ["Rasm qo'yish", "Boshqa sahifa qo'yish", "Video qo'yish", "Audio qo'yish"], correct: 1 },
        { question: "HTML da required atributi nima qiladi?", options: ["Majburiy maydon", "Ixtiyoriy maydon", "O'chirib bo'lmaydigan", "Faqat raqamlar"], correct: 0 },
        { question: "HTML da jadval sarlavhalari qaysi teg bilan yaratiladi?", options: ["<td>", "<tr>", "<th>", "<thead>"], correct: 2 },
        { question: "HTML da matnni kursiv qilish uchun qaysi teg ishlatiladi?", options: ["<i>", "<em>", "<italic>", "A va B to'g'ri"], correct: 3 },
        { question: "HTML da maxlength atributi nima qiladi?", options: ["Minimum uzunlik", "Maksimum uzunlik", "Aniq uzunlik", "O'rtacha uzunlik"], correct: 1 },
        { question: "<button> va <input type='button'> orasidagi farq nima?", options: ["Farqi yo'q", "button ichiga HTML qo'yish mumkin", "input tezroq", "button zamonaviy"], correct: 1 },
        { question: "HTML5 da canvas nima uchun ishlatiladi?", options: ["Matn yozish", "Grafika chizish", "Audio qo'yish", "Video qo'yish"], correct: 1 },
        { question: "HTML da disabled atributi nima qiladi?", options: ["Elementni o'chiradi", "Elementni yashiradi", "Elementni faolsizlantiradi", "Elementni rangini o'zgartiradi"], correct: 2 }
      ],
      css: [
        { question: "CSS nima?", options: ["Programming Language", "Styling Language", "Database", "Framework"], correct: 1 },
        { question: "CSS da rang qanday beriladi?", options: ["color", "background", "style", "paint"], correct: 0 },
        { question: "CSS da class selector qanday yoziladi?", options: ["#class", ".class", "@class", "*class"], correct: 1 },
        { question: "Margin va padding orasidagi farq nima?", options: ["Farqi yo'q", "Margin - tashqi, padding - ichki", "Padding - tashqi, margin - ichki", "Ikkalasi ham tashqi"], correct: 1 },
        { question: "CSS da ID selector qanday yoziladi?", options: [".id", "#id", "@id", "*id"], correct: 1 },
        { question: "display: flex nima qiladi?", options: ["Blokni yashiradi", "Flexbox layoutni yoqadi", "Matnni markazlashtiradi", "Rangni o'zgartiradi"], correct: 1 },
        { question: "CSS da !important nima uchun ishlatiladi?", options: ["Izoh qoldirish", "Eng yuqori ustunlik berish", "Elementni o'chirish", "Rangni o'zgartirish"], correct: 1 },
        { question: "position: absolute nima qiladi?", options: ["Elementni oddiy joylashtirish", "Elementni mutlaq joylashtirish", "Elementni mahkamlash", "Elementni yashirish"], correct: 1 },
        { question: "CSS da z-index nima uchun ishlatiladi?", options: ["Hajmni o'zgartirish", "Qatlam tartibini belgilash", "Rangni o'zgartirish", "Matnni o'zgartirish"], correct: 1 },
        { question: "Flexbox da justify-content nima qiladi?", options: ["Vertikal joylash", "Gorizontal joylash", "Rang berish", "Hajmni o'zgartirish"], correct: 1 },
        { question: "CSS Grid nima?", options: ["Rasm formati", "Layout tizimi", "Rang palitra", "Shrift turi"], correct: 1 },
        { question: "Media query nima uchun ishlatiladi?", options: ["Audio qo'yish", "Responsive dizayn", "Video qo'yish", "Rang o'zgartirish"], correct: 1 },
        { question: "CSS da hover pseudo-class nima qiladi?", options: ["Bosilganda", "Sichqoncha ustiga kelganda", "Fokusda", "Boshlanganda"], correct: 1 },
        { question: "Box-sizing: border-box nima qiladi?", options: ["Chegarani o'chiradi", "Padding va border hajmga kiritiladi", "Faqat padding kiritiladi", "Hech narsa qilmaydi"], correct: 1 },
        { question: "CSS da transition nima uchun ishlatiladi?", options: ["Animatsiya yaratish", "Rang o'zgartirish", "Matn o'zgartirish", "Hajm o'zgartirish"], correct: 0 },
        { question: "Flexbox da align-items nima qiladi?", options: ["Gorizontal joylash", "Vertikal joylash", "Rang berish", "Hajm o'zgartirish"], correct: 1 },
        { question: "CSS da opacity nima qiladi?", options: ["Rangni o'zgartiradi", "Shaffoflikni belgilaydi", "Hajmni o'zgartiradi", "Joylashuvni o'zgartiradi"], correct: 1 },
        { question: "Position: fixed nima qiladi?", options: ["Oddiy joylash", "Ekranga mahkamlash", "Ota elementga nisbatan", "Yashirish"], correct: 1 },
        { question: "CSS da transform nima uchun ishlatiladi?", options: ["Rang o'zgartirish", "Element transformatsiyasi", "Matn o'zgartirish", "Yashirish"], correct: 1 },
        { question: "Grid-template-columns nima qiladi?", options: ["Qatorlarni belgilaydi", "Ustunlarni belgilaydi", "Rangni belgilaydi", "Hajmni belgilaydi"], correct: 1 },
        { question: "CSS da box-shadow nima uchun ishlatiladi?", options: ["Soya qo'shish", "Rang qo'shish", "Chegara qo'shish", "Matn qo'shish"], correct: 0 },
        { question: "Nth-child() selector nima qiladi?", options: ["Birinchi elementni tanlaydi", "N-chi elementni tanlaydi", "Oxirgi elementni tanlaydi", "Hammasing tanlaydi"], correct: 1 },
        { question: "CSS da inherit qiymati nima qiladi?", options: ["Default qiymat", "Ota elementdan meros oladi", "O'z qiymati", "Hech narsa"], correct: 1 },
        { question: "Flexbox da flex-wrap nima qiladi?", options: ["Elementlarni bir qatorda saqlaydi", "Elementlarni o'rab oladi", "Elementlarni yashiradi", "Elementlarni kattalashtiradi"], correct: 1 },
        { question: "CSS da calc() funksiyasi nima uchun ishlatiladi?", options: ["Rang hisoblash", "Hajm hisoblash", "Vaqt hisoblash", "Matn hisoblash"], correct: 1 }
      ],
      js: [
        { question: "JavaScript nima?", options: ["Markup Language", "Programming Language", "Database", "Framework"], correct: 1 },
        { question: "console.log() nima qiladi?", options: ["O'chiradi", "Chop etadi", "Saqlaydi", "O'zgartiradi"], correct: 1 },
        { question: "let va const orasidagi farq nima?", options: ["Farqi yo'q", "const o'zgarmas", "let o'zgarmas", "Ikkalasi ham o'zgarmas"], correct: 1 },
        { question: "Array yaratish uchun qanday yoziladi?", options: ["[]", "{}", "()", "<>"], correct: 0 },
        { question: "Function qanday yaratiladi?", options: ["function name()", "def name()", "func name()", "create name()"], correct: 0 },
        { question: "== va === orasidagi farq nima?", options: ["Farqi yo'q", "=== qat'iy taqqoslash", "== qat'iy taqqoslash", "Ikkalasi ham bir xil"], correct: 1 },
        { question: "Array uzunligini topish uchun?", options: [".size", ".length", ".count", ".total"], correct: 1 },
        { question: "String uzunligini topish uchun?", options: [".size", ".length", ".count", ".chars"], correct: 1 },
        { question: "if else nima uchun ishlatiladi?", options: ["Loop yaratish", "Shart tekshirish", "Function yaratish", "O'zgaruvchi yaratish"], correct: 1 },
        { question: "For loop qanday yoziladi?", options: ["for(i=0; i<10; i++)", "for i in range(10)", "for(i:10)", "loop(10)"], correct: 0 },
        { question: "Arrow function qanday yoziladi?", options: ["() -> {}", "() => {}", "() :: {}", "() # {}"], correct: 1 },
        { question: "DOM nima?", options: ["Database", "Document Object Model", "Data Object Model", "Digital Object Model"], correct: 1 },
        { question: "getElementById() nima qiladi?", options: ["Class bo'yicha topadi", "ID bo'yicha topadi", "Tag bo'yicha topadi", "Hamma elementni topadi"], correct: 1 },
        { question: "addEventListener() nima uchun ishlatiladi?", options: ["Element qo'shish", "Hodisa qo'shish", "Style qo'shish", "Class qo'shish"], correct: 1 },
        { question: "setTimeout() nima qiladi?", options: ["Kodni to'xtatadi", "Kodni kechiktiradi", "Kodni tezlashtiradi", "Kodni o'chiradi"], correct: 1 },
        { question: "JSON.parse() nima qiladi?", options: ["String ga o'giradi", "Object ga o'giradi", "Array ga o'giradi", "Number ga o'giradi"], correct: 1 },
        { question: "Array.map() nima qiladi?", options: ["Elementlarni filtrlaydi", "Yangi array qaytaradi", "Elementlarni qo'shadi", "Elementlarni o'chiradi"], correct: 1 },
        { question: "Array.filter() nima qiladi?", options: ["Elementlarni map qiladi", "Elementlarni filtrlaydi", "Elementlarni sort qiladi", "Elementlarni reverse qiladi"], correct: 1 },
        { question: "Async/await nima uchun ishlatiladi?", options: ["Sync kod yozish", "Async kod yozish", "Loop yaratish", "Function yaratish"], correct: 1 },
        { question: "Promise nima?", options: ["O'zgaruvchi turi", "Async operatsiya natijaini ifodalaydi", "Loop turi", "Function turi"], correct: 1 },
        { question: "Spread operator qanday yoziladi?", options: ["...", "###", "@@@", "***"], correct: 0 },
        { question: "Destructuring nima?", options: ["Object yaratish", "Object yoki array dan qiymat olish", "Object o'chirish", "Object yangilash"], correct: 1 },
        { question: "Try-catch nima uchun ishlatiladi?", options: ["Loop yaratish", "Xatolarni ushlash", "Function yaratish", "O'zgaruvchi yaratish"], correct: 1 },
        { question: "typeof operator nima qiladi?", options: ["Qiymatni o'zgartiradi", "Qiymat turini aniqlaydi", "Qiymatni o'chiradi", "Qiymatni yangilaydi"], correct: 1 },
        { question: "LocalStorage nima?", options: ["Server xotira", "Brauzer xotirasi", "RAM xotira", "Disk xotira"], correct: 1 }
      ],
      java: [
        { question: "Java nima?", options: ["Interpreted Language", "Compiled Language", "Markup Language", "Styling Language"], correct: 1 },
        { question: "Java da main method qanday yoziladi?", options: ["public static void main(String[] args)", "def main()", "function main()", "void main()"], correct: 0 },
        { question: "Java da class qanday yaratiladi?", options: ["class Name {}", "def Name:", "struct Name", "type Name"], correct: 0 },
        { question: "Java da o'zgaruvchi qanday e'lon qilinadi?", options: ["var x", "int x", "let x", "x = 0"], correct: 1 },
        { question: "System.out.println() nima qiladi?", options: ["O'chiradi", "Chop etadi", "Saqlaydi", "O'qiydi"], correct: 1 },
        { question: "Java da String yaratish uchun?", options: ["String s = 'text'", 'String s = "text"', "string s = 'text'", "str s = 'text'"], correct: 1 },
        { question: "Array uzunligini topish uchun?", options: [".size", ".length", ".count", ".size()"], correct: 1 },
        { question: "Java da if statement qanday yoziladi?", options: ["if (shart)", "if shart:", "if [shart]", "if {shart}"], correct: 0 },
        { question: "Java da for loop qanday yoziladi?", options: ["for(i=0; i<10; i++)", "for i in range(10)", "for(i:10)", "foreach i"], correct: 0 },
        { question: "Java da while loop qanday yoziladi?", options: ["while (shart)", "while shart:", "while [shart]", "loop while"], correct: 0 },
        { question: "Java da class inheritance uchun qaysi keyword ishlatiladi?", options: ["implements", "extends", "inherits", "derives"], correct: 1 },
        { question: "Java da interface qanday implement qilinadi?", options: ["extends", "implements", "uses", "includes"], correct: 1 },
        { question: "Java da abstract class nima?", options: ["Oddiy class", "To'liq bo'lmagan class", "Interface", "Final class"], correct: 1 },
        { question: "Java da private access modifier nima qiladi?", options: ["Hammaga ochiq", "Faqat o'z classida", "Package ichida", "Faqat subclassda"], correct: 1 },
        { question: "Java da static keyword nima qiladi?", options: ["Dynamic yaratadi", "Class darajasida yaratadi", "Private qiladi", "Public qiladi"], correct: 1 },
        { question: "Java da final keyword nima qiladi?", options: ["O'zgartirib bo'ladi", "O'zgartirib bo'lmaydi", "O'chirib bo'ladi", "Hech narsa"], correct: 1 },
        { question: "Java da Exception handling uchun?", options: ["if-else", "try-catch", "switch-case", "do-while"], correct: 1 },
        { question: "Java da ArrayList qanday yaratiladi?", options: ["ArrayList<Type> list = new ArrayList<>()", "Array list = new Array()", "List list = []", "ArrayList list"], correct: 0 },
        { question: "Java da HashMap nima?", options: ["Array", "Key-value juftlik", "List", "Set"], correct: 1 },
        { question: "Java da constructor nima?", options: ["Method", "Object yaratish uchun maxsus method", "Variable", "Class"], correct: 1 },
        { question: "Java da this keyword nima?", options: ["Joriy classni bildiradi", "Ota classni bildiradi", "Hech narsani bildirmaydi", "Child classni bildiradi"], correct: 0 },
        { question: "Java da super keyword nima?", options: ["Joriy classni bildiradi", "Ota classni bildiradi", "Child classni bildiradi", "Hech narsani bildirmaydi"], correct: 1 },
        { question: "Java da method overloading nima?", options: ["Bir xil nom, har xil parametrlar", "Har xil nom, bir xil parametrlar", "Bir xil nom va parametrlar", "Method yaratish"], correct: 0 },
        { question: "Java da method overriding nima?", options: ["Yangi method yaratish", "Ota class methodini qayta yozish", "Method o'chirish", "Method nomi o'zgartirish"], correct: 1 },
        { question: "Java da package nima?", options: ["Class guruhi", "Method guruhi", "Variable guruhi", "Hech narsa"], correct: 0 }
      ],
      react: [
        { question: "React nima?", options: ["Language", "Library", "Framework", "Database"], correct: 1 },
        { question: "JSX nima?", options: ["JavaScript XML", "Java Syntax", "JSON XML", "JavaScript Extension"], correct: 0 },
        { question: "Component qanday yaratiladi?", options: ["function Component()", "def Component()", "class Component", "A va C to'g'ri"], correct: 3 },
        { question: "Props nima?", options: ["State", "Component parametrlari", "Hook", "Function"], correct: 1 },
        { question: "State nima?", options: ["Props", "Component ichki ma'lumotlari", "Hook", "Function"], correct: 1 },
        { question: "useState hook qanday ishlatiladi?", options: ["useState()", "const [state, setState] = useState()", "state()", "createState()"], correct: 1 },
        { question: "useEffect nima uchun ishlatiladi?", options: ["State yaratish", "Side effect lar uchun", "Render qilish", "Component yaratish"], correct: 1 },
        { question: "Virtual DOM nima?", options: ["Haqiqiy DOM", "DOM ning virtual nusxasi", "Database", "Server"], correct: 1 },
        { question: "React da event qanday yoziladi?", options: ["onclick", "onClick", "on-click", "ONCLICK"], correct: 1 },
        { question: "Key prop nima uchun ishlatiladi?", options: ["Style berish", "List elementlarini identifikatsiya qilish", "Props berish", "State yaratish"], correct: 1 },
        { question: "React.Fragment nima uchun ishlatiladi?", options: ["Component yaratish", "Bir nechta elementni qaytarish", "State yaratish", "Props berish"], correct: 1 },
        { question: "useContext hook nima qiladi?", options: ["State yaratadi", "Context dan qiymat oladi", "Effect yaratadi", "Ref yaratadi"], correct: 1 },
        { question: "useRef hook nima uchun ishlatiladi?", options: ["State yaratish", "DOM elementga murojaat qilish", "Effect yaratish", "Context yaratish"], correct: 1 },
        { question: "React Router nima?", options: ["State manager", "Routing library", "UI library", "Testing library"], correct: 1 },
        { question: "React da conditional rendering qanday amalga oshiriladi?", options: ["if-else", "? : operator", "&&", "Hammasi to'g'ri"], correct: 3 },
        { question: "React.memo nima qiladi?", options: ["State saqlaydi", "Component memoization", "Effect yaratadi", "Props beradi"], correct: 1 },
        { question: "useMemo hook nima qiladi?", options: ["State yaratadi", "Qiymatni memoize qiladi", "Effect yaratadi", "Ref yaratadi"], correct: 1 },
        { question: "useCallback hook nima qiladi?", options: ["State yaratadi", "Functionni memoize qiladi", "Effect yaratadi", "Ref yaratadi"], correct: 1 },
        { question: "Controlled component nima?", options: ["React tomonidan boshqariladigan", "Browser tomonidan boshqariladigan", "User tomonidan boshqariladigan", "Hech kim tomonidan boshqarilmaydi"], correct: 0 },
        { question: "Lifting state up nima?", options: ["State ni yuqoriga ko'tarish", "State ni pastga tushirish", "State ni o'chirish", "State yaratish"], correct: 0 },
        { question: "React.Children nima?", options: ["Component bolalari", "Props bolalari", "State bolalari", "Effect bolalari"], correct: 0 },
        { question: "PureComponent nima?", options: ["Oddiy component", "Shallow comparison qiladigan component", "Tez component", "Sekin component"], correct: 1 },
        { question: "React da form qanday boshqariladi?", options: ["Uncontrolled", "Controlled", "A va B to'g'ri", "Hech biri"], correct: 2 },
        { question: "React Hooks qachon chiqdi?", options: ["React 15", "React 16.8", "React 17", "React 18"], correct: 1 },
        { question: "React StrictMode nima qiladi?", options: ["Production mode", "Development warnings", "Test mode", "Debug mode"], correct: 1 }
      ],
      redux: [
        { question: "Redux nima?", options: ["Library", "State management library", "Framework", "Database"], correct: 1 },
        { question: "Store nima?", options: ["Component", "Global state container", "Function", "Hook"], correct: 1 },
        { question: "Action nima?", options: ["Function", "Object describing state change", "Component", "Hook"], correct: 1 },
        { question: "Reducer nima?", options: ["Component", "Pure function", "Hook", "Store"], correct: 1 },
        { question: "Dispatch nima qiladi?", options: ["State yaratadi", "Action yuboradi", "Store yaratadi", "Reducer chaqiradi"], correct: 1 },
        { question: "Redux da state o'zgartirilishi mumkinmi?", options: ["Ha", "Yo'q", "Ba'zan", "Bilmayman"], correct: 1 },
        { question: "combineReducers nima qiladi?", options: ["Reducerlarni birlashtiradi", "Actionlarni birlashtiradi", "Storelarni birlashtiradi", "Hech narsani birlashtirmaydi"], correct: 0 },
        { question: "Redux middleware nima?", options: ["Component", "Action va reducer orasidagi qatlam", "State", "Store"], correct: 1 },
        { question: "Redux Thunk nima uchun ishlatiladi?", options: ["Sync actions", "Async actions", "Components", "Reducers"], correct: 1 },
        { question: "createStore() nima qiladi?", options: ["Action yaratadi", "Store yaratadi", "Reducer yaratadi", "Component yaratadi"], correct: 1 },
        { question: "connect() nima qiladi?", options: ["Component yaratadi", "Redux ni React ga ulaydi", "Store yaratadi", "Action yaratadi"], correct: 1 },
        { question: "mapStateToProps nima qiladi?", options: ["Props yaratadi", "State ni props ga mapping qiladi", "Action yaratadi", "Reducer yaratadi"], correct: 1 },
        { question: "mapDispatchToProps nima qiladi?", options: ["State yaratadi", "Dispatch ni props ga mapping qiladi", "Store yaratadi", "Component yaratadi"], correct: 1 },
        { question: "Redux da immutability muhimmi?", options: ["Yo'q", "Ha", "Ba'zan", "Bilmayman"], correct: 1 },
        { question: "Action creator nima?", options: ["Component", "Action qaytaradigan function", "Reducer", "Store"], correct: 1 },
        { question: "Redux DevTools nima uchun ishlatiladi?", options: ["Production", "Debugging", "Testing", "Building"], correct: 1 },
        { question: "Redux Saga nima?", options: ["Component", "Side effect management library", "State", "Action"], correct: 1 },
        { question: "Redux Toolkit nima?", options: ["Old Redux", "Modern Redux", "Redux alternative", "Redux extension"], correct: 1 },
        { question: "createSlice() nima qiladi?", options: ["Action yaratadi", "Reducer va actionlarni avtomatik yaratadi", "Store yaratadi", "Component yaratadi"], correct: 1 },
        { question: "configureStore() nima qiladi?", options: ["Action yaratadi", "Redux Toolkit store yaratadi", "Reducer yaratadi", "Component yaratadi"], correct: 1 },
        { question: "useSelector hook nima qiladi?", options: ["Action yuboradi", "Store dan state oladi", "Reducer yaratadi", "Store yaratadi"], correct: 1 },
        { question: "useDispatch hook nima qiladi?", options: ["State oladi", "Dispatch function oladi", "Store yaratadi", "Reducer yaratadi"], correct: 1 },
        { question: "Redux da normalizing state nima?", options: ["State ni oddiylashtirish", "State ni strukturalashtirish", "State ni o'chirish", "State yaratish"], correct: 1 },
        { question: "Selector nima?", options: ["Action", "State dan ma'lumot oluvchi function", "Reducer", "Store"], correct: 1 },
        { question: "Redux da time travel debugging nima?", options: ["Tezlashtirish", "Vaqtni orqaga qaytarish va debugging", "O'chirish", "Yaratish"], correct: 1 }
      ],
      tailwind: [
        { question: "Tailwind CSS nima?", options: ["Framework", "Utility-first CSS framework", "Library", "Preprocessor"], correct: 1 },
        { question: "Tailwind da flex class nima qiladi?", options: ["Grid yaratadi", "Flexbox yaratadi", "Block yaratadi", "Inline yaratadi"], correct: 1 },
        { question: "p-4 class nima qiladi?", options: ["Padding 4px", "Padding 1rem", "Padding 4rem", "Margin 4px"], correct: 1 },
        { question: "m-4 class nima qiladi?", options: ["Padding 4px", "Margin 1rem", "Margin 4px", "Padding 1rem"], correct: 1 },
        { question: "text-center nima qiladi?", options: ["Chapga joylashtiradi", "Markazga joylashtiradi", "O'ngga joylashtiradi", "Pastga joylashtiradi"], correct: 1 },
        { question: "bg-blue-500 nima qiladi?", options: ["Matn rangini ko'k qiladi", "Fon rangini ko'k qiladi", "Chegarani ko'k qiladi", "Soyani ko'k qiladi"], correct: 1 },
        { question: "hover: prefixi nima uchun ishlatiladi?", options: ["Click holatida", "Hover holatida", "Focus holatida", "Active holatida"], correct: 1 },
        { question: "md: prefixi nima uchun ishlatiladi?", options: ["Mobile", "Tablet va yuqori", "Desktop", "Kichik telefon"], correct: 1 },
        { question: "grid-cols-3 nima qiladi?", options: ["3 qator yaratadi", "3 ustun yaratadi", "3 element yaratadi", "3 block yaratadi"], correct: 1 },
        { question: "space-x-4 nima qiladi?", options: ["Vertikal oraliq", "Gorizontal oraliq", "Padding", "Margin"], correct: 1 },
        { question: "rounded-lg nima qiladi?", options: ["Kvadrat burchak", "Yumaloq burchak", "To'g'ri burchak", "Burchak yo'q"], correct: 1 },
        { question: "shadow-md nima qiladi?", options: ["Chegara qo'shadi", "Soya qo'shadi", "Rang qo'shadi", "Matn qo'shadi"], correct: 1 },
        { question: "w-full nima qiladi?", options: ["Yarim kenglik", "To'liq kenglik", "Kichik kenglik", "Katta kenglik"], correct: 1 },
        { question: "h-screen nima qiladi?", options: ["100px balandlik", "Ekran balandligi", "50% balandlik", "Auto balandlik"], correct: 1 },
        { question: "flex-col nima qiladi?", options: ["Gorizontal qator", "Vertikal ustun", "Grid", "Block"], correct: 1 },
        { question: "justify-between nima qiladi?", options: ["Boshi va oxiriga joylashtiradi", "Markazga joylashtiradi", "Chapga joylashtiradi", "O'ngga joylashtiradi"], correct: 0 },
        { question: "items-center nima qiladi?", options: ["Gorizontal markazlash", "Vertikal markazlash", "Ikkalasi ham", "Hech biri"], correct: 1 },
        { question: "absolute positioning uchun qaysi class?", options: ["relative", "absolute", "fixed", "static"], correct: 1 },
        { question: "z-10 nima qiladi?", options: ["Kenglik", "Balandlik", "Z-index", "Opacity"], correct: 2 },
        { question: "opacity-50 nima qiladi?", options: ["100% shaffoflik", "50% shaffoflik", "0% shaffoflik", "25% shaffoflik"], correct: 1 },
        { question: "transition nima uchun ishlatiladi?", options: ["Animatsiya", "Silliq o'tish", "Transform", "Rotate"], correct: 1 },
        { question: "dark: prefixi nima uchun ishlatiladi?", options: ["Och rejim", "Qorong'u rejim", "Normal rejim", "Test rejim"], correct: 1 },
        { question: "border-2 nima qiladi?", options: ["1px chegara", "2px chegara", "4px chegara", "8px chegara"], correct: 1 },
        { question: "font-bold nima qiladi?", options: ["Oddiy matn", "Qalin matn", "Yupqa matn", "Italic matn"], correct: 1 },
        { question: "text-xl nima qiladi?", options: ["Kichik matn", "Katta matn", "Oddiy matn", "Juda katta matn"], correct: 1 }
      ],
      "c++": [
        { question: "C++ nima?", options: ["Interpreted", "Compiled language", "Scripting", "Markup"], correct: 1 },
        { question: "Main function qanday yoziladi?", options: ["int main()", "void main()", "main()", "function main()"], correct: 0 },
        { question: "cout nima uchun ishlatiladi?", options: ["Input", "Output", "Loop", "Condition"], correct: 1 },
        { question: "cin nima uchun ishlatiladi?", options: ["Output", "Input", "Loop", "Condition"], correct: 1 },
        { question: "O'zgaruvchi e'lon qilish uchun?", options: ["var x", "int x", "let x", "x = 0"], correct: 1 },
        { question: "C++ da pointer nima?", options: ["O'zgaruvchi", "Manzil saqlaydi", "Function", "Loop"], correct: 1 },
        { question: "& operator nima qiladi?", options: ["Ko'paytiradi", "Manzilni qaytaradi", "Qo'shadi", "Bo'ladi"], correct: 1 },
        { question: "* operator pointer da nima qiladi?", options: ["Ko'paytiradi", "Dereference qiladi", "Qo'shadi", "Bo'ladi"], correct: 1 },
        { question: "Array qanday e'lon qilinadi?", options: ["int arr[]", "array arr", "list arr", "vector arr"], correct: 0 },
        { question: "String qanday e'lon qilinadi?", options: ["str s", "string s", "String s", "text s"], correct: 1 },
        { question: "Class qanday yaratiladi?", options: ["class Name {}", "struct Name", "def Name:", "type Name"], correct: 0 },
        { question: "Constructor nima?", options: ["Method", "Maxsus method", "Variable", "Loop"], correct: 1 },
        { question: "Destructor nima?", options: ["Constructor", "Object o'chirganda chaqiriladi", "Method", "Variable"], correct: 1 },
        { question: "Public access specifier nima qiladi?", options: ["Yopiq", "Hammaga ochiq", "Faqat classda", "Faqat packageda"], correct: 1 },
        { question: "Private access specifier nima qiladi?", options: ["Hammaga ochiq", "Faqat classda", "Packageda", "Hamma joyda"], correct: 1 },
        { question: "Protected access specifier nima qiladi?", options: ["Hammaga ochiq", "Class va subclassda", "Faqat classda", "Hamma joyda"], correct: 1 },
        { question: "Inheritance qanday amalga oshiriladi?", options: ["extends", ": (colon)", "implements", "inherits"], correct: 1 },
        { question: "Virtual function nima?", options: ["Oddiy function", "Override qilinadigan function", "Static function", "Inline function"], correct: 1 },
        { question: "Polymorphism nima?", options: ["Bir shakl", "Ko'p shakl", "Meros", "Inkapsulyatsiya"], correct: 1 },
        { question: "Template nima uchun ishlatiladi?", options: ["Generic programming", "Specific programming", "Object programming", "Structured programming"], correct: 0 },
        { question: "STL nima?", options: ["Language", "Standard Template Library", "Framework", "Database"], correct: 1 },
        { question: "Vector nima?", options: ["Array", "Dynamic array", "List", "Stack"], correct: 1 },
        { question: "Map nima?", options: ["Array", "Key-value pair", "List", "Vector"], correct: 1 },
        { question: "Reference nima?", options: ["Pointer", "Alias", "Variable", "Function"], correct: 1 },
        { question: "Exception handling qanday amalga oshiriladi?", options: ["if-else", "try-catch", "switch-case", "do-while"], correct: 1 }
      ]
    };

    res.json(questions[subject] || []);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// O'yin natijasini saqlash
router.post('/play', authenticateToken, async (req, res) => {
  try {
    const { subject, score, coinsEarned } = req.body;
    const userId = req.user.id;

    // Bugun o'ynagan bo'lsa
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const lastGame = await YoyoGame.findOne({
      userId,
      subject,
      lastPlayedDate: { $gte: today }
    });

    let canEarn = true;
    if (lastGame) {
      canEarn = false; // Bugun allaqachon o'ynagan
    }

    const game = new YoyoGame({
      userId,
      subject,
      score,
      coinsEarned: canEarn ? coinsEarned : 0,
      canEarnCoins: canEarn
    });

    await game.save();

    // Agar coin olsa, uyga qo'shamiz
    if (canEarn && coinsEarned > 0) {
      const house = await House.findOne({ userId });
      if (house) {
        house.coins += coinsEarned;
        await house.save();
      }
    }

    res.json({ 
      message: 'O\'yin natijalari saqlandi', 
      game,
      earned: canEarn
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// O'yin statistikasini olish
router.get('/stats', authenticateToken, async (req, res) => {
  try {
    const stats = await YoyoGame.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .limit(10);
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
