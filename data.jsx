// data.jsx — Real lesson content, questions and badges

// ─── LESSON CONTENT (rich HTML per topic) ────────────────────────────────────
const CONTENT = {
  basic: {
    name: 'Basic', emoji: '🌱',
    description: 'Perfecto para comenzar desde cero. Vocabulario esencial, saludos, gramática básica.',
    lessons: [
      {
        id: 'greetings', name: 'Saludos e Información Personal', emoji: '👋', color: 'pink',
        content: `<h3>Saludos Formales</h3><ul>
          <li><strong>Good morning</strong> — Buenos días (hasta las 12 pm)</li>
          <li><strong>Good afternoon</strong> — Buenas tardes (12 pm–6 pm)</li>
          <li><strong>Good evening</strong> — Buenas noches (después de las 6 pm)</li>
          <li><strong>How are you?</strong> — ¿Cómo estás?</li>
          <li><strong>Nice to meet you</strong> — Mucho gusto</li></ul>
          <h3>Saludos Informales</h3><ul>
          <li><strong>Hi / Hello</strong> — Hola</li>
          <li><strong>What's up?</strong> — ¿Qué tal?</li>
          <li><strong>How's it going?</strong> — ¿Cómo va?</li></ul>
          <h3>Despedidas</h3><ul>
          <li><strong>Goodbye</strong> — Adiós (formal)</li>
          <li><strong>Bye / Bye-bye</strong> — Adiós (informal)</li>
          <li><strong>See you later</strong> — Te veo luego</li>
          <li><strong>Take care</strong> — Cuídate</li></ul>
          <h3>Información Personal</h3><ul>
          <li><strong>What's your name?</strong> — ¿Cuál es tu nombre?</li>
          <li><strong>My name is...</strong> — Mi nombre es...</li>
          <li><strong>Where are you from?</strong> — ¿De dónde eres?</li>
          <li><strong>I'm from Chile</strong> — Soy de Chile</li>
          <li><strong>How old are you?</strong> — ¿Cuántos años tienes?</li></ul>`
      },
      {
        id: 'colors-numbers', name: 'Colores y Números', emoji: '🌈', color: 'yellow',
        content: `<h3>Colores Básicos</h3><ul>
          <li><strong>Red</strong> — Rojo &nbsp;|&nbsp; <strong>Blue</strong> — Azul &nbsp;|&nbsp; <strong>Yellow</strong> — Amarillo</li>
          <li><strong>Green</strong> — Verde &nbsp;|&nbsp; <strong>Black</strong> — Negro &nbsp;|&nbsp; <strong>White</strong> — Blanco</li>
          <li><strong>Pink</strong> — Rosa &nbsp;|&nbsp; <strong>Purple</strong> — Morado &nbsp;|&nbsp; <strong>Orange</strong> — Naranja</li>
          <li><strong>Gray</strong> — Gris &nbsp;|&nbsp; <strong>Brown</strong> — Café</li></ul>
          <h3>Números 0–20</h3>
          <p>zero, one, two, three, four, five, six, seven, eight, nine, ten</p>
          <p>eleven, twelve, thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen, twenty</p>
          <h3>Números mayores</h3>
          <p><strong>twenty-one, thirty, forty, fifty, sixty, seventy, eighty, ninety, one hundred</strong></p>
          <p>💡 Usa guión para compuestos: twenty-<strong>five</strong> (25)</p>`
      },
      {
        id: 'alphabet', name: 'El Alfabeto', emoji: '🔤', color: 'lavender',
        content: `<h3>El Alfabeto Inglés (26 letras)</h3>
          <p style="font-size:1.1rem;letter-spacing:.12em;font-weight:700">A B C D E F G H I J K L M N O P Q R S T U V W X Y Z</p>
          <h3>Expresiones Útiles en Clase</h3><ul>
          <li><strong>How do you spell...?</strong> — ¿Cómo se deletrea...?</li>
          <li><strong>Can you repeat that?</strong> — ¿Puedes repetir eso?</li>
          <li><strong>What does ... mean?</strong> — ¿Qué significa...?</li>
          <li><strong>Speak slowly please</strong> — Habla lentamente por favor</li></ul>`
      },
      {
        id: 'family', name: 'La Familia', emoji: '👨‍👩‍👧‍👦', color: 'mint',
        content: `<h3>Miembros de la Familia</h3><ul>
          <li><strong>Mother / Mom</strong> — Mamá &nbsp;|&nbsp; <strong>Father / Dad</strong> — Papá</li>
          <li><strong>Sister</strong> — Hermana &nbsp;|&nbsp; <strong>Brother</strong> — Hermano</li>
          <li><strong>Grandmother / Grandma</strong> — Abuela &nbsp;|&nbsp; <strong>Grandfather / Grandpa</strong> — Abuelo</li>
          <li><strong>Cousin</strong> — Primo/a &nbsp;|&nbsp; <strong>Uncle</strong> — Tío &nbsp;|&nbsp; <strong>Aunt</strong> — Tía</li>
          <li><strong>Son</strong> — Hijo &nbsp;|&nbsp; <strong>Daughter</strong> — Hija</li></ul>
          <h3>Ejemplo de conversación</h3>
          <p><strong>A:</strong> Do you have brothers or sisters?</p>
          <p><strong>B:</strong> Yes, I have one brother and two sisters.</p>`
      },
      {
        id: 'time', name: 'La Hora', emoji: '🕐', color: 'cyan',
        content: `<h3>Cómo preguntar la hora</h3><ul>
          <li><strong>What time is it?</strong> — ¿Qué hora es?</li></ul>
          <h3>Cómo responder</h3><ul>
          <li><strong>It's one o'clock</strong> — Es la una en punto</li>
          <li><strong>It's 3:15 / quarter past three</strong> — Las tres y cuarto</li>
          <li><strong>It's 4:30 / half past four</strong> — Las cuatro y media</li>
          <li><strong>It's 5:45 / quarter to six</strong> — Las seis menos cuarto</li></ul>
          <h3>Partes del día</h3><ul>
          <li><strong>in the morning</strong> — por la mañana</li>
          <li><strong>in the afternoon</strong> — por la tarde</li>
          <li><strong>at night</strong> — de noche</li></ul>`
      },
      {
        id: 'to-be', name: 'Verbo TO BE (Presente)', emoji: '✨', color: 'pink',
        content: `<h3>Conjugación de TO BE</h3><ul>
          <li><strong>I am</strong> — Yo soy/estoy</li>
          <li><strong>You are</strong> — Tú eres/estás</li>
          <li><strong>He / She / It is</strong> — Él/Ella es/está</li>
          <li><strong>We / You / They are</strong> — Somos/Están</li></ul>
          <h3>Ejemplos</h3><ul>
          <li><strong>I am happy</strong> — Soy feliz</li>
          <li><strong>She is a student</strong> — Ella es estudiante</li>
          <li><strong>They are from Chile</strong> — Son de Chile</li></ul>
          <h3>Negación</h3><ul>
          <li><strong>I am not / I'm not</strong></li>
          <li><strong>He is not / He isn't</strong></li>
          <li><strong>They are not / They aren't</strong></li></ul>`
      },
      {
        id: 'simple-present', name: 'Simple Present', emoji: '⭐', color: 'yellow',
        content: `<h3>¿Qué es Simple Present?</h3>
          <p>Acciones habituales y verdades generales.</p>
          <h3>Formación — Afirmativo</h3>
          <p><strong>Subject + Verb (+s/es en 3ª persona)</strong></p><ul>
          <li><strong>I work / You work / We work / They work</strong></li>
          <li><strong>He works / She works / It works</strong></li></ul>
          <h3>Negativo</h3><ul>
          <li><strong>I don't work</strong> &nbsp;|&nbsp; <strong>He doesn't work</strong></li></ul>
          <h3>Palabras Clave</h3>
          <p>always, usually, often, sometimes, never, every day</p>
          <h3>Ejemplos</h3><ul>
          <li><strong>I like pizza</strong> — Me gusta la pizza</li>
          <li><strong>She plays soccer</strong> — Ella juega fútbol</li></ul>`
      },
      {
        id: 'possessives', name: 'Adjetivos Posesivos', emoji: '💝', color: 'lavender',
        content: `<h3>Adjetivos Posesivos</h3><ul>
          <li><strong>my</strong> — mi/mis &nbsp;|&nbsp; <strong>your</strong> — tu/tus</li>
          <li><strong>his</strong> — su (de él) &nbsp;|&nbsp; <strong>her</strong> — su (de ella)</li>
          <li><strong>its</strong> — su (cosa/animal)</li>
          <li><strong>our</strong> — nuestro/a &nbsp;|&nbsp; <strong>their</strong> — su (de ellos)</li></ul>
          <h3>Ejemplos</h3><ul>
          <li><strong>This is my book</strong> — Este es mi libro</li>
          <li><strong>What is your name?</strong> — ¿Cuál es tu nombre?</li>
          <li><strong>Their car is red</strong> — Su auto es rojo</li></ul>`
      },
      {
        id: 'there-is-are', name: 'There Is / There Are', emoji: '📍', color: 'mint',
        content: `<h3>Uso</h3>
          <p>Se usa para indicar la existencia de algo en un lugar.</p>
          <h3>Regla básica</h3><ul>
          <li><strong>There is</strong> — Hay (singular)</li>
          <li><strong>There are</strong> — Hay (plural)</li></ul>
          <h3>Ejemplos</h3><ul>
          <li><strong>There is a cat in the house</strong> — Hay un gato en la casa</li>
          <li><strong>There are books on the table</strong> — Hay libros en la mesa</li></ul>
          <h3>Negativo y Pregunta</h3><ul>
          <li><strong>There isn't a cat / There aren't books</strong></li>
          <li><strong>Is there a cat? / Are there books?</strong></li></ul>`
      },
      {
        id: 'quantifiers', name: 'Cuantificadores', emoji: '📊', color: 'cyan',
        content: `<h3>Palabras para Expresar Cantidad</h3><ul>
          <li><strong>some</strong> — algunos/as &nbsp;|&nbsp; <strong>any</strong> — ninguno (negativas/preguntas)</li>
          <li><strong>many</strong> — muchos (contables) &nbsp;|&nbsp; <strong>much</strong> — mucho (incontables)</li>
          <li><strong>a lot of</strong> — muchos/mucho &nbsp;|&nbsp; <strong>a few</strong> — pocos &nbsp;|&nbsp; <strong>a little</strong> — poco</li></ul>
          <h3>Con Contables</h3>
          <p>many books, some apples, a few students, no cars</p>
          <h3>Con Incontables</h3>
          <p>much milk, some water, a little sugar, a lot of time</p>`
      }
    ]
  },
  intermediate: {
    name: 'Intermediate', emoji: '🌟',
    description: 'Para quienes dominan lo básico. Tiempos verbales, comparativos y más.',
    lessons: [
      {
        id: 'present-continuous', name: 'Present Continuous', emoji: '⚡', color: 'cyan',
        content: `<h3>¿Qué es Present Continuous?</h3>
          <p>Acciones que ocurren en este momento exacto.</p>
          <h3>Formación</h3>
          <p><strong>Subject + am/is/are + Verb(-ing)</strong></p><ul>
          <li><strong>I am studying</strong> — Estoy estudiando</li>
          <li><strong>You are working</strong> — Estás trabajando</li>
          <li><strong>He / She is sleeping</strong> — Está durmiendo</li>
          <li><strong>We / They are playing</strong> — Estamos/Están jugando</li></ul>
          <h3>Negativo y Pregunta</h3><ul>
          <li><strong>I'm not studying</strong> &nbsp;|&nbsp; <strong>Are you studying?</strong></li></ul>
          <h3>Palabras Clave</h3>
          <p>now, right now, at the moment, currently, today</p>`
      },
      {
        id: 'simple-past', name: 'Simple Past', emoji: '⏰', color: 'pink',
        content: `<h3>¿Qué es Simple Past?</h3>
          <p>Acciones que terminaron en el pasado.</p>
          <h3>Verbos Regulares (+ed)</h3><ul>
          <li>work → <strong>worked</strong> &nbsp;|&nbsp; play → <strong>played</strong> &nbsp;|&nbsp; want → <strong>wanted</strong></li></ul>
          <h3>Verbos Irregulares (memorizar)</h3><ul>
          <li>go → <strong>went</strong> &nbsp;|&nbsp; have → <strong>had</strong> &nbsp;|&nbsp; eat → <strong>ate</strong></li>
          <li>see → <strong>saw</strong> &nbsp;|&nbsp; take → <strong>took</strong> &nbsp;|&nbsp; make → <strong>made</strong></li></ul>
          <h3>Negativo y Pregunta</h3><ul>
          <li><strong>I didn't work</strong> &nbsp;|&nbsp; <strong>Did you work?</strong></li>
          <li><strong>Where did you go?</strong> — ¿Dónde fuiste?</li></ul>`
      },
      {
        id: 'verb-to-be-past', name: 'To Be en el Pasado', emoji: '🕰️', color: 'lavender',
        content: `<h3>Conjugación</h3><ul>
          <li><strong>I was</strong> — Yo era/estaba</li>
          <li><strong>You were</strong> — Tú eras/estabas</li>
          <li><strong>He / She / It was</strong> — Él/Ella era/estaba</li>
          <li><strong>We / You / They were</strong> — Éramos/Estaban</li></ul>
          <h3>Ejemplos</h3><ul>
          <li><strong>I was happy</strong> — Yo era feliz</li>
          <li><strong>They were at home</strong> — Estaban en casa</li></ul>
          <h3>Negativo y Pregunta</h3><ul>
          <li><strong>I wasn't / He wasn't / They weren't</strong></li>
          <li><strong>Were you happy? / Where was she?</strong></li></ul>`
      }
    ]
  }
};

// ─── QUESTIONS ORGANIZED BY LESSON ───────────────────────────────────────────
const QUESTIONS_BY_LESSON = {
  basic: {
    greetings: [
      { id:1,  q:'¿Cuál es la forma correcta de saludar formalmente en la mañana?', options:['Good morning','Good afternoon','Good night','Hi there'], correct:0, hint:'Piensa en la hora del día. La mañana es antes del mediodía.', explanation:'"Good morning" se usa hasta las 12 PM. "Good afternoon" es para la tarde.' },
      { id:2,  q:'Completa: "Nice to ___ you"', options:['meet','know','see','hear'], correct:0, hint:'Es una frase cuando conoces a alguien por primera vez.', explanation:'"Nice to meet you" es la expresión estándar para presentarse.' },
      { id:3,  q:'¿Cuál es una despedida informal?', options:['See you later','Goodbye','Take care','It was nice to meet you'], correct:0, hint:'Elige la opción más casual y amigable.', explanation:'"See you later" es más informal que "Goodbye".' },
      { id:4,  q:'Pregunta a alguien su nombre en inglés:', options:["What's your name?",'What is name?','Your name is?','Do you have a name?'], correct:0, hint:'Necesitas un verbo de pregunta correcto.', explanation:'"What\'s your name?" es la forma correcta.' },
      { id:5,  q:"¿De dónde eres? Responde: \"I'm from ___\"", options:['Chile','the Chile','a Chile','Chile country'], correct:0, hint:'Los nombres de países no necesitan artículos.', explanation:"Se dice \"I'm from Chile\" sin artículos." },
      { id:6,  q:'¿Cuál es el saludo formal para la tarde?', options:['Good afternoon','Good evening','Good morning','Good day'], correct:0, hint:'La tarde es entre el mediodía y las 6 PM.', explanation:'"Good afternoon" se usa de 12 PM a 6 PM.' },
      { id:7,  q:'¿Cómo preguntas la edad de alguien?', options:['How old are you?','What age are you?','How years do you have?','How many years?'], correct:0, hint:'Usa "how old"', explanation:'"How old are you?" es la forma correcta.' },
      { id:8,  q:'Completa: "My name ___ Maria"', options:['is','am','are','be'], correct:0, hint:'Con nombre singular usamos "is".', explanation:'"My name is Maria" es correcto.' },
      { id:9,  q:'¿Cuál es el saludo más casual?', options:['Hi','Good morning','Nice to meet you','How do you do?'], correct:0, hint:'Busca la opción más corta e informal.', explanation:'"Hi" es el saludo más casual.' },
      { id:10, q:'En respuesta a "How are you?", ¿qué dices?', options:["I'm fine, thank you","I'm hello","I'm goodbye","I'm name"], correct:0, hint:'Describe tu estado con una palabra descriptiva.', explanation:'"I\'m fine, thank you" es una respuesta apropiada.' },
    ],
    'colors-numbers': [
      { id:11, q:'¿Cuál es el color del cielo?', options:['blue','green','yellow','white'], correct:0, hint:'Piensa en un día claro y soleado.', explanation:'"Blue" es azul. El cielo es típicamente azul.' },
      { id:12, q:'¿Cuál es el número 25 en inglés?', options:['twenty-five','two-five','twenty five','five twenty'], correct:0, hint:'Los números compuestos se escriben con guión.', explanation:'Se escribe "twenty-five" con guión.' },
      { id:13, q:'El color de la nieve es ___', options:['white','blue','gray','black'], correct:0, hint:'Blanco es white en inglés.', explanation:'"White" es blanco.' },
      { id:14, q:'¿Cuál es el número 13 en inglés?', options:['thirteen','three-teen','thirtheen','ten-three'], correct:0, hint:'Es un número del 10-19.', explanation:'"Thirteen" es 13.' },
      { id:15, q:'El color de la sangre es ___', options:['red','orange','pink','purple'], correct:0, hint:'Rojo es red en inglés.', explanation:'"Red" es rojo.' },
      { id:16, q:'¿Cuál es el número 100?', options:['one hundred','one thousand','ten hundred','hundred one'], correct:0, hint:'Cien es one hundred.', explanation:'"One hundred" es 100.' },
      { id:17, q:'Completa: "The grass is ___"', options:['green','blue','yellow','brown'], correct:0, hint:'El pasto es verde.', explanation:'"Green" es verde.' },
      { id:18, q:'¿Cuál es el opuesto de "white"?', options:['black','gray','dark','night'], correct:0, hint:'Piensa en colores opuestos.', explanation:'"Black" es el opuesto de "white".' },
      { id:19, q:'Cuenta: "1, 2, 3, ___, 5"', options:['four','three','two','one'], correct:0, hint:'Después de tres viene cuatro.', explanation:'"Four" es correcto.' },
      { id:20, q:'El color del fuego puede ser ___', options:['red','orange','yellow','all of the above'], correct:3, hint:'El fuego puede ser de varios colores.', explanation:'El fuego puede ser rojo, naranja o amarillo. Todas son válidas.' },
    ],
    alphabet: [
      { id:21, q:'¿Cómo deletreas "apple"?', options:['A-P-P-L-E','A-P-L-E','A-P-P-E','A-P-E'], correct:0, hint:'Manzana tiene dos P seguidas.', explanation:'"Apple" se deletrea A-P-P-L-E.' },
      { id:22, q:'Pregunta por el significado de una palabra:', options:['What does it mean?','What is meaning?','Meaning is what?','Does it mean what?'], correct:0, hint:'Es una pregunta estándar sobre significado.', explanation:'"What does it mean?" es la forma correcta.' },
      { id:23, q:'Para pedir que repitan, dices:', options:['Can you repeat that?','Repeat you can?','Please repeat?','Again say?'], correct:0, hint:'Es una pregunta educada con "Can you".', explanation:'"Can you repeat that?" es correcto.' },
      { id:24, q:'¿Cómo pides a alguien que hable lentamente?', options:['Speak slowly please','Please speak slowly','Both A and B are correct','Slowly speak please'], correct:2, hint:'Hay dos formas válidas en inglés.', explanation:'Ambas son correctas: "Speak slowly please" y "Please speak slowly".' },
      { id:25, q:'La primera letra del alfabeto es ___', options:['A','B','C','D'], correct:0, hint:'Empieza con A.', explanation:'"A" es la primera letra del alfabeto inglés.' },
    ],
    family: [
      { id:26, q:'¿Cuál es la palabra para "madre"?', options:['mother','father','sister','son'], correct:0, hint:'Empieza con "m".', explanation:'"Mother" significa madre.' },
      { id:27, q:'¿Cuál es la palabra para "hermano"?', options:['brother','sister','cousin','nephew'], correct:0, hint:'Empieza con "br".', explanation:'"Brother" significa hermano.' },
      { id:28, q:'¿Cuál es la hermana de tu padre?', options:['aunt','cousin','niece','grandmother'], correct:0, hint:'Piensa en la familia extendida.', explanation:'Tu tía (aunt) es la hermana de tu padre o madre.' },
      { id:29, q:'¿Cuál es la palabra para "primo/a"?', options:['cousin','nephew','sibling','relative'], correct:0, hint:'Hijo/a de tu tío o tía.', explanation:'"Cousin" significa primo o prima.' },
      { id:30, q:'"Son" en español significa ___', options:['hijo','hermano','sobrino','primo'], correct:0, hint:'Hijo varón.', explanation:'"Son" significa hijo.' },
    ],
    time: [
      { id:31, q:'¿Cómo preguntas la hora?', options:['What time is it?','What is time?','Time what is?','How time?'], correct:0, hint:'Comienza con "What time".', explanation:'"What time is it?" es la forma estándar.' },
      { id:32, q:"Si son las 3:00, dices: \"It's ___ o'clock\"", options:['three','3','the three','three PM'], correct:0, hint:'Usa el número como palabra.', explanation:"\"It's three o'clock\" es correcto." },
      { id:33, q:'¿Cuál NO es una hora válida?', options:["It's five o'clock","It's 5:30 AM","It's seventy minutes","It's quarter past three"], correct:2, hint:'Una de estas no es una forma válida.', explanation:'"Seventy minutes" no es una hora válida.' },
      { id:34, q:'3:15 se dice: "It\'s ___ past three"', options:['quarter','fifteen','three','half'], correct:0, hint:'15 minutos es un cuarto.', explanation:'"Quarter past three" es correcto.' },
      { id:35, q:'4:30 se dice: "It\'s ___ past four"', options:['half','thirty','quarter','half-hour'], correct:0, hint:'30 minutos es la mitad.', explanation:'"Half past four" es correcto.' },
    ],
    'to-be': [
      { id:36, q:'Completa: "I ___ happy"', options:['am','is','are','be'], correct:0, hint:'El sujeto es "I" (yo).', explanation:'"I am" es la forma correcta.' },
      { id:37, q:'¿Cuál es la forma correcta?', options:['She is a student','She are a student','She am a student','She be a student'], correct:0, hint:'Con "she" usamos "is".', explanation:'"She is a student" es correcto.' },
      { id:38, q:'Completa: "They ___ from Mexico"', options:['are','is','am','be'], correct:0, hint:'Con "they" usamos "are".', explanation:'"They are from Mexico" es correcto.' },
      { id:39, q:'Completa: "We ___ happy"', options:['are','is','am','be'], correct:0, hint:'Con "we" usamos "are".', explanation:'"We are happy" es correcto.' },
      { id:40, q:'¿Cuál es la negación de "I am happy"?', options:["I am not happy","I'm not happy","I am not happy","All are correct"], correct:3, hint:'Hay múltiples formas válidas.', explanation:'Todas son formas válidas de negar "I am happy".' },
    ],
    'simple-present': [
      { id:41, q:'¿Cuál es la forma correcta para tercera persona?', options:['He works','He work','He are working','He do work'], correct:0, hint:'En presente simple con "he" agregamos "s".', explanation:'"He works" es correcto. Se agrega "s" al verbo.' },
      { id:42, q:'Completa: "Does she ___ pizza?"', options:['like','likes','liking','liked'], correct:0, hint:'Después de "does" el verbo no lleva "s".', explanation:'"Does she like pizza?" es correcto.' },
      { id:43, q:'Completa: "He ___ work"', options:["doesn't","don't","didn't","not"], correct:0, hint:'Tercera persona singular usa "doesn\'t".', explanation:'"He doesn\'t work" es correcto.' },
      { id:44, q:'Completa: "I ___ every day"', options:['eat','eats','eating','am eat'], correct:0, hint:'Primera persona, sin "s".', explanation:'"I eat every day" es correcto.' },
      { id:45, q:'¿Cuál es la pregunta correcta?', options:['Do you like music?','Does you like music?','Are you like music?','You like music?'], correct:0, hint:'Primera y segunda persona usan "do".', explanation:'"Do you like music?" es correcto.' },
    ],
    possessives: [
      { id:46, q:'Completa: "This is ___ book" (mío)', options:['my','me','mine','your'], correct:0, hint:'Es un adjetivo posesivo, va antes del sustantivo.', explanation:'"My" es el adjetivo posesivo correcto.' },
      { id:47, q:'¿Cuál es el adjetivo posesivo para "they"?', options:['their','them','they','theirs'], correct:0, hint:'Empieza con "the".', explanation:'"Their" es el adjetivo posesivo de ellos.' },
      { id:48, q:'Completa: "___ house is big" (de él)', options:['His','Him','He',"His's"], correct:0, hint:'Adjetivo posesivo para "he".', explanation:'"His house is big" es correcto.' },
      { id:49, q:'Completa: "___ country" (nuestro)', options:['Our','Us','Ours',"Our's"], correct:0, hint:'Adjetivo posesivo para nosotros.', explanation:'"Our country" es correcto.' },
      { id:50, q:'Completa: "___ car is red" (de ella)', options:['Her','She','Hers','Him'], correct:0, hint:'Adjetivo posesivo para "she".', explanation:'"Her car is red" es correcto.' },
    ],
    'there-is-are': [
      { id:51, q:'Completa: "There ___ a cat in the house"', options:['is','are','be','am'], correct:0, hint:'"Cat" es singular.', explanation:'"There is" se usa con singular.' },
      { id:52, q:'Completa: "There ___ many books"', options:['are','is','be','am'], correct:0, hint:'"Books" es plural.', explanation:'"There are" se usa con plural.' },
      { id:53, q:'Completa: "There ___ no water"', options:['is','are','am','be'], correct:0, hint:'"Water" es singular e incontable.', explanation:'"There is no water" es correcto.' },
      { id:54, q:'Pregunta: "___ there any people?"', options:['Are','Is','Am','Be'], correct:0, hint:'"People" es plural.', explanation:'"Are there any people?" es correcto.' },
      { id:55, q:'Negación: "There ___ a chair"', options:["isn't","aren't","amn't","ain't"], correct:0, hint:'Singular negativo.', explanation:'"There isn\'t a chair" es correcto.' },
    ],
    quantifiers: [
      { id:56, q:'¿Cuál es correcto con sustantivos contables?', options:['many books','much books','a lot books','some much books'], correct:0, hint:'"Many" se usa con cosas que se pueden contar.', explanation:'"Many" para contables, "much" para incontables.' },
      { id:57, q:'Completa: "There is ___ water"', options:['a lot of','many','a few','much'], correct:0, hint:'"Water" es incontable.', explanation:'"A lot of water" o "some water" son correctos.' },
      { id:58, q:'Pocos estudiantes: "___ students"', options:['A few','Few','A little','Little'], correct:0, hint:'Contables, pequeña cantidad.', explanation:'"A few students" es correcto.' },
      { id:59, q:'Poco azúcar: "___ sugar"', options:['A little','A few','Some','Little'], correct:0, hint:'Incontable, pequeña cantidad.', explanation:'"A little sugar" es correcto.' },
      { id:60, q:'Ningún libro: "___ books"', options:['No','Not','None','Any'], correct:0, hint:'Expresión de cantidad cero.', explanation:'"No books" es correcto.' },
    ]
  },
  intermediate: {
    'present-continuous': [
      { id:1, q:'Completa: "I ___ studying"', options:['am','is','are','be'], correct:0, hint:'"I" siempre va con "am".', explanation:'"I am studying" es correcto.' },
      { id:2, q:'¿Cuál es la forma correcta?', options:['What are you doing?','What is you doing?','What am you doing?','What do you doing?'], correct:0, hint:'Con "you" en presente continuo usamos "are".', explanation:'"What are you doing?" es correcto.' },
      { id:3, q:'Completa: "He ___ not working"', options:['is','am','are','be'], correct:0, hint:'Con "he" usamos "is".', explanation:'"He is not working" es correcto.' },
      { id:4, q:'Completa: "They ___ playing"', options:['are','is','am','be'], correct:0, hint:'Con "they" usamos "are".', explanation:'"They are playing" es correcto.' },
      { id:5, q:'¿Cuál palabra clave indica presente continuo?', options:['now','yesterday','always','never'], correct:0, hint:'Indica el momento exacto de hablar.', explanation:'"Now" indica presente continuo.' },
    ],
    'simple-past': [
      { id:6, q:'Completa: "I ___ yesterday"', options:['worked','work','was work','did work'], correct:0, hint:'Verbo regular + -ed en pasado.', explanation:'"I worked yesterday" es correcto.' },
      { id:7, q:'¿Cuál es el pasado irregular de "go"?', options:['went','goed','going','goes'], correct:0, hint:'No sigue la regla regular.', explanation:'"Went" es el pasado irregular de "go".' },
      { id:8, q:'Completa: "Where did you ___?"', options:['go','went','going','goes'], correct:0, hint:'Después de "did" el verbo va en forma base.', explanation:'"Where did you go?" es correcto.' },
      { id:9, q:'¿Cuál es el pasado de "eat"?', options:['ate','eated','eat','eating'], correct:0, hint:'Verbo irregular.', explanation:'"Ate" es el pasado irregular de "eat".' },
      { id:10, q:'¿Cuál es el pasado de "make"?', options:['made','maked','making','makes'], correct:0, hint:'Verbo irregular.', explanation:'"Made" es el pasado irregular de "make".' },
    ],
    'verb-to-be-past': [
      { id:11, q:'Completa: "I ___ happy yesterday"', options:['was','were','am','is'], correct:0, hint:'"I" en pasado usa "was".', explanation:'"I was happy yesterday" es correcto.' },
      { id:12, q:'Completa: "They ___ at home"', options:['were','was','are','is'], correct:0, hint:'"They" en pasado usa "were".', explanation:'"They were at home" es correcto.' },
      { id:13, q:'Completa: "She ___ a teacher"', options:['was','were','is','am'], correct:0, hint:'"She" en pasado usa "was".', explanation:'"She was a teacher" es correcto.' },
      { id:14, q:'¿Cuál es la negación de "I was happy"?', options:["I wasn't happy","I weren't happy","I didn't was happy","I not was happy"], correct:0, hint:'"Was" + not → wasn\'t.', explanation:'"I wasn\'t happy" es correcto.' },
      { id:15, q:'Completa la pregunta: "___ you tired?"', options:['Were','Was','Are','Did'], correct:0, hint:'"You" en pasado usa "were".', explanation:'"Were you tired?" es correcto.' },
    ]
  }
};

// ─── FULL QUESTION POOL (for mixed tests) ────────────────────────────────────
const QUESTIONS_EXPANDED = {
  basic: [
    ...QUESTIONS_BY_LESSON.basic.greetings,
    ...QUESTIONS_BY_LESSON.basic['colors-numbers'],
    ...QUESTIONS_BY_LESSON.basic.alphabet,
    ...QUESTIONS_BY_LESSON.basic.family,
    ...QUESTIONS_BY_LESSON.basic.time,
    ...QUESTIONS_BY_LESSON.basic['to-be'],
    ...QUESTIONS_BY_LESSON.basic['simple-present'],
    ...QUESTIONS_BY_LESSON.basic.possessives,
    ...QUESTIONS_BY_LESSON.basic['there-is-are'],
    ...QUESTIONS_BY_LESSON.basic.quantifiers,
  ],
  intermediate: [
    ...QUESTIONS_BY_LESSON.intermediate['present-continuous'],
    ...QUESTIONS_BY_LESSON.intermediate['simple-past'],
    ...QUESTIONS_BY_LESSON.intermediate['verb-to-be-past'],
  ]
};

// ─── TOPICS (derived from CONTENT) ───────────────────────────────────────────
const TOPICS = {
  basic:        CONTENT.basic.lessons.map(l => ({ id: l.id, name: l.name, emoji: l.emoji, color: l.color, count: (QUESTIONS_BY_LESSON.basic[l.id] || []).length, desc: '' })),
  intermediate: CONTENT.intermediate.lessons.map(l => ({ id: l.id, name: l.name, emoji: l.emoji, color: l.color, count: (QUESTIONS_BY_LESSON.intermediate[l.id] || []).length, desc: '' }))
};

// ─── BADGES ───────────────────────────────────────────────────────────────────
const BADGES = [
  { id:'first-test',    icon:'🎯', name:'Primer Test',      desc:'Completaste tu primer test' },
  { id:'perfect-score', icon:'💯', name:'¡Perfección!',      desc:'Sacaste 100% en un test' },
  { id:'good-score',    icon:'✅', name:'Muy Bien',          desc:'Sacaste 90% o más' },
  { id:'consistent',    icon:'📈', name:'Consistencia',      desc:'Completaste 5 tests' },
  { id:'dedicated',     icon:'🔥', name:'Dedicada',          desc:'Completaste 10 tests' },
  { id:'master',        icon:'👑', name:'Maestra del Inglés',desc:'Completaste 20 tests' },
  { id:'blitz-queen',   icon:'⚡', name:'Blitz Queen',       desc:'Ganaste un test Blitz' },
  { id:'perfect-10',    icon:'⭐', name:'10 Perfectos',      desc:'10 tests con 100%' },
];

Object.assign(window, { CONTENT, QUESTIONS_BY_LESSON, QUESTIONS_EXPANDED, TOPICS, BADGES });
