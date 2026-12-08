/* Español interactivo · Aula Digital EIPA
   Para empezar a leer, escribir y hablar en español (alfabetización y primeros pasos, pre-A1 → A1).
   Bloque L: Leer y escribir (vocales y consonantes, en el orden de las fichas de iniciación a la lectura).
   Bloque H: Hablar y entender (español para el día a día).
   Formato como en los demás cursos: textos en pares [español, inglés]; en las preguntas, la primera opción es la correcta
   (se barajan al mostrarlas). Además:
   - learn: pics [[emoji, palabra, inglés]] (tarjetas que se tocan para oír), tiles ["ma", …] (sílabas), lines [[frase, inglés]].
   - quiz: say "texto que se oye", pic "emoji grande en el enunciado", po [[emoji, palabra, inglés]] (opciones con dibujo).
   - trace [[emoji, palabra]]: palabras para repasar con trazo punteado en la ficha impresa.
   Trato de tú. Nada infantil: contextos de la vida diaria en Gran Canaria. */
/* Cifras del examen CCSE (Instituto Cervantes), en un solo sitio: minutos, preguntas, aciertos para «Apto»,
   preguntas por tarea del manual, páginas de cada tarea en el manual 2027 y página oficial. */
const CCSE_FMT = {min:45, items:25, apto:15, porTarea:[10,3,2,3,7],
  pag:{1:"5-26", 2:"27-35", 3:"36-45", 4:"46-69", 5:"70-99"},
  url:"https://cervantes.org/es/examenes/ccse"};
const ES_UNITS = [
/* ======================= L · LEER Y ESCRIBIR ======================= */
{ id:"el1", c:"esp", b:"L", ic:"🅰️", t:["Las vocales","The vowels"],
  goal:["Reconocer, oír y escribir las cinco vocales: a, e, i, o, u.","Recognise, hear and write the five vowels: a, e, i, o, u."],
  learn:[
   {h:["Las cinco vocales","The five vowels"], p:["En español hay cinco vocales: <b>a e i o u</b>. Siempre suenan igual. Toca cada una para oírla.","Spanish has five vowels: <b>a e i o u</b>. They always sound the same. Tap each one to hear it."], tiles:["a","e","i","o","u"]},
   {h:["Mayúsculas y minúsculas","Capital and small letters"], p:["Cada letra tiene dos formas: <b>A a · E e · I i · O o · U u</b>. La mayúscula va al principio del nombre: <b>Ana</b>.","Each letter has two forms: <b>A a · E e · I i · O o · U u</b>. The capital goes at the start of a name: <b>Ana</b>."], tiles:["A","E","I","O","U"]},
   {h:["Palabras que empiezan por vocal","Words that start with a vowel"], pics:[["✈️","avión","plane"],["💶","euro","euro"],["🏝️","isla","island"],["👁️","ojo","eye"],["🍇","uva","grape"]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"avión", po:[["✈️","avión","plane"],["🍇","uva","grape"],["👁️","ojo","eye"]]},
   {q:["Escucha y toca","Listen and tap"], say:"uva", po:[["🍇","uva","grape"],["🏝️","isla","island"],["💶","euro","euro"]]},
   {q:["¿Qué palabra empieza por e?","Which word starts with e?"], po:[["💶","euro","euro"],["🍇","uva","grape"],["✈️","avión","plane"]]},
   {q:["¿Con qué letra empieza?","Which letter does it start with?"], pic:"👁️", o:[["o"],["e"],["i"]]},
   {q:["¿Con qué letra empieza?","Which letter does it start with?"], pic:"🏝️", o:[["i"],["a"],["u"]]},
   {q:["Escucha y toca la letra","Listen and tap the letter"], say:"e", o:[["e"],["a"],["o"]]},
   {q:["Escucha y toca la letra","Listen and tap the letter"], say:"u", o:[["u"],["i"],["o"]]}
  ],
  practice:[["Di las vocales en voz alta con un compañero.","Say the vowels aloud with a classmate."],["Escribe las vocales en tu cuaderno: a e i o u.","Write the vowels in your notebook: a e i o u."],["Busca en la calle un cartel con la letra a.","Find a sign in the street with the letter a."]],
  trace:[["👁️","ojo"],["🍇","uva"],["🏝️","isla"],["💶","euro"]]
},
{ id:"el2", c:"esp", b:"L", ic:"Ⓜ️", t:["La letra m","The letter m"],
  goal:["Leer y escribir ma, me, mi, mo, mu y palabras con m.","Read and write ma, me, mi, mo, mu and words with m."],
  learn:[
   {h:["La m con las vocales","M with the vowels"], p:["Así se escribe: <b>m M</b>. La m con una vocal forma una sílaba. Toca cada sílaba para oírla.","This is how it is written: <b>m M</b>. M with a vowel makes a syllable. Tap each syllable to hear it."], tiles:["ma","me","mi","mo","mu"]},
   {h:["Palabras con m","Words with m"], pics:[["🖐️","mano","hand"],["🏍️","moto","motorbike"],["🗺️","mapa","map"],["🍯","miel","honey"],["🍈","melón","melon"]]},
   {h:["Leemos","Let's read"], lines:[["Mi mano.","My hand."],["Mi moto.","My motorbike."],["Amo a mi mamá.","I love my mum."]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"moto", po:[["🏍️","moto","motorbike"],["🗺️","mapa","map"],["🖐️","mano","hand"]]},
   {q:["Escucha y toca","Listen and tap"], say:"mano", po:[["🖐️","mano","hand"],["🍯","miel","honey"],["🏍️","moto","motorbike"]]},
   {q:["Completa: _pa","Complete: _pa"], pic:"🗺️", o:[["ma"],["mo"],["mu"]]},
   {q:["Completa: _el","Complete: _el"], pic:"🍯", o:[["mi"],["ma"],["me"]]},
   {q:["Completa: _no","Complete: _no"], pic:"🖐️", o:[["ma"],["mo"],["me"]]},
   {q:["Escucha y toca la sílaba","Listen and tap the syllable"], say:"mu", o:[["mu"],["ma"],["mi"]]},
   {q:["¿Qué palabra empieza por m?","Which word starts with m?"], po:[["🏍️","moto","motorbike"],["🍇","uva","grape"],["👁️","ojo","eye"]]}
  ],
  practice:[["Lee en voz alta: ma, me, mi, mo, mu.","Read aloud: ma, me, mi, mo, mu."],["Escribe tres palabras con m en tu cuaderno.","Write three words with m in your notebook."]],
  trace:[["🖐️","mano"],["🏍️","moto"],["🗺️","mapa"],["🍯","miel"]]
},
{ id:"el3", c:"esp", b:"L", ic:"🥔", t:["La letra p","The letter p"],
  goal:["Leer y escribir pa, pe, pi, po, pu y palabras con p.","Read and write pa, pe, pi, po, pu and words with p."],
  learn:[
   {h:["La p con las vocales","P with the vowels"], p:["Así se escribe: <b>p P</b>. Toca cada sílaba para oírla.","This is how it is written: <b>p P</b>. Tap each syllable to hear it."], tiles:["pa","pe","pi","po","pu"]},
   {h:["Palabras con p","Words with p"], pics:[["🥔","papa","potato"],["🍐","pera","pear"],["🦶","pie","foot"],["🍗","pollo","chicken"],["🚪","puerta","door"],["🥖","pan","bread"]]},
   {h:["Leemos","Let's read"], p:["En Canarias, la patata se llama <b>papa</b>. Ojo: <b>papá</b> (con tilde) es el padre.","In the Canary Islands, a potato is called <b>papa</b>. Careful: <b>papá</b> (with an accent) is dad."], lines:[["Papá pela la papa.","Dad peels the potato."],["Pan y pera.","Bread and a pear."],["Mi pie.","My foot."]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"pera", po:[["🍐","pera","pear"],["🥔","papa","potato"],["🥖","pan","bread"]]},
   {q:["Escucha y toca","Listen and tap"], say:"puerta", po:[["🚪","puerta","door"],["🦶","pie","foot"],["🍗","pollo","chicken"]]},
   {q:["Completa: _pa","Complete: _pa"], pic:"🥔", o:[["pa"],["po"],["pe"]]},
   {q:["Completa: _e","Complete: _e"], pic:"🦶", o:[["pi"],["pa"],["pu"]]},
   {q:["Completa: _llo","Complete: _llo"], pic:"🍗", o:[["po"],["pa"],["pe"]]},
   {q:["Escucha y toca la sílaba","Listen and tap the syllable"], say:"pe", o:[["pe"],["pa"],["pu"]]},
   {q:["¿Qué palabra empieza por p?","Which word starts with p?"], po:[["🥖","pan","bread"],["🍯","miel","honey"],["🏝️","isla","island"]]}
  ],
  practice:[["Lee en voz alta: pa, pe, pi, po, pu.","Read aloud: pa, pe, pi, po, pu."],["Busca en el supermercado dos productos con p.","Find two products with p in the supermarket."]],
  trace:[["🥔","papa"],["🦶","pie"],["🥖","pan"],["🍐","pera"]]
},
{ id:"el4", c:"esp", b:"L", ic:"🌙", t:["La letra l","The letter l"],
  goal:["Leer y escribir la, le, li, lo, lu y palabras con l.","Read and write la, le, li, lo, lu and words with l."],
  learn:[
   {h:["La l con las vocales","L with the vowels"], p:["Así se escribe: <b>l L</b>. Toca cada sílaba para oírla.","This is how it is written: <b>l L</b>. Tap each syllable to hear it."], tiles:["la","le","li","lo","lu"]},
   {h:["Palabras con l","Words with l"], pics:[["🌙","luna","moon"],["🥛","leche","milk"],["🍋","limón","lemon"],["📚","libro","book"],["💡","luz","light"]]},
   {h:["Leemos","Let's read"], lines:[["La luna.","The moon."],["Leche y limón.","Milk and lemon."],["Mi libro.","My book."]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"leche", po:[["🥛","leche","milk"],["🍋","limón","lemon"],["🌙","luna","moon"]]},
   {q:["Escucha y toca","Listen and tap"], say:"libro", po:[["📚","libro","book"],["💡","luz","light"],["🥛","leche","milk"]]},
   {q:["Completa: _na","Complete: _na"], pic:"🌙", o:[["lu"],["la"],["li"]]},
   {q:["Completa: _món","Complete: _món"], pic:"🍋", o:[["li"],["le"],["lo"]]},
   {q:["Completa: _z","Complete: _z"], pic:"💡", o:[["lu"],["la"],["le"]]},
   {q:["Escucha y toca la sílaba","Listen and tap the syllable"], say:"lo", o:[["lo"],["la"],["li"]]},
   {q:["¿Qué palabra empieza por l?","Which word starts with l?"], po:[["🍋","limón","lemon"],["🍐","pera","pear"],["🏍️","moto","motorbike"]]}
  ],
  practice:[["Lee en voz alta: la, le, li, lo, lu.","Read aloud: la, le, li, lo, lu."],["Escribe tu lista: leche, limón, pan.","Write your list: milk, lemon, bread."]],
  trace:[["🌙","luna"],["🥛","leche"],["📚","libro"],["🍋","limón"]]
},
{ id:"el5", c:"esp", b:"L", ic:"☀️", t:["La letra s","The letter s"],
  goal:["Leer y escribir sa, se, si, so, su y palabras con s.","Read and write sa, se, si, so, su and words with s."],
  learn:[
   {h:["La s con las vocales","S with the vowels"], p:["Así se escribe: <b>s S</b>. Toca cada sílaba para oírla.","This is how it is written: <b>s S</b>. Tap each syllable to hear it."], tiles:["sa","se","si","so","su"]},
   {h:["Palabras con s","Words with s"], pics:[["☀️","sol","sun"],["🧂","sal","salt"],["🍲","sopa","soup"],["🪑","silla","chair"],["🛋️","sofá","sofa"],["🍉","sandía","watermelon"]]},
   {h:["Leemos","Let's read"], lines:[["Sopa con sal.","Soup with salt."],["Sale el sol.","The sun comes out."],["Mi silla.","My chair."]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"sopa", po:[["🍲","sopa","soup"],["🧂","sal","salt"],["☀️","sol","sun"]]},
   {q:["Escucha y toca","Listen and tap"], say:"silla", po:[["🪑","silla","chair"],["🛋️","sofá","sofa"],["🍉","sandía","watermelon"]]},
   {q:["Completa: _l","Complete: _l"], pic:"☀️", o:[["so"],["sa"],["su"]]},
   {q:["Completa: _fá","Complete: _fá"], pic:"🛋️", o:[["so"],["se"],["sa"]]},
   {q:["Completa: _ndía","Complete: _ndía"], pic:"🍉", o:[["sa"],["se"],["si"]]},
   {q:["Escucha y toca la sílaba","Listen and tap the syllable"], say:"su", o:[["su"],["so"],["si"]]},
   {q:["¿Qué palabra empieza por s?","Which word starts with s?"], po:[["🧂","sal","salt"],["🥛","leche","milk"],["🦶","pie","foot"]]}
  ],
  practice:[["Lee en voz alta: sa, se, si, so, su.","Read aloud: sa, se, si, so, su."],["Escribe tres cosas de tu casa con s.","Write three things in your home with s."]],
  trace:[["☀️","sol"],["🧂","sal"],["🍲","sopa"],["🪑","silla"]]
},
{ id:"el6", c:"esp", b:"L", ic:"🍅", t:["La letra t","The letter t"],
  goal:["Leer y escribir ta, te, ti, to, tu y palabras con t.","Read and write ta, te, ti, to, tu and words with t."],
  learn:[
   {h:["La t con las vocales","T with the vowels"], p:["Así se escribe: <b>t T</b>. Toca cada sílaba para oírla.","This is how it is written: <b>t T</b>. Tap each syllable to hear it."], tiles:["ta","te","ti","to","tu"]},
   {h:["Palabras con t","Words with t"], pics:[["🍅","tomate","tomato"],["☕","taza","cup"],["📞","teléfono","phone"],["🚕","taxi","taxi"],["🍵","té","tea"]]},
   {h:["Leemos","Let's read"], lines:[["Un té en la taza.","A tea in the cup."],["Tomate y pan.","Tomato and bread."],["Mi teléfono.","My phone."]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"taxi", po:[["🚕","taxi","taxi"],["📞","teléfono","phone"],["🍅","tomate","tomato"]]},
   {q:["Escucha y toca","Listen and tap"], say:"tomate", po:[["🍅","tomate","tomato"],["☕","taza","cup"],["🍵","té","tea"]]},
   {q:["Completa: _za","Complete: _za"], pic:"☕", o:[["ta"],["to"],["te"]]},
   {q:["Completa: _léfono","Complete: _léfono"], pic:"📞", o:[["te"],["ti"],["ta"]]},
   {q:["Completa: _mate","Complete: _mate"], pic:"🍅", o:[["to"],["ta"],["tu"]]},
   {q:["Escucha y toca la sílaba","Listen and tap the syllable"], say:"ti", o:[["ti"],["te"],["tu"]]},
   {q:["¿Qué palabra empieza por t?","Which word starts with t?"], po:[["🚕","taxi","taxi"],["🍲","sopa","soup"],["🌙","luna","moon"]]}
  ],
  practice:[["Lee en voz alta: ta, te, ti, to, tu.","Read aloud: ta, te, ti, to, tu."],["Busca la palabra «taxi» en la calle o en una parada.","Find the word «taxi» in the street or at a stop."]],
  trace:[["🍵","té"],["☕","taza"],["🚕","taxi"],["🍅","tomate"]]
},
{ id:"el7", c:"esp", b:"L", ic:"☁️", t:["La letra n","The letter n"],
  goal:["Leer y escribir na, ne, ni, no, nu y palabras con n.","Read and write na, ne, ni, no, nu and words with n."],
  learn:[
   {h:["La n con las vocales","N with the vowels"], p:["Así se escribe: <b>n N</b>. Toca cada sílaba para oírla.","This is how it is written: <b>n N</b>. Tap each syllable to hear it."], tiles:["na","ne","ni","no","nu"]},
   {h:["Palabras con n","Words with n"], pics:[["👃","nariz","nose"],["☁️","nube","cloud"],["🍊","naranja","orange"],["🌃","noche","night"],["❄️","nieve","snow"]]},
   {h:["Leemos","Let's read"], lines:[["Mi nariz.","My nose."],["Una naranja.","An orange."],["Es de noche.","It is night."]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"nube", po:[["☁️","nube","cloud"],["🍊","naranja","orange"],["👃","nariz","nose"]]},
   {q:["Escucha y toca","Listen and tap"], say:"noche", po:[["🌃","noche","night"],["❄️","nieve","snow"],["☁️","nube","cloud"]]},
   {q:["Completa: _riz","Complete: _riz"], pic:"👃", o:[["na"],["no"],["ne"]]},
   {q:["Completa: _be","Complete: _be"], pic:"☁️", o:[["nu"],["ni"],["na"]]},
   {q:["Completa: _eve","Complete: _eve"], pic:"❄️", o:[["ni"],["nu"],["no"]]},
   {q:["Escucha y toca la sílaba","Listen and tap the syllable"], say:"ne", o:[["ne"],["na"],["nu"]]},
   {q:["¿Qué palabra empieza por n?","Which word starts with n?"], po:[["🍊","naranja","orange"],["☕","taza","cup"],["🪑","silla","chair"]]}
  ],
  practice:[["Lee en voz alta: na, ne, ni, no, nu.","Read aloud: na, ne, ni, no, nu."],["Escribe tu nombre y rodea las letras que ya conoces.","Write your name and circle the letters you already know."]],
  trace:[["☁️","nube"],["👃","nariz"],["🌃","noche"],["🍊","naranja"]]
},
{ id:"el8", c:"esp", b:"L", ic:"🎲", t:["La letra d","The letter d"],
  goal:["Leer y escribir da, de, di, do, du y palabras con d.","Read and write da, de, di, do, du and words with d."],
  learn:[
   {h:["La d con las vocales","D with the vowels"], p:["Así se escribe: <b>d D</b>. Toca cada sílaba para oírla.","This is how it is written: <b>d D</b>. Tap each syllable to hear it."], tiles:["da","de","di","do","du"]},
   {h:["Palabras con d","Words with d"], pics:[["💰","dinero","money"],["🦷","diente","tooth"],["☝️","dedo","finger"],["2️⃣","dos","two"],["🎲","dado","dice"]]},
   {h:["Leemos","Let's read"], lines:[["Dos dedos.","Two fingers."],["Mi dinero.","My money."],["Me duele el diente.","My tooth hurts."]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"dinero", po:[["💰","dinero","money"],["🦷","diente","tooth"],["🎲","dado","dice"]]},
   {q:["Escucha y toca","Listen and tap"], say:"dedo", po:[["☝️","dedo","finger"],["2️⃣","dos","two"],["💰","dinero","money"]]},
   {q:["Completa: _do","Complete: _do"], pic:"🎲", o:[["da"],["de"],["du"]]},
   {q:["Completa: _ente","Complete: _ente"], pic:"🦷", o:[["di"],["da"],["do"]]},
   {q:["Completa: _s","Complete: _s"], pic:"2️⃣", o:[["do"],["da"],["de"]]},
   {q:["Escucha y toca la sílaba","Listen and tap the syllable"], say:"du", o:[["du"],["da"],["di"]]},
   {q:["¿Qué palabra empieza por d?","Which word starts with d?"], po:[["💰","dinero","money"],["☁️","nube","cloud"],["🚕","taxi","taxi"]]}
  ],
  practice:[["Lee en voz alta: da, de, di, do, du.","Read aloud: da, de, di, do, du."],["Cuenta tu dinero y di cuánto tienes.","Count your money and say how much you have."]],
  trace:[["☝️","dedo"],["2️⃣","dos"],["🎲","dado"],["💰","dinero"]]
},
{ id:"el9", c:"esp", b:"L", ic:"📸", t:["La letra f","The letter f"],
  goal:["Leer y escribir fa, fe, fi, fo, fu y palabras con f.","Read and write fa, fe, fi, fo, fu and words with f."],
  learn:[
   {h:["La f con las vocales","F with the vowels"], p:["Así se escribe: <b>f F</b>. Toca cada sílaba para oírla.","This is how it is written: <b>f F</b>. Tap each syllable to hear it."], tiles:["fa","fe","fi","fo","fu"]},
   {h:["Palabras con f","Words with f"], pics:[["📸","foto","photo"],["🔥","fuego","fire"],["👪","familia","family"],["🍜","fideos","noodles"],["🎉","fiesta","party"]]},
   {h:["Leemos","Let's read"], lines:[["Mi familia.","My family."],["Una foto de la fiesta.","A photo of the party."],["Fideos con tomate.","Noodles with tomato."]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"foto", po:[["📸","foto","photo"],["🔥","fuego","fire"],["🍜","fideos","noodles"]]},
   {q:["Escucha y toca","Listen and tap"], say:"fiesta", po:[["🎉","fiesta","party"],["👪","familia","family"],["🔥","fuego","fire"]]},
   {q:["Completa: _to","Complete: _to"], pic:"📸", o:[["fo"],["fa"],["fu"]]},
   {q:["Completa: _ego","Complete: _ego"], pic:"🔥", o:[["fu"],["fa"],["fe"]]},
   {q:["Completa: _deos","Complete: _deos"], pic:"🍜", o:[["fi"],["fe"],["fo"]]},
   {q:["Escucha y toca la sílaba","Listen and tap the syllable"], say:"fe", o:[["fe"],["fa"],["fi"]]},
   {q:["¿Qué palabra empieza por f?","Which word starts with f?"], po:[["👪","familia","family"],["🍲","sopa","soup"],["☝️","dedo","finger"]]}
  ],
  practice:[["Lee en voz alta: fa, fe, fi, fo, fu.","Read aloud: fa, fe, fi, fo, fu."],["Enseña una foto de tu familia y di quién es quién.","Show a photo of your family and say who is who."]],
  trace:[["📸","foto"],["🔥","fuego"],["🍜","fideos"],["👪","familia"]]
},
{ id:"el10", c:"esp", b:"L", ic:"🌊", t:["La r suave","The soft r"],
  goal:["Leer y escribir palabras con r en medio o al final: pera, mar.","Read and write words with r in the middle or at the end: pera, mar."],
  learn:[
   {h:["La r suave","The soft r"], p:["En medio o al final de la palabra, la <b>r</b> suena suave: <b>pe-ra</b>, <b>mar</b>. Al principio (ropa) suena fuerte: eso viene más adelante. Toca cada sílaba para oírla.","In the middle or at the end of a word, <b>r</b> sounds soft: <b>pe-ra</b>, <b>mar</b>. At the start (ropa) it sounds strong: that comes later. Tap each syllable to hear it."], tiles:["ar","er","ir","or","ur"]},
   {h:["Palabras con r","Words with r"], pics:[["🍐","pera","pear"],["🌊","mar","sea"],["🌸","flor","flower"],["🍳","sartén","frying pan"],["🕐","hora","hour"]]},
   {h:["Leemos","Let's read"], lines:[["Mira el mar.","Look at the sea."],["Una flor para mamá.","A flower for mum."],["Pon la sartén al fuego.","Put the frying pan on the heat."]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"mar", po:[["🌊","mar","sea"],["🌸","flor","flower"],["🍐","pera","pear"]]},
   {q:["Escucha y toca","Listen and tap"], say:"sartén", po:[["🍳","sartén","frying pan"],["🕐","hora","hour"],["🌸","flor","flower"]]},
   {q:["Completa: pe_","Complete: pe_"], pic:"🍐", o:[["ra"],["ro"],["re"]]},
   {q:["Completa: ho_","Complete: ho_"], pic:"🕐", o:[["ra"],["ri"],["ro"]]},
   {q:["Completa: ma_","Complete: ma_"], pic:"🌊", o:[["r"],["l"],["s"]]},
   {q:["Escucha y toca la sílaba","Listen and tap the syllable"], say:"or", o:[["or"],["ar"],["ur"]]},
   {q:["¿Qué palabra tiene r?","Which word has an r?"], po:[["🌸","flor","flower"],["🍲","sopa","soup"],["🌙","luna","moon"]]}
  ],
  practice:[["Lee en voz alta: ar, er, ir, or, ur.","Read aloud: ar, er, ir, or, ur."],["Pregunta la hora a un compañero: «¿Qué hora es?».","Ask a classmate the time: «What time is it?»."]],
  trace:[["🍐","pera"],["🌊","mar"],["🌸","flor"],["🕐","hora"]]
},
{ id:"el11", c:"esp", b:"L", ic:"🏠", t:["ca, co, cu · que, qui","ca, co, cu · que, qui"],
  goal:["Leer y escribir ca, co, cu, que, qui y palabras con c y qu.","Read and write ca, co, cu, que, qui and words with c and qu."],
  learn:[
   {h:["La c y la qu","C and qu"], p:["Con a, o, u se escribe <b>c</b>: <b>ca, co, cu</b>. Con e, i se escribe <b>qu</b>: <b>que, qui</b> (la u no suena). Toca cada sílaba para oírla.","With a, o, u we write <b>c</b>: <b>ca, co, cu</b>. With e, i we write <b>qu</b>: <b>que, qui</b> (the u is silent). Tap each syllable to hear it."], tiles:["ca","co","cu","que","qui"]},
   {h:["Palabras con c y qu","Words with c and qu"], pics:[["🏠","casa","house"],["🛏️","cama","bed"],["🥥","coco","coconut"],["4️⃣","cuatro","four"],["🧀","queso","cheese"],["📦","paquete","parcel"]]},
   {h:["Leemos","Let's read"], lines:[["Mi casa.","My home."],["Pan con queso.","Bread with cheese."],["¿Qué es? Es un paquete.","What is it? It is a parcel."]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"queso", po:[["🧀","queso","cheese"],["🏠","casa","house"],["🥥","coco","coconut"]]},
   {q:["Escucha y toca","Listen and tap"], say:"paquete", po:[["📦","paquete","parcel"],["🛏️","cama","bed"],["4️⃣","cuatro","four"]]},
   {q:["Completa: _sa","Complete: _sa"], pic:"🏠", o:[["ca"],["co"],["cu"]]},
   {q:["Completa: _so","Complete: _so"], pic:"🧀", o:[["que"],["ca"],["co"]]},
   {q:["Completa: pa_te","Complete: pa_te"], pic:"📦", o:[["que"],["ca"],["co"]]},
   {q:["Escucha y toca la sílaba","Listen and tap the syllable"], say:"qui", o:[["qui"],["que"],["cu"]]},
   {q:["¿Qué palabra empieza por c?","Which word starts with c?"], po:[["🛏️","cama","bed"],["🍅","tomate","tomato"],["🌙","luna","moon"]]}
  ],
  practice:[["Lee en voz alta: ca, co, cu, que, qui.","Read aloud: ca, co, cu, que, qui."],["Di en qué barrio está tu casa.","Say which neighbourhood your home is in."]],
  trace:[["🏠","casa"],["🛏️","cama"],["🧀","queso"],["4️⃣","cuatro"]]
},
{ id:"el12", c:"esp", b:"L", ic:"🏦", t:["La b y la v","B and v"],
  goal:["Leer y escribir palabras con b y con v.","Read and write words with b and with v."],
  learn:[
   {h:["La b y la v","B and v"], p:["La <b>b</b> y la <b>v</b> suenan igual. Hay que aprender cómo se escribe cada palabra. Toca cada sílaba para oírla.","<b>B</b> and <b>v</b> sound the same. You have to learn how each word is written. Tap each syllable to hear it."], tiles:["ba","be","bi","bo","bu","va","ve","vi","vo","vu"]},
   {h:["Palabras con b y v","Words with b and v"], pics:[["🏦","banco","bank"],["👄","boca","mouth"],["👢","bota","boot"],["🌋","volcán","volcano"],["🪟","ventana","window"]]},
   {h:["Leemos","Let's read"], lines:[["Abre la ventana.","Open the window."],["Voy al banco.","I am going to the bank."],["Vivo en Gran Canaria.","I live in Gran Canaria."]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"volcán", po:[["🌋","volcán","volcano"],["👄","boca","mouth"],["🏦","banco","bank"]]},
   {q:["Escucha y toca","Listen and tap"], say:"banco", po:[["🏦","banco","bank"],["🪟","ventana","window"],["👢","bota","boot"]]},
   {q:["Completa: _ca","Complete: _ca"], pic:"👄", o:[["bo"],["ba"],["bu"]]},
   {q:["Completa: _ta","Complete: _ta"], pic:"👢", o:[["bo"],["bu"],["ba"]]},
   {q:["Completa: _ntana","Complete: _ntana"], pic:"🪟", o:[["ve"],["va"],["vi"]]},
   {q:["Escucha y toca la sílaba","Listen and tap the syllable"], say:"bu", o:[["bu"],["bo"],["ba"]]},
   {q:["¿Qué palabra empieza por v?","Which word starts with v?"], po:[["🌋","volcán","volcano"],["👢","bota","boot"],["🏦","banco","bank"]]}
  ],
  practice:[["Lee en voz alta: ba, be, bi, bo, bu · va, ve, vi, vo, vu.","Read aloud: ba, be, bi, bo, bu · va, ve, vi, vo, vu."],["Escribe dos palabras con b y dos con v.","Write two words with b and two with v."]],
  trace:[["🏦","banco"],["👄","boca"],["👢","bota"],["🌋","volcán"]]
},
{ id:"el13", c:"esp", b:"L", ic:"🚌", t:["ga, go, gu · gue, gui","ga, go, gu · gue, gui"],
  goal:["Leer y escribir ga, go, gu, gue, gui y palabras con g.","Read and write ga, go, gu, gue, gui and words with g."],
  learn:[
   {h:["La g y la gu","G and gu"], p:["Con a, o, u se escribe <b>g</b>: <b>ga, go, gu</b>. Con e, i se escribe <b>gu</b>: <b>gue, gui</b> (la u no suena). Toca cada sílaba para oírla.","With a, o, u we write <b>g</b>: <b>ga, go, gu</b>. With e, i we write <b>gu</b>: <b>gue, gui</b> (the u is silent). Tap each syllable to hear it."], tiles:["ga","go","gu","gue","gui"]},
   {h:["Palabras con g","Words with g"], pics:[["👓","gafas","glasses"],["⛽","gasolina","petrol"],["🚌","guagua","bus"],["🎸","guitarra","guitar"],["💧","agua","water"]]},
   {h:["Leemos","Let's read"], p:["En Canarias, el autobús se llama <b>guagua</b>.","In the Canary Islands, the bus is called <b>guagua</b>."], lines:[["Mis gafas.","My glasses."],["Un vaso de agua.","A glass of water."],["Voy en guagua.","I go by bus."]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"guagua", po:[["🚌","guagua","bus"],["👓","gafas","glasses"],["💧","agua","water"]]},
   {q:["Escucha y toca","Listen and tap"], say:"guitarra", po:[["🎸","guitarra","guitar"],["⛽","gasolina","petrol"],["🚌","guagua","bus"]]},
   {q:["Completa: _fas","Complete: _fas"], pic:"👓", o:[["ga"],["go"],["gu"]]},
   {q:["Completa: _tarra","Complete: _tarra"], pic:"🎸", o:[["gui"],["gue"],["ga"]]},
   {q:["Completa: a_a","Complete: a_a"], pic:"💧", o:[["gu"],["ga"],["go"]]},
   {q:["Escucha y toca la sílaba","Listen and tap the syllable"], say:"gui", o:[["gui"],["gue"],["go"]]},
   {q:["¿Qué palabra empieza por g?","Which word starts with g?"], po:[["⛽","gasolina","petrol"],["🏦","banco","bank"],["🌊","mar","sea"]]}
  ],
  practice:[["Lee en voz alta: ga, go, gu, gue, gui.","Read aloud: ga, go, gu, gue, gui."],["Mira el número de tu guagua y díselo a un compañero.","Look at the number of your bus and tell a classmate."]],
  trace:[["👓","gafas"],["💧","agua"],["🚌","guagua"],["⛽","gasolina"]]
},
{ id:"el14", c:"esp", b:"L", ic:"🧼", t:["La letra j","The letter j"],
  goal:["Leer y escribir ja, je, ji, jo, ju y palabras con j.","Read and write ja, je, ji, jo, ju and words with j."],
  learn:[
   {h:["La j con las vocales","J with the vowels"], p:["Así se escribe: <b>j J</b>. Suena fuerte, en la garganta. Toca cada sílaba para oírla.","This is how it is written: <b>j J</b>. It sounds strong, in the throat. Tap each syllable to hear it."], tiles:["ja","je","ji","jo","ju"]},
   {h:["Palabras con j","Words with j"], pics:[["🧼","jabón","soap"],["🧄","ajo","garlic"],["✂️","tijeras","scissors"],["👂","oreja","ear"],["👩","mujer","woman"]]},
   {h:["Leemos","Let's read"], lines:[["Lávate las manos con jabón.","Wash your hands with soap."],["Pollo con ajo.","Chicken with garlic."],["Me duele la oreja.","My ear hurts."]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"jabón", po:[["🧼","jabón","soap"],["🧄","ajo","garlic"],["👂","oreja","ear"]]},
   {q:["Escucha y toca","Listen and tap"], say:"tijeras", po:[["✂️","tijeras","scissors"],["👩","mujer","woman"],["🧼","jabón","soap"]]},
   {q:["Completa: _bón","Complete: _bón"], pic:"🧼", o:[["ja"],["jo"],["ju"]]},
   {q:["Completa: a_","Complete: a_"], pic:"🧄", o:[["jo"],["ja"],["je"]]},
   {q:["Completa: ore_","Complete: ore_"], pic:"👂", o:[["ja"],["jo"],["je"]]},
   {q:["Escucha y toca la sílaba","Listen and tap the syllable"], say:"ju", o:[["ju"],["ja"],["ji"]]},
   {q:["¿Qué palabra tiene j?","Which word has a j?"], po:[["👩","mujer","woman"],["👓","gafas","glasses"],["👄","boca","mouth"]]}
  ],
  practice:[["Lee en voz alta: ja, je, ji, jo, ju.","Read aloud: ja, je, ji, jo, ju."],["Di qué te duele: «Me duele la oreja», «Me duele el pie».","Say what hurts: «My ear hurts», «My foot hurts»."]],
  trace:[["🧼","jabón"],["🧄","ajo"],["👂","oreja"],["👩","mujer"]]
},
{ id:"el15", c:"esp", b:"L", ic:"🔑", t:["La ll y la y","Ll and y"],
  goal:["Leer y escribir palabras con ll y con y.","Read and write words with ll and with y."],
  learn:[
   {h:["La ll y la y","Ll and y"], p:["La <b>ll</b> y la <b>y</b> suenan igual delante de vocal. Toca cada sílaba para oírla.","<b>Ll</b> and <b>y</b> sound the same before a vowel. Tap each syllable to hear it."], tiles:["lla","lle","lli","llo","llu","ya","ye","yi","yo","yu"]},
   {h:["Palabras con ll y y","Words with ll and y"], pics:[["🔑","llave","key"],["🌧️","lluvia","rain"],["🍪","galleta","biscuit"],["🏖️","playa","beach"],["🆘","ayuda","help"]]},
   {h:["Leemos","Let's read"], lines:[["¿Dónde está la llave?","Where is the key?"],["Hoy llueve.","It is raining today."],["Voy a la playa.","I am going to the beach."]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"llave", po:[["🔑","llave","key"],["🏖️","playa","beach"],["🍪","galleta","biscuit"]]},
   {q:["Escucha y toca","Listen and tap"], say:"playa", po:[["🏖️","playa","beach"],["🌧️","lluvia","rain"],["🆘","ayuda","help"]]},
   {q:["Completa: _ve","Complete: _ve"], pic:"🔑", o:[["lla"],["lle"],["llo"]]},
   {q:["Completa: pla_","Complete: pla_"], pic:"🏖️", o:[["ya"],["yo"],["yu"]]},
   {q:["Completa: a_da","Complete: a_da"], pic:"🆘", o:[["yu"],["ya"],["yo"]]},
   {q:["Escucha y toca la sílaba","Listen and tap the syllable"], say:"llo", o:[["llo"],["lla"],["lli"]]},
   {q:["¿Qué palabra empieza por ll?","Which word starts with ll?"], po:[["🌧️","lluvia","rain"],["🆘","ayuda","help"],["🌊","mar","sea"]]}
  ],
  practice:[["Lee en voz alta: lla, lle, lli, llo, llu · ya, ye, yi, yo, yu.","Read aloud: lla, lle, lli, llo, llu · ya, ye, yi, yo, yu."],["Pide ayuda en clase: «¿Me ayudas, por favor?».","Ask for help in class: «Can you help me, please?»."]],
  trace:[["🔑","llave"],["🌧️","lluvia"],["🏖️","playa"],["🆘","ayuda"]]
},
{ id:"el16", c:"esp", b:"L", ic:"🍍", t:["La ñ y la ch","Ñ and ch"],
  goal:["Leer y escribir palabras con ñ y con ch.","Read and write words with ñ and with ch."],
  learn:[
   {h:["La ñ y la ch","Ñ and ch"], p:["La <b>ñ</b> lleva una rayita encima. La <b>ch</b> son dos letras que suenan como una. Toca cada sílaba para oírla.","<b>Ñ</b> has a small line on top. <b>Ch</b> is two letters that make one sound. Tap each syllable to hear it."], tiles:["ña","ñe","ñi","ño","ñu","cha","che","chi","cho","chu"]},
   {h:["Palabras con ñ y ch","Words with ñ and ch"], pics:[["🍍","piña","pineapple"],["🚻","baño","toilet"],["🌅","mañana","morning"],["8️⃣","ocho","eight"],["🚿","ducha","shower"],["🚗","coche","car"]]},
   {h:["Leemos","Let's read"], lines:[["Vivo en España.","I live in Spain."],["¿Dónde está el baño?","Where is the toilet?"],["Mañana a las ocho.","Tomorrow at eight."]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"ducha", po:[["🚿","ducha","shower"],["🚻","baño","toilet"],["🚗","coche","car"]]},
   {q:["Escucha y toca","Listen and tap"], say:"mañana", po:[["🌅","mañana","morning"],["🍍","piña","pineapple"],["8️⃣","ocho","eight"]]},
   {q:["Completa: pi_","Complete: pi_"], pic:"🍍", o:[["ña"],["ño"],["ñe"]]},
   {q:["Completa: o_","Complete: o_"], pic:"8️⃣", o:[["cho"],["cha"],["che"]]},
   {q:["Completa: co_","Complete: co_"], pic:"🚗", o:[["che"],["cha"],["chi"]]},
   {q:["Escucha y toca la sílaba","Listen and tap the syllable"], say:"ño", o:[["ño"],["ña"],["ñu"]]},
   {q:["¿Qué palabra tiene ñ?","Which word has an ñ?"], po:[["🚻","baño","toilet"],["🚿","ducha","shower"],["👓","gafas","glasses"]]}
  ],
  practice:[["Lee en voz alta: ña, ñe, ñi, ño, ñu · cha, che, chi, cho, chu.","Read aloud: ña, ñe, ñi, ño, ñu · cha, che, chi, cho, chu."],["Pregunta en el centro: «¿Dónde está el baño?».","Ask at the school: «Where is the toilet?»."]],
  trace:[["🍍","piña"],["🚻","baño"],["8️⃣","ocho"],["🚿","ducha"]]
},
/* ======================= H · HABLAR Y ENTENDER ======================= */
{ id:"eh1", c:"esp", b:"H", ic:"👋", t:["¡Hola! Saludos","Hello! Greetings"],
  goal:["Saludar y despedirte a cualquier hora del día.","Say hello and goodbye at any time of day."],
  learn:[
   {h:["Saludar y despedirse","Hello and goodbye"], p:["Toca cada dibujo para oír cómo se dice.","Tap each picture to hear how to say it."], pics:[["👋","¡Hola!","Hello!"],["🌅","Buenos días","Good morning"],["🌇","Buenas tardes","Good afternoon"],["🌙","Buenas noches","Good evening / Good night"],["🙏","Gracias","Thank you"],["🚶","Adiós","Goodbye"]]},
   {h:["Una conversación corta","A short conversation"], lines:[["¡Hola! ¿Qué tal?","Hi! How are you?"],["Bien, gracias. ¿Y tú?","Fine, thanks. And you?"],["Muy bien.","Very well."],["Hasta mañana.","See you tomorrow."]], tip:["Por la mañana: buenos días. Después de comer: buenas tardes. Por la noche: buenas noches.","In the morning: buenos días. After lunch: buenas tardes. At night: buenas noches."]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"buenas noches", po:[["🌙","Buenas noches","Good night"],["🌅","Buenos días","Good morning"],["🙏","Gracias","Thank you"]]},
   {q:["Escucha y toca","Listen and tap"], say:"gracias", po:[["🙏","Gracias","Thank you"],["👋","¡Hola!","Hello!"],["🚶","Adiós","Goodbye"]]},
   {q:["Escucha y toca","Listen and tap"], say:"hola", po:[["👋","¡Hola!","Hello!"],["🚶","Adiós","Goodbye"],["🌇","Buenas tardes","Good afternoon"]]},
   {q:["Son las 9 de la mañana. Dices…","It's 9 in the morning. You say…"], pic:"🌅", o:[["Buenos días","Good morning"],["Buenas noches","Good night"],["Adiós","Goodbye"]]},
   {q:["—¿Qué tal? —…","—How are you? —…"], o:[["Bien, gracias.","Fine, thanks."],["Me llamo Ana.","My name is Ana."],["Adiós.","Goodbye."]]},
   {q:["Te vas a casa. Dices…","You are going home. You say…"], pic:"🚶", o:[["Hasta mañana","See you tomorrow"],["Hola","Hello"],["Buenos días","Good morning"]]}
  ],
  practice:[["Saluda a tres compañeros: «¡Hola! ¿Qué tal?».","Greet three classmates: «Hi! How are you?»."],["Al salir, di «Hasta mañana» a tu docente.","When you leave, say «See you tomorrow» to your teacher."]],
  trace:[["👋","hola"],["🙏","gracias"],["🚶","adiós"]]
},
{ id:"eh2", c:"esp", b:"H", ic:"🙋", t:["Me llamo… Soy de…","My name is… I'm from…"],
  goal:["Decir tu nombre, tu país y dónde vives, y preguntarlo.","Say your name, your country and where you live, and ask about them."],
  learn:[
   {h:["Me presento","Introducing myself"], pics:[["🙋","Me llamo…","My name is…"],["🌍","Soy de…","I'm from…"],["🏠","Vivo en…","I live in…"],["🗣️","Hablo…","I speak…"]]},
   {h:["Países","Countries"], pics:[["🇪🇸","España","Spain"],["🇳🇬","Nigeria","Nigeria"],["🇬🇲","Gambia","The Gambia"],["🇸🇳","Senegal","Senegal"],["🇲🇱","Malí","Mali"],["🇲🇦","Marruecos","Morocco"]]},
   {h:["Preguntas y respuestas","Questions and answers"], lines:[["¿Cómo te llamas?","What's your name?"],["Me llamo Ana.","My name is Ana."],["¿De dónde eres?","Where are you from?"],["Soy de Senegal.","I'm from Senegal."],["Vivo en Las Palmas.","I live in Las Palmas."]]}
  ],
  quiz:[
   {q:["—¿Cómo te llamas? —…","—What's your name? —…"], o:[["Me llamo Kofi.","My name is Kofi."],["Soy de Gambia.","I'm from The Gambia."],["Vivo en Las Palmas.","I live in Las Palmas."]]},
   {q:["—¿De dónde eres? —…","—Where are you from? —…"], o:[["Soy de Nigeria.","I'm from Nigeria."],["Me llamo Rosa.","My name is Rosa."],["Muy bien.","Very well."]]},
   {q:["Escucha y toca","Listen and tap"], say:"Soy de Marruecos", po:[["🇲🇦","Marruecos","Morocco"],["🇸🇳","Senegal","Senegal"],["🇪🇸","España","Spain"]]},
   {q:["Escucha y toca","Listen and tap"], say:"Vivo en Las Palmas", po:[["🏠","Vivo en Las Palmas","I live in Las Palmas"],["🌍","Soy de Malí","I'm from Mali"],["🙋","Me llamo Luis","My name is Luis"]]},
   {q:["—¿Dónde vives? —…","—Where do you live? —…"], o:[["Vivo en Schamann.","I live in Schamann."],["Soy de Ghana.","I'm from Ghana."],["Hasta mañana.","See you tomorrow."]]},
   {q:["—¿Qué idiomas hablas? —…","—Which languages do you speak? —…"], o:[["Hablo inglés y un poco de español.","I speak English and a little Spanish."],["Me llamo Fátima.","My name is Fátima."],["Bien, gracias.","Fine, thanks."]]}
  ],
  practice:[["Preséntate a un compañero: nombre, país y dónde vives.","Introduce yourself to a classmate: name, country and where you live."],["Escribe tu nombre y tu país en el cuaderno.","Write your name and your country in your notebook."]],
  trace:[["🙋","me llamo"],["🌍","soy de"],["🏠","vivo en"]]
},
{ id:"eh3", c:"esp", b:"H", ic:"🔢", t:["Los números del 0 al 20","Numbers 0 to 20"],
  goal:["Decir y entender los números hasta el 20: precios, edad y teléfono.","Say and understand numbers up to 20: prices, age and phone numbers."],
  learn:[
   {h:["Del 1 al 10","1 to 10"], pics:[["1️⃣","uno","one"],["2️⃣","dos","two"],["3️⃣","tres","three"],["4️⃣","cuatro","four"],["5️⃣","cinco","five"],["6️⃣","seis","six"],["7️⃣","siete","seven"],["8️⃣","ocho","eight"],["9️⃣","nueve","nine"],["🔟","diez","ten"]]},
   {h:["Del 11 al 20","11 to 20"], p:["11 once · 12 doce · 13 trece · 14 catorce · 15 quince · 16 dieciséis · 17 diecisiete · 18 dieciocho · 19 diecinueve · 20 veinte. Y el <b>0 es cero</b>.","11 once · 12 doce · 13 trece · 14 catorce · 15 quince · 16 dieciséis · 17 diecisiete · 18 dieciocho · 19 diecinueve · 20 veinte. And <b>0 is cero</b>."], tiles:["cero","once","doce","trece","catorce","quince","dieciséis","diecisiete","dieciocho","diecinueve","veinte"]},
   {h:["Con números","Using numbers"], lines:[["Son cinco euros.","It's five euros."],["Tengo dos hijos.","I have two children."],["¿Cuántos años tienes? Tengo veinte años.","How old are you? I'm twenty."]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"tres", po:[["3️⃣","tres","three"],["8️⃣","ocho","eight"],["6️⃣","seis","six"]]},
   {q:["Escucha y toca","Listen and tap"], say:"diez", po:[["🔟","diez","ten"],["2️⃣","dos","two"],["7️⃣","siete","seven"]]},
   {q:["Escucha y elige el número","Listen and choose the number"], say:"quince", o:[["15"],["50"],["5"]]},
   {q:["Escucha y elige el número","Listen and choose the number"], say:"doce", o:[["12"],["2"],["20"]]},
   {q:["2 + 3 = …","2 + 3 = …"], o:[["cinco","five"],["seis","six"],["cuatro","four"]]},
   {q:["¿Cuántos euros hay?","How many euros are there?"], pic:"💶💶💶💶", o:[["cuatro","four"],["tres","three"],["cinco","five"]]}
  ],
  practice:[["Di tu número de teléfono en español a un compañero.","Say your phone number in Spanish to a classmate."],["Cuenta en voz alta del 0 al 20.","Count aloud from 0 to 20."]],
  trace:[["1️⃣","uno"],["2️⃣","dos"],["3️⃣","tres"],["🔟","diez"]]
},
{ id:"eh4", c:"esp", b:"H", ic:"👕", t:["Los colores y la ropa","Colours and clothes"],
  goal:["Nombrar colores y prendas de ropa y preguntar un precio.","Name colours and clothes and ask a price."],
  learn:[
   {h:["Los colores","Colours"], pics:[["🔴","rojo","red"],["🔵","azul","blue"],["🟢","verde","green"],["🟡","amarillo","yellow"],["⚫","negro","black"],["⚪","blanco","white"]]},
   {h:["La ropa","Clothes"], pics:[["👕","camiseta","T-shirt"],["👖","pantalón","trousers"],["👟","zapatillas","trainers"],["🧥","chaqueta","jacket"],["👗","vestido","dress"],["🧦","calcetines","socks"]]},
   {h:["En la tienda","In the shop"], lines:[["Una camiseta roja.","A red T-shirt."],["Un pantalón azul.","Blue trousers."],["¿Cuánto cuesta? Diez euros.","How much is it? Ten euros."]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"verde", po:[["🟢","verde","green"],["🔴","rojo","red"],["🔵","azul","blue"]]},
   {q:["Escucha y toca","Listen and tap"], say:"zapatillas", po:[["👟","zapatillas","trainers"],["👕","camiseta","T-shirt"],["🧥","chaqueta","jacket"]]},
   {q:["Escucha y toca","Listen and tap"], say:"pantalón", po:[["👖","pantalón","trousers"],["👗","vestido","dress"],["🧦","calcetines","socks"]]},
   {q:["¿De qué color es?","What colour is it?"], pic:"⚫", o:[["negro","black"],["blanco","white"],["amarillo","yellow"]]},
   {q:["¿De qué color es el limón?","What colour is the lemon?"], pic:"🍋", o:[["amarillo","yellow"],["azul","blue"],["negro","black"]]},
   {q:["«¿Cuánto cuesta?» es para preguntar…","«¿Cuánto cuesta?» is for asking…"], o:[["el precio","the price"],["el color","the colour"],["el nombre","the name"]]}
  ],
  practice:[["Di el color de tu ropa de hoy: «Mi camiseta es…».","Say the colour of your clothes today: «My T-shirt is…»."],["Pregunta un precio en una tienda: «¿Cuánto cuesta?».","Ask a price in a shop: «How much is it?»."]],
  trace:[["🔴","rojo"],["🔵","azul"],["👕","camiseta"],["👖","pantalón"]]
},
{ id:"eh5", c:"esp", b:"H", ic:"👨‍👩‍👧", t:["La familia","The family"],
  goal:["Hablar de tu familia: quién es quién y cuántos hijos o hermanos tienes.","Talk about your family: who is who and how many children or siblings you have."],
  learn:[
   {h:["Mi familia","My family"], pics:[["👩","madre","mother"],["👨","padre","father"],["👦","hijo","son"],["👧","hija","daughter"],["🧑‍🤝‍🧑","hermanos","brothers and sisters"],["👵","abuela","grandmother"]]},
   {h:["Hablamos de la familia","Talking about the family"], lines:[["Tengo dos hijos.","I have two children."],["Mi madre vive en Nigeria.","My mother lives in Nigeria."],["Mi hija se llama Ana.","My daughter's name is Ana."],["¿Tienes hijos? Sí, tengo una hija.","Do you have children? Yes, I have a daughter."]], tip:["Mi madre y mi padre son <b>mis padres</b>. Mis hijos y mis hijas son <b>mis hijos</b>.","My mother and my father are <b>mis padres</b>. My sons and daughters are <b>mis hijos</b>."]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"padre", po:[["👨","padre","father"],["👩","madre","mother"],["👵","abuela","grandmother"]]},
   {q:["Escucha y toca","Listen and tap"], say:"hija", po:[["👧","hija","daughter"],["👦","hijo","son"],["👵","abuela","grandmother"]]},
   {q:["La madre de mi madre es mi…","My mother's mother is my…"], o:[["abuela","grandmother"],["hermana","sister"],["hija","daughter"]]},
   {q:["—¿Tienes hijos? —…","—Do you have children? —…"], o:[["Sí, tengo dos.","Yes, I have two."],["Soy de Senegal.","I'm from Senegal."],["Buenas tardes.","Good afternoon."]]},
   {q:["Es mi…","He is my…"], pic:"👦", o:[["hijo","son"],["madre","mother"],["abuela","grandmother"]]},
   {q:["Mi madre y mi padre son mis…","My mother and father are my…"], o:[["padres","parents"],["hijos","children"],["abuelos","grandparents"]]}
  ],
  practice:[["Enseña una foto de tu familia y di quién es quién.","Show a photo of your family and say who is who."],["Escribe cuántos hijos o hermanos tienes.","Write how many children or siblings you have."]],
  trace:[["👩","madre"],["👨","padre"],["👦","hijo"],["👧","hija"]]
},
{ id:"eh6", c:"esp", b:"H", ic:"🛒", t:["La comida y las compras","Food and shopping"],
  goal:["Nombrar alimentos básicos y comprar en una tienda.","Name basic foods and buy in a shop."],
  learn:[
   {h:["Alimentos","Food"], pics:[["🥖","pan","bread"],["🥛","leche","milk"],["🥚","huevos","eggs"],["🍚","arroz","rice"],["🍌","plátanos","bananas"],["🐟","pescado","fish"],["🍗","pollo","chicken"],["💧","agua","water"]]},
   {h:["En la tienda","In the shop"], lines:[["Una barra de pan, por favor.","A loaf of bread, please."],["Quiero un kilo de plátanos.","I'd like a kilo of bananas."],["¿Cuánto es?","How much is it?"],["Son tres euros.","It's three euros."]], tip:["El plátano de Canarias es famoso en toda España.","Canary Island bananas are famous all over Spain."]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"huevos", po:[["🥚","huevos","eggs"],["🥛","leche","milk"],["🍚","arroz","rice"]]},
   {q:["Escucha y toca","Listen and tap"], say:"pescado", po:[["🐟","pescado","fish"],["🍗","pollo","chicken"],["🍌","plátanos","bananas"]]},
   {q:["Escucha y toca","Listen and tap"], say:"agua", po:[["💧","agua","water"],["🥖","pan","bread"],["🥚","huevos","eggs"]]},
   {q:["Para pedir algo con educación dices…","To ask for something politely you say…"], o:[["…, por favor.","…, please."],["Adiós.","Goodbye."],["Buenas noches.","Good night."]]},
   {q:["«¿Cuánto es?» quiere decir…","«¿Cuánto es?» means…"], o:[["¿Cuánto tengo que pagar?","How much do I have to pay?"],["¿Qué hora es?","What time is it?"],["¿Dónde vives?","Where do you live?"]]},
   {q:["Pagas con dos billetes de 5 euros. Son…","You pay with two 5-euro notes. That's…"], pic:"💶💶", o:[["diez euros","ten euros"],["cinco euros","five euros"],["dos euros","two euros"]]}
  ],
  practice:[["Haz la lista de la compra con cinco alimentos en español.","Make a shopping list with five foods in Spanish."],["Compra algo en una tienda del barrio hablando en español.","Buy something in a local shop speaking Spanish."]],
  trace:[["🥖","pan"],["🥛","leche"],["💧","agua"],["🥚","huevos"]]
},
{ id:"eh7", c:"esp", b:"H", ic:"🏠", t:["La casa","The home"],
  goal:["Nombrar las partes de la casa y los objetos más comunes.","Name the parts of the home and common objects."],
  learn:[
   {h:["En casa","At home"], pics:[["🏠","casa","house"],["🛏️","cama","bed"],["🛁","baño","bathroom"],["🍳","cocina","kitchen"],["🛋️","sofá","sofa"],["🚪","puerta","door"],["🪟","ventana","window"],["🔑","llave","key"]]},
   {h:["Mi casa","My home"], lines:[["Vivo en un piso pequeño.","I live in a small flat."],["Tengo dos habitaciones.","I have two bedrooms."],["La cocina está a la derecha.","The kitchen is on the right."]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"cama", po:[["🛏️","cama","bed"],["🛋️","sofá","sofa"],["🚪","puerta","door"]]},
   {q:["Escucha y toca","Listen and tap"], say:"llave", po:[["🔑","llave","key"],["🪟","ventana","window"],["🏠","casa","house"]]},
   {q:["Escucha y toca","Listen and tap"], say:"cocina", po:[["🍳","cocina","kitchen"],["🛁","baño","bathroom"],["🛏️","cama","bed"]]},
   {q:["Para dormir uso la…","To sleep I use the…"], o:[["cama","bed"],["cocina","kitchen"],["ventana","window"]]},
   {q:["¿Qué es?","What is it?"], pic:"🛁", o:[["el baño","the bathroom"],["la puerta","the door"],["la llave","the key"]]},
   {q:["Para abrir la puerta uso la…","To open the door I use the…"], o:[["llave","key"],["cama","bed"],["leche","milk"]]}
  ],
  practice:[["Dibuja tu casa y escribe el nombre de cada parte.","Draw your home and write the name of each room."],["Explica a un compañero cuántas habitaciones tiene tu casa.","Tell a classmate how many bedrooms your home has."]],
  trace:[["🏠","casa"],["🛏️","cama"],["🔑","llave"],["🚪","puerta"]]
},
{ id:"eh8", c:"esp", b:"H", ic:"🩺", t:["El cuerpo y el médico","The body and the doctor"],
  goal:["Nombrar partes del cuerpo y decir qué te duele en el centro de salud.","Name parts of the body and say what hurts at the health centre."],
  learn:[
   {h:["El cuerpo","The body"], pics:[["👁️","ojo","eye"],["👂","oreja","ear"],["👃","nariz","nose"],["🦷","diente","tooth"],["✋","mano","hand"],["💪","brazo","arm"],["🦵","pierna","leg"],["🦶","pie","foot"]]},
   {h:["En el centro de salud","At the health centre"], pics:[["🤒","fiebre","fever"],["💊","pastillas","pills"],["📅","cita","appointment"],["🏥","centro de salud","health centre"]]},
   {h:["Qué te pasa","What's wrong"], lines:[["Me duele la cabeza.","I have a headache."],["Me duele el pie.","My foot hurts."],["Tengo fiebre.","I have a temperature."],["Quiero pedir cita con el médico.","I want to make an appointment with the doctor."]], tip:["Si es muy grave, llama al <b>112</b>. Es gratis y te atienden también en inglés.","If it is very serious, call <b>112</b>. It is free and they also speak English."]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"pierna", po:[["🦵","pierna","leg"],["💪","brazo","arm"],["🦶","pie","foot"]]},
   {q:["Escucha y toca","Listen and tap"], say:"oreja", po:[["👂","oreja","ear"],["👃","nariz","nose"],["👁️","ojo","eye"]]},
   {q:["Escucha y toca","Listen and tap"], say:"Tengo fiebre", po:[["🤒","Tengo fiebre","I have a temperature"],["🦷","Me duele un diente","I have toothache"],["💊","Las pastillas","The pills"]]},
   {q:["Te duele aquí. Dices…","It hurts here. You say…"], pic:"🦷", o:[["Me duele un diente.","I have toothache."],["Me duele el pie.","My foot hurts."],["Tengo frío.","I'm cold."]]},
   {q:["Para ir al médico, primero pides…","To see the doctor, first you ask for…"], o:[["cita","an appointment"],["pan","bread"],["una llave","a key"]]},
   {q:["Si es muy grave, llamas al…","If it is very serious, you call…"], o:[["112","112"],["010","010"],["020","020"]]}
  ],
  practice:[["Señala y nombra cinco partes del cuerpo.","Point to and name five parts of the body."],["Practica en pareja: «¿Qué te pasa? —Me duele…».","Practise in pairs: «What's wrong? —My … hurts»."]],
  trace:[["✋","mano"],["🦶","pie"],["👁️","ojo"],["🦷","diente"]]
},
/* === A1 · SITUACIONES DE CADA DÍA === */
{ id:"a1s1", c:"esp", b:"A1", ic:"🏛️", t:["En la oficina: tus datos","At the office: your details"],
  goal:["Dar tus datos en una oficina: nombre, apellido, dirección y teléfono.","Give your details at an office: name, surname, address and phone number."],
  learn:[
   {h:["Palabras de la oficina","Office words"], pics:[["📄","el formulario","the form"],["🏠","la dirección","the address"],["📞","el teléfono","the phone number"],["📧","el correo electrónico","the email"],["✍️","la firma","the signature"],["📅","la cita","the appointment"]]},
   {h:["Más palabras: tus datos","More words: your details"], pics:[["🆔","el NIE","the NIE (foreigner ID number)"],["🗺️","el país","the country"],["🇸🇳🇪🇸","la nacionalidad","nationality"],["🎂🔢","la edad","age"],["👶📅","la fecha de nacimiento","the date of birth"],["✉️🔢","el código postal","the postcode"],["💍","casado","married"],["👰💔🤵","divorciado","divorced"]],
     words:[["el apellido","the surname"],["soltero","single"]],
     lines:[["Soy soltero. No estoy casado.","I'm single. I'm not married."],["¿Cuál es tu fecha de nacimiento?","What is your date of birth?"]]},
   {h:["Diálogo: en el ayuntamiento","Dialogue: at the town hall"], dlg:[
     ["Funcionaria","Buenos días. ¿Qué necesitas?","Good morning. What do you need?"],
     ["Kofi","Hola. Quiero empadronarme.","Hello. I want to register on the town census."],
     ["Funcionaria","Muy bien. ¿Cómo te llamas?","Very well. What's your name?"],
     ["Kofi","Me llamo Kofi Mensah.","My name is Kofi Mensah."],
     ["Funcionaria","¿Cómo se escribe Mensah?","How do you spell Mensah?"],
     ["Kofi","Eme, e, ene, ese, a, hache.","M, E, N, S, A, H."],
     ["Funcionaria","Gracias. ¿Y tu dirección?","Thanks. And your address?"],
     ["Kofi","Calle Ejemplo, número doce, en Schamann.","Calle Ejemplo, number twelve, in Schamann."]]},
   {h:["Los números hasta 100","Numbers up to 100"], p:["Después de treinta, se dice con «y»: treinta y uno, cuarenta y cinco, noventa y nueve.","After thirty, you add «y»: thirty-one, forty-five, ninety-nine."], tiles:["treinta","cuarenta","cincuenta","sesenta","setenta","ochenta","noventa","cien"]},
   {h:["Así se dice","How to say it"], lines:[["Me llamo Kofi. Mi apellido es Mensah.","My name is Kofi. My surname is Mensah."],["Tengo treinta y cinco años.","I am thirty-five years old."],["Mi teléfono es el 600 000 000.","My phone number is 600 000 000."],["¿Cómo se escribe? ¿Puedes repetir?","How do you spell it? Can you repeat?"]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"la firma", po:[["✍️","la firma","the signature"],["📄","el formulario","the form"],["📅","la cita","the appointment"]]},
   {q:["Escucha y toca","Listen and tap"], say:"la dirección", po:[["🏠","la dirección","the address"],["📞","el teléfono","the phone number"],["📧","el correo electrónico","the email"]]},
   {q:["Escucha y elige","Listen and choose"], say:"cuarenta y cinco", o:[["45"],["54"],["15"]]},
   {q:["¿Qué quiere Kofi?","What does Kofi want?"], o:[["Empadronarse.","To register on the census."],["Comprar pan.","To buy bread."],["Ir al médico.","To go to the doctor."]]},
   {q:["Lee: «Ayuntamiento. Cita previa: de lunes a viernes, de 9:00 a 14:00». ¿Cuándo hay cita?","Read: «Town hall. Appointments: Monday to Friday, 9:00 to 14:00». When are there appointments?"], o:[["Por la mañana, de lunes a viernes.","In the morning, Monday to Friday."],["Los sábados.","On Saturdays."],["Por la noche.","At night."]]},
   {q:["—¿Cómo se escribe tu apellido? —…","—How do you spell your surname? —…"], o:[["Ge, a, ere, ce, i, a.","G, A, R, C, I, A."],["Tengo treinta años.","I am thirty years old."],["Vivo en Telde.","I live in Telde."]]},
   {q:["Yo ___ treinta y dos años.","I ___ thirty-two years old."], o:[["tengo","have"],["soy","am"],["vivo","live"]]},
   {q:["Yo ___ de Senegal.","I ___ from Senegal."], o:[["soy","am"],["tengo","have"],["llamo","call"]]},
   {q:["Escucha y toca","Listen and tap"], say:"divorciado", po:[["👰💔🤵","divorciado","divorced"],["💍","casado","married"],["👶📅","la fecha de nacimiento","the date of birth"]]},
   {q:["¿Qué palabra es?","Which word is it?"], pic:"✉️🔢", o:[["el código postal","the postcode"],["el apellido","the surname"],["la edad","age"]]}
  ],
  practice:[["En pareja: uno es el funcionario y el otro da sus datos. Después, cambia de papel.","In pairs: one is the clerk and the other gives their details. Then swap roles."],["Rellena un formulario con datos inventados: nombre, dirección y teléfono.","Fill in a form with made-up details: name, address and phone number."]],
  trace:[["✍️","la firma"],["🏠","la dirección"],["📞","el teléfono"]]
},
{ id:"a1s2", c:"esp", b:"A1", ic:"⏰", t:["Mi día","My day"],
  goal:["Decir la hora y contar lo que haces cada día.","Tell the time and say what you do every day."],
  learn:[
   {h:["Lo que hago cada día","What I do every day"], pics:[["⏰","me levanto","I get up"],["🚿","me ducho","I have a shower"],["☕","desayuno","I have breakfast"],["💼","trabajo","I work"],["🍽️","como","I have lunch"],["🛏️","me acuesto","I go to bed"]]},
   {h:["Más palabras: mi día","More words: my day"], pics:[["👕","me visto","I get dressed"],["📖","estudio","I study"],["🚶🏠","vuelvo a casa","I go back home"],["🍲🌙","ceno","I have dinner"],["😴","duermo","I sleep"],["🌅","la mañana","the morning"],["🌇","la tarde","the afternoon"],["🌃","la noche","the night"],["⌚","el reloj","the watch"]],
     words:[["el fin de semana","the weekend"]],
     lines:[["Por la mañana estudio y por la tarde trabajo.","In the morning I study and in the afternoon I work."],["Ceno a las nueve de la noche.","I have dinner at nine at night."]]},
   {h:["Diálogo: en el descanso","Dialogue: at the break"], dlg:[
     ["Luis","Fátima, ¿a qué hora te levantas?","Fátima, what time do you get up?"],
     ["Fátima","Me levanto a las seis y media.","I get up at half past six."],
     ["Luis","¡Qué pronto! ¿Por qué?","So early! Why?"],
     ["Fátima","Trabajo en un hotel. Empiezo a las ocho.","I work in a hotel. I start at eight."],
     ["Luis","¿Y a qué hora terminas?","And what time do you finish?"],
     ["Fátima","A las cuatro. Después vengo a clase.","At four. Then I come to class."],
     ["Luis","Yo trabajo por la noche. Me acuesto a las siete de la mañana.","I work at night. I go to bed at seven in the morning."],
     ["Fátima","¡Qué cansado!","How tiring!"]]},
   {h:["La hora","The time"], p:["«Es la una», «Son las dos». Y media = :30. Y cuarto = :15. Menos cuarto = :45.","«Es la una», «Son las dos». Y media = :30. Y cuarto = :15. Menos cuarto = :45."], lines:[["¿Qué hora es? Son las tres y media.","What time is it? It's half past three."],["Es la una y cuarto.","It's quarter past one."],["Son las nueve menos cuarto.","It's quarter to nine."]]},
   {h:["Los días de la semana","The days of the week"], tiles:["lunes","martes","miércoles","jueves","viernes","sábado","domingo"], lines:[["Trabajo de lunes a viernes.","I work from Monday to Friday."],["El domingo no trabajo.","I don't work on Sunday."]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"me ducho", po:[["🚿","me ducho","I have a shower"],["☕","desayuno","I have breakfast"],["🛏️","me acuesto","I go to bed"]]},
   {q:["Escucha y toca","Listen and tap"], say:"me levanto", po:[["⏰","me levanto","I get up"],["💼","trabajo","I work"],["🍽️","como","I have lunch"]]},
   {q:["Escucha y elige","Listen and choose"], say:"Son las tres y media", o:[["3:30"],["3:15"],["2:30"]]},
   {q:["¿A qué hora empieza Fátima a trabajar?","What time does Fátima start work?"], o:[["A las ocho.","At eight."],["A las cuatro.","At four."],["A las seis y media.","At half past six."]]},
   {q:["Lee: «Farmacia. Horario: de lunes a sábado, de 9:00 a 21:00. Domingo: cerrado». ¿Abre el domingo?","Read: «Pharmacy. Opening hours: Monday to Saturday, 9:00 to 21:00. Sunday: closed». Is it open on Sunday?"], o:[["No, el domingo está cerrada.","No, it is closed on Sunday."],["Sí, de 9:00 a 21:00.","Yes, from 9:00 to 21:00."],["Sí, por la mañana.","Yes, in the morning."]]},
   {q:["Yo ___ a las siete.","I ___ at seven."], o:[["me levanto","get up"],["levanto","lift"],["te levantas","you get up"]]},
   {q:["—¿Qué hora es? —___ las dos.","—What time is it? —___ two o'clock."], o:[["Son"],["Es"],["Están"]]},
   {q:["Después del viernes viene el…","After Friday comes…"], o:[["sábado","Saturday"],["jueves","Thursday"],["lunes","Monday"]]},
   {q:["Escucha y toca","Listen and tap"], say:"ceno", po:[["🍲🌙","ceno","I have dinner"],["😴","duermo","I sleep"],["👕","me visto","I get dressed"]]},
   {q:["¿Qué palabra es?","Which word is it?"], pic:"🌇", o:[["la tarde","the afternoon"],["la mañana","the morning"],["la noche","the night"]]}
  ],
  practice:[["En pareja: pregunta «¿A qué hora te levantas?» y «¿A qué hora te acuestas?».","In pairs: ask «What time do you get up?» and «What time do you go to bed?»."],["Escribe tu día en cuatro frases: me levanto a las…","Write your day in four sentences: I get up at…"]],
  trace:[["⏰","me levanto"],["🍽️","como"],["🛏️","me acuesto"]]
},
{ id:"a1s3", c:"esp", b:"A1", ic:"🚌", t:["En la guagua","On the bus"],
  goal:["Coger la guagua: preguntar adónde va, cuándo pasa y cuánto cuesta.","Take the bus: ask where it goes, when it comes and how much it costs."],
  learn:[
   {h:["Palabras de la guagua","Bus words"], pics:[["🚌","la guagua","the bus"],["🚏","la parada","the bus stop"],["🎫","el billete","the ticket"],["💳","la tarjeta","the card"],["🕐","el horario","the timetable"],["🔔","el timbre","the bell"]], tip:["En Canarias, el autobús se llama <b>guagua</b>.","In the Canary Islands, the bus is called <b>guagua</b>."]},
   {h:["Más palabras: moverse por la isla","More words: getting around the island"], pics:[["🚕","el taxi","the taxi"],["🚗","el coche","the car"],["🛵","la moto","the motorbike"],["🚲","la bicicleta","the bike"],["👣","a pie","on foot"],["✈️","el avión","the plane"],["⛴️","el barco","the boat"],["🚌🏢","la estación de guaguas","the bus station"]],
     words:[["el conductor","the driver"]],
     lines:[["Voy a clase a pie. Mi hermano va en moto.","I walk to class. My brother goes by motorbike."],["Para ir a Tenerife, cojo el barco o el avión.","To go to Tenerife, I take the boat or the plane."]]},
   {h:["Diálogo: en la parada","Dialogue: at the bus stop"], dlg:[
     ["Moussa","Buenos días. ¿Esta guagua va al hospital?","Good morning. Does this bus go to the hospital?"],
     ["Conductora","No. Para el hospital, coge la línea 12.","No. For the hospital, take line 12."],
     ["Moussa","¿Y dónde está la parada?","And where is the stop?"],
     ["Conductora","Allí, enfrente del banco.","Over there, opposite the bank."],
     ["Moussa","¿Cada cuánto pasa?","How often does it come?"],
     ["Conductora","Cada veinte minutos.","Every twenty minutes."],
     ["Moussa","¿Cuánto cuesta el billete?","How much is the ticket?"],
     ["Conductora","Dos euros. Con la tarjeta, menos.","Two euros. With the card, less."]]},
   {h:["Así se dice","How to say it"], p:["<b>Voy a</b> + un sitio: voy al hospital (a + el = al). <b>Voy en</b> + transporte: voy en guagua.","<b>Voy a</b> + a place: voy al hospital (a + el = al). <b>Voy en</b> + transport: voy en guagua."], lines:[["Voy al centro de salud en guagua.","I go to the health centre by bus."],["¿Esta guagua va a Telde?","Does this bus go to Telde?"],["¿Dónde me bajo para el mercado?","Where do I get off for the market?"],["Perdona, ¿me avisas en mi parada?","Excuse me, can you tell me at my stop?"]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"el billete", po:[["🎫","el billete","the ticket"],["💳","la tarjeta","the card"],["🚏","la parada","the bus stop"]]},
   {q:["Escucha y toca","Listen and tap"], say:"la parada", po:[["🚏","la parada","the bus stop"],["🕐","el horario","the timetable"],["🔔","el timbre","the bell"]]},
   {q:["Escucha y elige","Listen and choose"], say:"Cada veinte minutos", o:[["Cada veinte minutos.","Every twenty minutes."],["Cada diez minutos.","Every ten minutes."],["A las doce.","At twelve."]]},
   {q:["¿Qué línea va al hospital?","Which line goes to the hospital?"], o:[["La línea 12.","Line 12."],["La línea 2.","Line 2."],["La línea 20.","Line 20."]]},
   {q:["Lee: «Línea 12. Primera guagua: 6:30. Última guagua: 22:00». ¿A qué hora sale la última?","Read: «Line 12. First bus: 6:30. Last bus: 22:00». What time does the last one leave?"], o:[["A las diez de la noche.","At ten at night."],["A las seis y media.","At half past six."],["A las doce.","At twelve."]]},
   {q:["Voy ___ trabajo en guagua.","I go ___ work by bus."], o:[["al","to"],["el","the"],["en","in"]]},
   {q:["Voy al mercado ___ guagua.","I go to the market ___ bus."], o:[["en","by"],["a","to the"],["de","of"]]},
   {q:["Quieres bajar en la próxima parada. Tocas…","You want to get off at the next stop. You press…"], o:[["el timbre.","the bell."],["el billete.","the ticket."],["la tarjeta.","the card."]]},
   {q:["Escucha y toca","Listen and tap"], say:"la bicicleta", po:[["🚲","la bicicleta","the bike"],["🛵","la moto","the motorbike"],["🚕","el taxi","the taxi"]]},
   {q:["¿Qué palabra es?","Which word is it?"], pic:"⛴️", o:[["el barco","the boat"],["el avión","the plane"],["el coche","the car"]]}
  ],
  practice:[["En pareja: uno pregunta adónde va la guagua y el otro contesta.","In pairs: one asks where the bus goes and the other answers."],["Busca en el móvil qué guagua va de tu casa a clase.","Find on your phone which bus goes from your home to class."]],
  trace:[["🚏","la parada"],["🎫","el billete"],["🚌","la guagua"]]
},
{ id:"a1s4", c:"esp", b:"A1", ic:"🗺️", t:["¿Dónde está? El barrio","Where is it? The neighbourhood"],
  goal:["Preguntar dónde está un sitio y entender el camino.","Ask where a place is and understand the way."],
  learn:[
   {h:["Sitios del barrio","Places in the neighbourhood"], pics:[["💊","la farmacia","the pharmacy"],["🏦","el banco","the bank"],["🛒","el supermercado","the supermarket"],["🏥","el centro de salud","the health centre"],["📮","Correos","the post office"],["🏫","el colegio","the school"]]},
   {h:["Diálogo: en la calle","Dialogue: in the street"], dlg:[
     ["Grace","Perdona, ¿hay una farmacia cerca?","Excuse me, is there a pharmacy nearby?"],
     ["Vecino","Sí, hay una en la calle Ejemplo.","Yes, there is one on Calle Ejemplo."],
     ["Grace","¿Está lejos?","Is it far?"],
     ["Vecino","No, está a cinco minutos andando.","No, it's five minutes' walk."],
     ["Grace","¿Cómo voy?","How do I get there?"],
     ["Vecino","Sigue todo recto y gira la segunda a la derecha.","Go straight on and take the second right."],
     ["Grace","¿Todo recto y la segunda a la derecha?","Straight on and the second right?"],
     ["Vecino","Sí. Está al lado del banco.","Yes. It's next to the bank."]]},
   {h:["El camino","The way"], pics:[["⬆️","todo recto","straight on"],["➡️","a la derecha","on the right"],["⬅️","a la izquierda","on the left"]], words:[["cerca","near"],["lejos","far"]]},
   {h:["Más palabras: el barrio","More words: the neighbourhood"], pics:[["🏘️","el barrio","the neighbourhood"],["🌳","el parque","the park"],["⛲","la plaza","the square"],["🥖🏪","la panadería","the bakery"],["👮","la policía","the police"]],
     lines:[["Mi barrio tiene un parque y una plaza.","My neighbourhood has a park and a square."],["La panadería está cerca de mi casa.","The bakery is near my house."]]},
   {h:["Así se dice","How to say it"], p:["<b>Hay</b> + algo que no conoces: hay una farmacia. <b>Está</b> + dónde: la farmacia está al lado del banco.","<b>Hay</b> + something you don't know: there is a pharmacy. <b>Está</b> + where: the pharmacy is next to the bank."], lines:[["¿Hay un supermercado por aquí?","Is there a supermarket around here?"],["¿Dónde está el centro de salud?","Where is the health centre?"],["Está enfrente del colegio.","It's opposite the school."],["Está cerca. Está lejos.","It's near. It's far."]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"a la derecha", po:[["➡️","a la derecha","on the right"],["⬅️","a la izquierda","on the left"],["⬆️","todo recto","straight on"]]},
   {q:["Escucha y toca","Listen and tap"], say:"el centro de salud", po:[["🏥","el centro de salud","the health centre"],["🏦","el banco","the bank"],["📮","Correos","the post office"]]},
   {q:["Escucha y elige","Listen and choose"], say:"Está a cinco minutos", o:[["Está a cinco minutos.","It's five minutes away."],["Está a quince minutos.","It's fifteen minutes away."],["Son las cinco.","It's five o'clock."]]},
   {q:["¿Dónde está la farmacia?","Where is the pharmacy?"], o:[["Al lado del banco.","Next to the bank."],["Enfrente del colegio.","Opposite the school."],["Muy lejos.","Very far."]]},
   {q:["Lee el cartel: «Centro de salud ➡️ 200 m». ¿Hacia dónde vas?","Read the sign: «Health centre ➡️ 200 m». Which way do you go?"], o:[["A la derecha.","To the right."],["A la izquierda.","To the left."],["Hacia atrás.","Backwards."]]},
   {q:["___ un banco en mi calle.","___ a bank in my street."], o:[["Hay","There is"],["Está","It is"],["Es","It's"]]},
   {q:["El supermercado ___ enfrente del colegio.","The supermarket ___ opposite the school."], o:[["está","is"],["hay","there is"],["es","is (ser)"]]},
   {q:["Completa: «Sigue ___ recto».","Complete: «Sigue ___ recto»."], o:[["todo"],["toda"],["todos"]]},
   {q:["Escucha y toca","Listen and tap"], say:"la panadería", po:[["🥖🏪","la panadería","the bakery"],["🌳","el parque","the park"],["👮","la policía","the police"]]},
   {q:["La farmacia está a dos minutos andando. Está muy…","The pharmacy is two minutes' walk away. It's very…"], o:[["cerca","near"],["lejos","far"],["enfrente","opposite"]]}
  ],
  practice:[["En pareja: explica cómo ir de la escuela a la parada de guagua.","In pairs: explain how to go from the school to the bus stop."],["Dibuja tu calle y escribe qué hay: una farmacia, un bar…","Draw your street and write what there is: a pharmacy, a bar…"]],
  trace:[["💊","la farmacia"],["➡️","a la derecha"],["⬅️","a la izquierda"]]
},
{ id:"a1s5", c:"esp", b:"A1", ic:"🍅", t:["En el mercado y el súper","At the market and the supermarket"],
  goal:["Comprar comida: pedir, preguntar el precio y pagar.","Buy food: ask for things, ask the price and pay."],
  learn:[
   {h:["La compra","The shopping"], pics:[["🍅","tomates","tomatoes"],["🥔","papas","potatoes"],["🍌","plátanos","bananas"],["🥚","huevos","eggs"],["🐟","pescado","fish"],["🍗","pollo","chicken"]], tip:["En Canarias se dice <b>papas</b>, no patatas.","In the Canary Islands people say <b>papas</b>, not patatas."]},
   {h:["Más palabras: la compra","More words: the shopping"], pics:[["🥩","carne","meat"],["🧀","queso","cheese"],["🧅","cebollas","onions"],["🍎","manzanas","apples"],["🍊","naranjas","oranges"],["🛍️","la bolsa","the bag"],["🏷️💶","el precio","the price"]],
     words:[["lentejas","lentils"],["la caja","the checkout"]],
     lines:[["Quiero medio kilo de queso y una bolsa, por favor.","I'd like half a kilo of cheese and a bag, please."],["¿Dónde está la caja?","Where is the checkout?"]]},
   {h:["Diálogo: en el mercado","Dialogue: at the market"], dlg:[
     ["Vendedora","Buenos días. ¿Qué te pongo?","Good morning. What can I get you?"],
     ["Ibrahim","Me pones un kilo de tomates, por favor.","A kilo of tomatoes, please."],
     ["Vendedora","Aquí tienes. ¿Algo más?","Here you are. Anything else?"],
     ["Ibrahim","Sí, medio kilo de papas y una docena de huevos.","Yes, half a kilo of potatoes and a dozen eggs."],
     ["Vendedora","Muy bien. ¿Algo más?","Very good. Anything else?"],
     ["Ibrahim","No, nada más. ¿Cuánto es?","No, nothing else. How much is it?"],
     ["Vendedora","Son seis euros con cincuenta.","That's six euros fifty."],
     ["Ibrahim","¿Puedo pagar con tarjeta?","Can I pay by card?"]]},
   {h:["Así se dice","How to say it"], p:["Para pedir: <b>quiero</b> o <b>me pones</b> + cantidad: un kilo, medio kilo, una docena.","To ask for things: <b>quiero</b> or <b>me pones</b> + amount: a kilo, half a kilo, a dozen."], lines:[["Quiero dos kilos de plátanos.","I'd like two kilos of bananas."],["¿Cuánto cuesta el pescado?","How much is the fish?"],["Cuesta ocho euros el kilo.","It costs eight euros a kilo."],["Nada más, gracias.","Nothing else, thanks."]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"huevos", po:[["🥚","huevos","eggs"],["🐟","pescado","fish"],["🍗","pollo","chicken"]]},
   {q:["Escucha y toca","Listen and tap"], say:"papas", po:[["🥔","papas","potatoes"],["🍅","tomates","tomatoes"],["🍌","plátanos","bananas"]]},
   {q:["Escucha y elige","Listen and choose"], say:"Son seis euros con cincuenta", o:[["6,50 €"],["5,60 €"],["16,50 €"]]},
   {q:["¿Cuántos huevos compra Ibrahim?","How many eggs does Ibrahim buy?"], o:[["Doce.","Twelve."],["Seis.","Six."],["Uno.","One."]]},
   {q:["Lee: «Oferta: pollo, 5 € el kilo. Plátanos, 2 € el kilo». ¿Cuánto cuesta un kilo de plátanos?","Read: «Offer: chicken, €5 a kilo. Bananas, €2 a kilo». How much is a kilo of bananas?"], o:[["Dos euros.","Two euros."],["Cinco euros.","Five euros."],["Siete euros.","Seven euros."]]},
   {q:["—¿Qué te pongo? —___ un kilo de tomates.","—What can I get you? —___ a kilo of tomatoes."], o:[["Quiero","I'd like"],["Tengo","I have"],["Soy","I am"]]},
   {q:["Una docena son…","A dozen is…"], o:[["doce.","twelve."],["diez.","ten."],["dos.","two."]]},
   {q:["Para pagar, preguntas…","To pay, you ask…"], o:[["¿Cuánto es?","How much is it?"],["¿Qué hora es?","What time is it?"],["¿Dónde está?","Where is it?"]]},
   {q:["Escucha y toca","Listen and tap"], say:"cebollas", po:[["🧅","cebollas","onions"],["🍎","manzanas","apples"],["🧀","queso","cheese"]]},
   {q:["¿Qué palabra es?","Which word is it?"], pic:"🥩", o:[["carne","meat"],["pescado","fish"],["pollo","chicken"]]}
  ],
  practice:[["En pareja: uno vende y el otro compra tres cosas. Después, cambia de papel.","In pairs: one sells and the other buys three things. Then swap roles."],["Escribe tu lista de la compra con cantidades: un kilo de…, una docena de…","Write your shopping list with amounts: a kilo of…, a dozen…"]],
  trace:[["🍅","un kilo"],["🥚","una docena"],["💶","¿Cuánto es?"]]
},
{ id:"a1s6", c:"esp", b:"A1", ic:"🩺", t:["En el centro de salud","At the health centre"],
  goal:["Pedir cita y explicar al médico qué te pasa.","Make an appointment and tell the doctor what's wrong."],
  learn:[
   {h:["¿Qué te pasa?","What's wrong?"], pics:[["🤒","tengo fiebre","I have a temperature"],["🤕","me duele la cabeza","I have a headache"],["🤧","estoy resfriado","I have a cold"],["😷","tengo tos","I have a cough"],["🤢","tengo náuseas","I feel sick"],["🩺","el médico","the doctor"]]},
   {h:["Más palabras: el cuerpo y la consulta","More words: the body and the doctor's"], pics:[["👄","la boca","the mouth"],["❤️","el corazón","the heart"],["🥱","estoy cansado","I'm tired"],["👩‍⚕️","la enfermera","the nurse"],["💳🏥","la tarjeta sanitaria","the health card"],["🩸🧪","el análisis de sangre","the blood test"]],
     words:[["la garganta","the throat"],["la espalda","the back"],["el estómago","the stomach"]],
     lines:[["Me duele la espalda desde hace una semana.","My back has hurt for a week."],["La enfermera me hace un análisis de sangre.","The nurse does a blood test on me."]]},
   {h:["Diálogo: en la consulta","Dialogue: at the doctor's"], dlg:[
     ["Médico","Hola, Rosa. ¿Qué te pasa?","Hello, Rosa. What's wrong?"],
     ["Rosa","Me duele mucho la garganta.","My throat hurts a lot."],
     ["Médico","¿Desde cuándo?","Since when?"],
     ["Rosa","Desde hace tres días.","For three days."],
     ["Médico","¿Tienes fiebre?","Do you have a temperature?"],
     ["Rosa","Sí, un poco, por la noche.","Yes, a little, at night."],
     ["Médico","Vale. Toma este jarabe tres veces al día.","OK. Take this syrup three times a day."],
     ["Rosa","Muchas gracias. ¿Tengo que volver?","Thank you very much. Do I have to come back?"]]},
   {h:["Así se dice","How to say it"], p:["<b>Me duele</b> + una parte del cuerpo. <b>Tengo</b> + fiebre, tos, frío. <b>Desde hace</b> + tiempo.","<b>Me duele</b> + a part of the body. <b>Tengo</b> + temperature, cough, cold. <b>Desde hace</b> + time."], lines:[["Quiero pedir cita para el médico.","I want to make an appointment with the doctor."],["Me duele la espalda desde hace una semana.","My back has hurt for a week."],["Tengo tos y fiebre.","I have a cough and a temperature."],["¿Me lo puedes escribir, por favor?","Can you write it down for me, please?"]], tip:["La cita se pide por teléfono, por internet o en el mostrador del centro de salud.","You make an appointment by phone, online or at the health centre desk."]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"tengo tos", po:[["😷","tengo tos","I have a cough"],["🤧","estoy resfriado","I have a cold"],["🤒","tengo fiebre","I have a temperature"]]},
   {q:["Escucha y toca","Listen and tap"], say:"me duele la cabeza", po:[["🤕","me duele la cabeza","I have a headache"],["🤢","tengo náuseas","I feel sick"],["🩺","el médico","the doctor"]]},
   {q:["Escucha y elige","Listen and choose"], say:"Desde hace tres días", o:[["Desde hace tres días.","For three days."],["Desde hace tres semanas.","For three weeks."],["A las tres.","At three."]]},
   {q:["¿Qué le duele a Rosa?","What hurts Rosa?"], o:[["La garganta.","Her throat."],["La cabeza.","Her head."],["La espalda.","Her back."]]},
   {q:["Lee el SMS: «Cita: Dr. Ejemplo, martes 14, a las 10:30, consulta 3». ¿Qué día es la cita?","Read the text message: «Appointment: Dr Ejemplo, Tuesday 14th, 10:30, room 3». What day is the appointment?"], o:[["El martes.","On Tuesday."],["El jueves.","On Thursday."],["El lunes.","On Monday."]]},
   {q:["Me ___ la espalda.","My back ___."], o:[["duele","hurts"],["tengo","I have"],["estoy","I am"]]},
   {q:["___ fiebre y tos.","I ___ a temperature and a cough."], o:[["Tengo","have"],["Me duele","hurts"],["Estoy","am"]]},
   {q:["No entiendes al médico. Dices…","You don't understand the doctor. You say…"], o:[["¿Me lo puedes repetir, por favor?","Can you repeat it, please?"],["Hasta mañana.","See you tomorrow."],["Me llamo Rosa.","My name is Rosa."]]},
   {q:["Escucha y toca","Listen and tap"], say:"la enfermera", po:[["👩‍⚕️","la enfermera","the nurse"],["🩺","el médico","the doctor"],["💳🏥","la tarjeta sanitaria","the health card"]]},
   {q:["¿Qué palabra es?","Which word is it?"], pic:"👄", o:[["la boca","the mouth"],["la espalda","the back"],["la garganta","the throat"]]}
  ],
  practice:[["En pareja: uno es el médico y el otro explica qué le pasa.","In pairs: one is the doctor and the other explains what's wrong."],["Practica una llamada: pide cita para el jueves por la mañana.","Practise a phone call: make an appointment for Thursday morning."]],
  trace:[["🤒","tengo fiebre"],["🤕","me duele"],["📅","pedir cita"]]
},
{ id:"a1s7", c:"esp", b:"A1", ic:"💊", t:["En la farmacia","At the pharmacy"],
  goal:["Pedir algo en la farmacia y entender cómo tomar una medicina.","Ask for something at the pharmacy and understand how to take a medicine."],
  learn:[
   {h:["En la farmacia","At the pharmacy"], pics:[["🧾","la receta","the prescription"],["💊","las pastillas","the pills"],["🧴","la crema","the cream"],["🌡️","el termómetro","the thermometer"],["🩹","la tirita","the plaster"],["🥄","una cucharada","a spoonful"]]},
   {h:["Más palabras: medicinas","More words: medicines"], pics:[["💉","la vacuna","the vaccine"],["💧👁️","las gotas","the drops"],["👨‍⚕️💊","el farmacéutico","the pharmacist"],["🌼🤧","la alergia","the allergy"],["🌙💊","la farmacia de guardia","the duty pharmacy"]],
     words:[["el jarabe","the syrup"],["antes de comer","before meals"],["después de comer","after meals"],["tres veces al día","three times a day"]],
     lines:[["Toma el jarabe tres veces al día, después de comer.","Take the syrup three times a day, after meals."],["Tengo alergia. ¿Tienes algo para la alergia?","I have an allergy. Do you have something for allergies?"]]},
   {h:["Diálogo: con la receta","Dialogue: with the prescription"], dlg:[
     ["Farmacéutica","Hola, buenas tardes. ¿Qué necesitas?","Hello, good afternoon. What do you need?"],
     ["Pedro","Tengo esta receta del médico.","I have this prescription from the doctor."],
     ["Farmacéutica","A ver… Son estas pastillas. Toma una cada ocho horas.","Let's see… It's these pills. Take one every eight hours."],
     ["Pedro","¿Antes o después de comer?","Before or after meals?"],
     ["Farmacéutica","Después de comer, con agua.","After meals, with water."],
     ["Pedro","¿Cuántos días?","How many days?"],
     ["Farmacéutica","Una semana. Y no tomes alcohol.","A week. And don't drink alcohol."],
     ["Pedro","Vale. Muchas gracias.","OK. Thank you very much."]]},
   {h:["Así se dice","How to say it"], p:["En las instrucciones: <b>toma</b>, <b>no tomes</b>. <b>Cada</b> ocho horas = tres veces al día.","In instructions: <b>toma</b> (take), <b>no tomes</b> (don't take). <b>Cada</b> eight hours = three times a day."], lines:[["Toma una pastilla cada ocho horas.","Take one pill every eight hours."],["Ponte la crema por la noche.","Put the cream on at night."],["Antes de comer. Después de comer.","Before meals. After meals."],["¿Tienes algo para el dolor de cabeza?","Do you have something for a headache?"]], tip:["Si la farmacia está cerrada, mira en la puerta cuál es la <b>farmacia de guardia</b>.","If the pharmacy is closed, look on the door for the <b>duty pharmacy</b>."]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"la receta", po:[["🧾","la receta","the prescription"],["💊","las pastillas","the pills"],["🩹","la tirita","the plaster"]]},
   {q:["Escucha y toca","Listen and tap"], say:"la crema", po:[["🧴","la crema","the cream"],["🌡️","el termómetro","the thermometer"],["🥄","una cucharada","a spoonful"]]},
   {q:["Escucha y elige","Listen and choose"], say:"Cada ocho horas", o:[["Cada ocho horas.","Every eight hours."],["Cada ocho días.","Every eight days."],["A las ocho.","At eight."]]},
   {q:["¿Cuándo toma Pedro las pastillas?","When does Pedro take the pills?"], o:[["Después de comer.","After meals."],["Antes de dormir.","Before sleeping."],["Por la mañana.","In the morning."]]},
   {q:["Lee la caja: «1 comprimido cada 12 horas. No tomar más de 2 al día». ¿Cuántas pastillas puedes tomar al día?","Read the box: «1 tablet every 12 hours. Do not take more than 2 a day». How many pills can you take a day?"], o:[["Dos.","Two."],["Doce.","Twelve."],["Una.","One."]]},
   {q:["Tres veces al día = cada ___ horas.","Three times a day = every ___ hours."], o:[["ocho"],["tres"],["doce"]]},
   {q:["Te duele la cabeza. En la farmacia dices…","You have a headache. At the pharmacy you say…"], o:[["¿Tienes algo para el dolor de cabeza?","Do you have something for a headache?"],["¿Dónde está la parada?","Where is the bus stop?"],["Quiero un kilo de tomates.","I'd like a kilo of tomatoes."]]},
   {q:["La farmacia está cerrada. Buscas la farmacia…","The pharmacy is closed. You look for the pharmacy…"], o:[["de guardia.","on duty."],["del barrio.","of the neighbourhood."],["del hospital.","of the hospital."]]},
   {q:["Escucha y toca","Listen and tap"], say:"la vacuna", po:[["💉","la vacuna","the vaccine"],["💧👁️","las gotas","the drops"],["👨‍⚕️💊","el farmacéutico","the pharmacist"]]},
   {q:["¿Qué palabra es?","Which word is it?"], pic:"🌼🤧", o:[["la alergia","the allergy"],["la vacuna","the vaccine"],["el jarabe","the syrup"]]}
  ],
  practice:[["En pareja: uno es farmacéutico y explica cómo tomar la medicina.","In pairs: one is the pharmacist and explains how to take the medicine."],["Busca una caja de medicina en casa y lee cuántas veces al día se toma.","Find a medicine box at home and read how many times a day you take it."]],
  trace:[["💊","las pastillas"],["🧾","la receta"],["🧴","la crema"]]
},
{ id:"a1s8", c:"esp", b:"A1", ic:"🔑", t:["Buscar casa","Looking for a home"],
  goal:["Leer un anuncio de alquiler y preguntar por un piso o una habitación.","Read a rental advert and ask about a flat or a room."],
  learn:[
   {h:["La casa","The home"], pics:[["🏢","el piso","the flat"],["🛏️","la habitación","the room"],["🛋️","el salón","the living room"],["🍳","la cocina","the kitchen"],["🚿","el baño","the bathroom"],["🔑","la llave","the key"]]},
   {h:["Más palabras: el piso","More words: the flat"], pics:[["☀️🪑","la terraza","the terrace"],["⬆️⬇️","el ascensor","the lift"],["🪑🛏️","los muebles","the furniture"],["🏠💶","el alquiler","the rent"],["📢","el anuncio","the advert"],["👩‍💼🔑","la dueña","the landlady"]],
     words:[["la escalera","the stairs"],["la lavadora","the washing machine"],["la fianza","the deposit"]],
     lines:[["El piso tiene terraza, pero no tiene ascensor.","The flat has a terrace, but it doesn't have a lift."],["El alquiler es de quinientos euros al mes.","The rent is five hundred euros a month."]]},
   {h:["Diálogo: llamo por el anuncio","Dialogue: calling about the advert"], dlg:[
     ["Ana","Hola. Llamo por el anuncio de la habitación.","Hello. I'm calling about the room advert."],
     ["Dueño","Sí, dime.","Yes, go ahead."],
     ["Ana","¿Cuánto cuesta al mes?","How much is it per month?"],
     ["Dueño","Trescientos euros, con agua y luz.","Three hundred euros, with water and electricity."],
     ["Ana","¿Hay que pagar fianza?","Do I have to pay a deposit?"],
     ["Dueño","Sí, un mes de fianza.","Yes, one month's deposit."],
     ["Ana","¿Puedo verla mañana por la tarde?","Can I see it tomorrow afternoon?"],
     ["Dueño","Sí, a las cinco. Es en la calle Ejemplo, 12.","Yes, at five. It's at Calle Ejemplo, 12."]]},
   {h:["Los números grandes","Big numbers"], tiles:["cien","doscientos","trescientos","cuatrocientos","quinientos","mil"]},
   {h:["Así se dice","How to say it"], p:["Para describir: <b>tiene</b> dos habitaciones; <b>es</b> grande, pequeño, caro, barato; <b>está</b> cerca del centro.","To describe: <b>tiene</b> (it has) two rooms; <b>es</b> (it is) big, small, expensive, cheap; <b>está</b> (it is) near the centre."], lines:[["El piso tiene dos habitaciones y un baño.","The flat has two bedrooms and a bathroom."],["La habitación es pequeña, pero barata.","The room is small, but cheap."],["¿Está amueblado?","Is it furnished?"],["¿Cuándo puedo verlo?","When can I see it?"]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"la cocina", po:[["🍳","la cocina","the kitchen"],["🚿","el baño","the bathroom"],["🛋️","el salón","the living room"]]},
   {q:["Escucha y toca","Listen and tap"], say:"la llave", po:[["🔑","la llave","the key"],["🛏️","la habitación","the room"],["🏢","el piso","the flat"]]},
   {q:["Escucha y elige","Listen and choose"], say:"trescientos euros", o:[["300 €"],["30 €"],["3.000 €"]]},
   {q:["¿Cuánto es la fianza?","How much is the deposit?"], o:[["Un mes.","One month."],["Dos meses.","Two months."],["No hay fianza.","There is no deposit."]]},
   {q:["Lee el anuncio: «Se alquila piso. 2 habitaciones, 1 baño, cocina amueblada. 650 €/mes. Cerca del mercado». ¿Cuántas habitaciones tiene?","Read the advert: «Flat to rent. 2 bedrooms, 1 bathroom, furnished kitchen. €650/month. Near the market». How many bedrooms does it have?"], o:[["Dos.","Two."],["Una.","One."],["Seis.","Six."]]},
   {q:["El piso ___ dos habitaciones.","The flat ___ two bedrooms."], o:[["tiene","has"],["es","is"],["hay","there is"]]},
   {q:["La habitación ___ pequeña.","The room ___ small."], o:[["es","is"],["tiene","has"],["hay","there is"]]},
   {q:["«Se alquila» quiere decir…","«Se alquila» means…"], o:[["para alquilar.","for rent."],["para vender.","for sale."],["está cerrado.","it is closed."]]},
   {q:["Escucha y toca","Listen and tap"], say:"el ascensor", po:[["⬆️⬇️","el ascensor","the lift"],["☀️🪑","la terraza","the terrace"],["🪑🛏️","los muebles","the furniture"]]},
   {q:["Pagas el piso cada mes. Es…","You pay for the flat every month. It's…"], o:[["el alquiler","the rent"],["la fianza","the deposit"],["el anuncio","the advert"]]}
  ],
  practice:[["En pareja: uno llama por un anuncio y pregunta el precio y la fianza.","In pairs: one calls about an advert and asks the price and the deposit."],["Describe tu casa en tres frases: tiene…, es…, está…","Describe your home in three sentences: it has…, it is…, it is near…"]],
  trace:[["🔑","la llave"],["🏢","el piso"],["🛏️","la habitación"]]
},
{ id:"a1s9", c:"esp", b:"A1", ic:"👷", t:["El trabajo","Work"],
  goal:["Hablar de tu trabajo y leer una oferta de empleo sencilla.","Talk about your job and read a simple job offer."],
  learn:[
   {h:["Profesiones","Jobs"], pics:[["👷","albañil","builder"],["🧹","limpiador","cleaner"],["👩‍🍳","cocinera","cook"],["👨‍🌾","agricultor","farmer"],["💇","peluquero","hairdresser"],["🚚","repartidor","delivery driver"]], tip:["Muchas profesiones cambian: cocinero, cocinera. Otras no: el albañil, la albañil.","Many jobs change: cocinero, cocinera. Others don't: el albañil, la albañil."]},
   {h:["Más profesiones","More jobs"], pics:[["👨‍🔧","mecánico","mechanic"],["🎣","pescador","fisherman"]], words:[["camarera","waitress"],["cuidadora","carer"]]},
   {h:["Más palabras: en el trabajo","More words: at work"], pics:[["👨‍💼","el jefe","the boss"],["🏨","el hotel","the hotel"],["🏭","la fábrica","the factory"],["📃✍️","el contrato","the contract"],["💼💶","el sueldo","the salary"]],
     words:[["estoy en paro","I'm unemployed"]],
     lines:[["Trabajo en un hotel. Mi jefe es muy simpático.","I work in a hotel. My boss is very nice."],["Ahora estoy en paro. Busco trabajo.","I'm unemployed now. I'm looking for work."]]},
   {h:["Diálogo: una entrevista","Dialogue: an interview"], dlg:[
     ["Encargado","Hola, Grace. ¿En qué trabajas?","Hello, Grace. What do you do?"],
     ["Grace","Ahora busco trabajo. Soy cocinera.","I'm looking for work now. I'm a cook."],
     ["Encargado","¿Tienes experiencia?","Do you have experience?"],
     ["Grace","Sí, tengo tres años de experiencia en hoteles.","Yes, I have three years' experience in hotels."],
     ["Encargado","¿Sabes hablar inglés?","Can you speak English?"],
     ["Grace","Sí, hablo inglés y un poco de español.","Yes, I speak English and a little Spanish."],
     ["Encargado","¿Puedes trabajar los fines de semana?","Can you work at weekends?"],
     ["Grace","Sí, puedo trabajar los sábados y los domingos.","Yes, I can work on Saturdays and Sundays."]]},
   {h:["Así se dice","How to say it"], p:["<b>Soy</b> + profesión: soy cocinero. <b>Trabajo de</b> + profesión: trabajo de limpiador. <b>Sé</b> = lo he aprendido. <b>Puedo</b> = tengo tiempo o permiso.","<b>Soy</b> + job: I'm a cook. <b>Trabajo de</b> + job: I work as a cleaner. <b>Sé</b> = I have learned it. <b>Puedo</b> = I have time or permission."], lines:[["Trabajo de repartidor por las mañanas.","I work as a delivery driver in the mornings."],["Sé conducir. Tengo carné.","I can drive. I have a licence."],["Puedo empezar el lunes.","I can start on Monday."],["Busco trabajo de limpieza.","I'm looking for cleaning work."]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"albañil", po:[["👷","albañil","builder"],["🚚","repartidor","delivery driver"],["🧹","limpiador","cleaner"]]},
   {q:["Escucha y toca","Listen and tap"], say:"cocinera", po:[["👩‍🍳","cocinera","cook"],["💇","peluquero","hairdresser"],["👨‍🌾","agricultor","farmer"]]},
   {q:["Escucha y elige","Listen and choose"], say:"Puedo trabajar los sábados", o:[["Puedo trabajar los sábados.","I can work on Saturdays."],["No puedo trabajar los sábados.","I can't work on Saturdays."],["Trabajo los lunes.","I work on Mondays."]]},
   {q:["¿Cuántos años de experiencia tiene Grace?","How many years of experience does Grace have?"], o:[["Tres.","Three."],["Dos.","Two."],["Diez.","Ten."]]},
   {q:["Lee la oferta: «Se busca camarero/a. De lunes a viernes, de 8:00 a 15:00. Imprescindible: inglés. Envía tu currículum por correo». ¿Qué idioma piden?","Read the offer: «Waiter/waitress wanted. Monday to Friday, 8:00 to 15:00. Essential: English. Send your CV by email». Which language do they ask for?"], o:[["Inglés.","English."],["Francés.","French."],["Alemán.","German."]]},
   {q:["Yo ___ cocinero.","I ___ a cook."], o:[["soy","am"],["estoy","am (estar)"],["tengo","have"]]},
   {q:["___ conducir: tengo carné.","___ drive: I have a licence."], o:[["Sé","I can"],["Soy","I am"],["Tengo","I have"]]},
   {q:["En una entrevista te preguntan: «¿Tienes experiencia?». Contestas…","In an interview they ask: «Do you have experience?». You answer…"], o:[["Sí, dos años en un hotel.","Yes, two years in a hotel."],["Sí, a las dos.","Yes, at two."],["Me duele la cabeza.","I have a headache."]]},
   {q:["Escucha y toca","Listen and tap"], say:"pescador", po:[["🎣","pescador","fisherman"],["👨‍🔧","mecánico","mechanic"],["👨‍💼","el jefe","the boss"]]},
   {q:["¿Qué palabra es?","Which word is it?"], pic:"💼💶", o:[["el sueldo","the salary"],["el contrato","the contract"],["la fábrica","the factory"]]}
  ],
  practice:[["En pareja: haz una entrevista de trabajo corta: profesión, experiencia y horario.","In pairs: do a short job interview: job, experience and hours."],["Escribe tres frases para tu currículum: soy…, sé…, puedo…","Write three sentences for your CV: I am…, I know how to…, I can…"]],
  trace:[["👷","trabajo de"],["💼","experiencia"],["📄","el currículum"]]
},
{ id:"a1s10", c:"esp", b:"A1", ic:"🎒", t:["El colegio de los hijos","Your children's school"],
  goal:["Hablar con el tutor de tus hijos y entender un aviso del colegio.","Talk to your children's tutor and understand a note from school."],
  learn:[
   {h:["El colegio","School"], pics:[["👩‍🏫","la tutora","the tutor"],["🎒","la mochila","the school bag"],["📚","los libros","the books"],["📝","los deberes","the homework"],["📋","la reunión","the meeting"]]},
   {h:["Más palabras: el colegio","More words: school"], pics:[["✏️","el lápiz","the pencil"],["📓","el cuaderno","the notebook"],["👨‍🎓","el alumno","the pupil"],["🍽️🏫","el comedor","the canteen"],["🚌🌳","la excursión","the school trip"]],
     words:[["la autorización","the permission form"]],
     lines:[["Los niños comen en el comedor del colegio.","The children eat in the school canteen."]]},
   {h:["Más palabras: la familia","More words: the family"], pics:[["👨‍👩‍👧","la familia","the family"],["💍👨","el marido","the husband"],["💍👩","la mujer","the wife"],["🧒","los niños","the children"]],
     words:[["el amigo","the friend"]],
     lines:[["Mi marido y yo tenemos dos niños.","My husband and I have two children."],["Mi amiga Aminata me ayuda con los deberes.","My friend Aminata helps me with the homework."]]},
   {h:["Diálogo: con la tutora","Dialogue: with the tutor"], dlg:[
     ["Tutora","Hola, eres el padre de Nora, ¿verdad?","Hello, you're Nora's father, aren't you?"],
     ["Moussa","Sí, soy su padre. ¿Qué tal va Nora?","Yes, I'm her father. How is Nora doing?"],
     ["Tutora","Va muy bien, pero tiene que leer más en casa.","She's doing very well, but she has to read more at home."],
     ["Moussa","Vale. ¿Cuánto tiempo al día?","OK. How long a day?"],
     ["Tutora","Veinte minutos al día. Y el viernes hay excursión.","Twenty minutes a day. And on Friday there is a school trip."],
     ["Moussa","¿Tengo que firmar algo?","Do I have to sign something?"],
     ["Tutora","Sí, esta autorización. Y tiene que traer comida y agua.","Yes, this permission form. And she has to bring food and water."],
     ["Moussa","De acuerdo. Muchas gracias.","All right. Thank you very much."]]},
   {h:["Así se dice","How to say it"], p:["<b>Tener que</b> + verbo = es necesario: tengo que firmar, tiene que leer.","<b>Tener que</b> + verb = it is necessary: I have to sign, she has to read."], lines:[["¿A qué hora entran los niños?","What time do the children go in?"],["Mi hijo está enfermo. Hoy no va al colegio.","My son is ill. He's not going to school today."],["Tengo que hablar con la tutora.","I have to talk to the tutor."],["¿Me lo puedes explicar más despacio?","Can you explain it more slowly?"]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"la mochila", po:[["🎒","la mochila","the school bag"],["📚","los libros","the books"],["📝","los deberes","the homework"]]},
   {q:["Escucha y toca","Listen and tap"], say:"la reunión", po:[["📋","la reunión","the meeting"],["👩‍🏫","la tutora","the tutor"],["🎒","la mochila","the school bag"]]},
   {q:["Escucha y elige","Listen and choose"], say:"Tiene que leer más", o:[["Tiene que leer más.","She has to read more."],["Tiene que comer más.","She has to eat more."],["Tiene que dormir más.","She has to sleep more."]]},
   {q:["¿Qué hay el viernes?","What is on Friday?"], o:[["Una excursión.","A school trip."],["Una reunión.","A meeting."],["Un examen.","An exam."]]},
   {q:["Lee el aviso: «Reunión de familias: jueves 20, a las 16:00, en el aula de 3.º». ¿A qué hora es la reunión?","Read the note: «Parents' meeting: Thursday 20th, 16:00, in the Year 3 classroom». What time is the meeting?"], o:[["A las cuatro de la tarde.","At four in the afternoon."],["A las tres.","At three."],["A las ocho de la mañana.","At eight in the morning."]]},
   {q:["Mañana ___ que firmar la autorización.","Tomorrow I ___ to sign the permission form."], o:[["tengo","have"],["soy","am"],["estoy","am (estar)"]]},
   {q:["Tu hijo está enfermo. Llamas al colegio y dices…","Your son is ill. You call the school and say…"], o:[["Mi hijo está enfermo y hoy no va.","My son is ill and won't come today."],["Quiero un kilo de tomates.","I'd like a kilo of tomatoes."],["¿Esta guagua va a Telde?","Does this bus go to Telde?"]]},
   {q:["La tutora habla muy rápido. Dices…","The tutor speaks very fast. You say…"], o:[["¿Me lo puedes explicar más despacio?","Can you explain it more slowly?"],["Muy bien, gracias.","Very well, thanks."],["Hasta luego.","See you later."]]},
   {q:["Escucha y toca","Listen and tap"], say:"el cuaderno", po:[["📓","el cuaderno","the notebook"],["✏️","el lápiz","the pencil"],["👨‍🎓","el alumno","the pupil"]]},
   {q:["¿Qué palabra es?","Which word is it?"], pic:"💍👨", o:[["el marido","the husband"],["el amigo","the friend"],["los niños","the children"]]}
  ],
  practice:[["En pareja: uno es el tutor y el otro pregunta cómo va su hijo.","In pairs: one is the tutor and the other asks how their child is doing."],["Escribe una nota corta para el colegio: tu hijo no va hoy porque está enfermo.","Write a short note to the school: your child is not going today because they are ill."]],
  trace:[["🎒","el colegio"],["👩‍🏫","la tutora"],["📝","tengo que"]]
},
{ id:"a1s11", c:"esp", b:"A1", ic:"📱", t:["Por teléfono","On the phone"],
  goal:["Hablar por teléfono: pedir que repitan, deletrear y dejar un recado.","Talk on the phone: ask people to repeat, spell and leave a message."],
  learn:[
   {h:["Al teléfono","On the phone"], pics:[["📱","el móvil","the mobile"],["☎️","llamar","to call"],["🔁","repetir","to repeat"],["🐢","más despacio","more slowly"],["📝","el recado","the message"],["🔢","el número","the number"]]},
   {h:["Más palabras: el móvil","More words: the mobile"], pics:[["💬","el mensaje","the text message"],["📶","la wifi","the wifi"],["🔐","la contraseña","the password"],["🔌📱","el cargador","the charger"],["🔋","la batería","the battery"],["📷","la foto","the photo"],["📹📱","la videollamada","the video call"]],
     lines:[["Mi móvil no tiene batería. ¿Tienes un cargador?","My phone has no battery. Do you have a charger?"],["¿Cuál es la contraseña de la wifi?","What is the wifi password?"]]},
   {h:["Más palabras: las noticias","More words: the news"], pics:[["💻","el ordenador","the computer"],["📻","la radio","the radio"],["📰","el periódico","the newspaper"]]},
   {h:["Diálogo: dejo un recado","Dialogue: leaving a message"], dlg:[
     ["Recepcionista","Limpiezas Ejemplo, buenos días.","Ejemplo Cleaning, good morning."],
     ["Fátima","Hola, quiero hablar con el señor Pérez, por favor.","Hello, I'd like to speak to Mr Pérez, please."],
     ["Recepcionista","Ahora no está. ¿Quieres dejar un recado?","He isn't here now. Do you want to leave a message?"],
     ["Fátima","Sí. Soy Fátima Diallo. Llamo por la oferta de trabajo.","Yes. I'm Fátima Diallo. I'm calling about the job offer."],
     ["Recepcionista","Perdona, ¿puedes repetir el apellido?","Sorry, can you repeat the surname?"],
     ["Fátima","Diallo: de, i, a, ele, ele, o.","Diallo: D, I, A, L, L, O."],
     ["Recepcionista","¿Y tu número de teléfono?","And your phone number?"],
     ["Fátima","Es el 600 000 000. Gracias.","It's 600 000 000. Thanks."]]},
   {h:["El alfabeto","The alphabet"], tiles:["a","be","ce","de","e","efe","ge","hache","i","jota","ka","ele","eme","ene","eñe","o","pe","cu","erre","ese","te","u","uve","uve doble","equis","i griega","zeta"]},
   {h:["Así se dice","How to say it"], p:["Para contestar: «¿Diga?» o «¿Sí?». «¿De parte de quién?» = ¿quién llama?","To answer: «¿Diga?» or «¿Sí?». «¿De parte de quién?» = who is calling?"], lines:[["¿Puedes repetir, por favor?","Can you repeat, please?"],["Más despacio, por favor.","More slowly, please."],["No te oigo bien.","I can't hear you well."],["Te llamo más tarde.","I'll call you later."]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"más despacio", po:[["🐢","más despacio","more slowly"],["🔁","repetir","to repeat"],["📝","el recado","the message"]]},
   {q:["Escucha y toca","Listen and tap"], say:"el móvil", po:[["📱","el móvil","the mobile"],["🔢","el número","the number"],["☎️","llamar","to call"]]},
   {q:["Escucha y elige","Listen and choose"], say:"Jota, o, ese, e", o:[["José"],["Rosa"],["Josefa"]]},
   {q:["¿Por qué llama Fátima?","Why is Fátima calling?"], o:[["Por una oferta de trabajo.","About a job offer."],["Para pedir cita con el médico.","To make a doctor's appointment."],["Para alquilar un piso.","To rent a flat."]]},
   {q:["Lee el mensaje: «Hola, soy Luis. Hoy no puedo ir a clase. Te llamo mañana». ¿Qué pasa?","Read the message: «Hi, it's Luis. I can't go to class today. I'll call you tomorrow». What's happening?"], o:[["Luis no va a clase hoy.","Luis isn't going to class today."],["Luis va a clase mañana.","Luis is going to class tomorrow."],["Luis está en clase.","Luis is in class."]]},
   {q:["No oyes bien. Dices…","You can't hear well. You say…"], o:[["No te oigo bien. ¿Puedes repetir?","I can't hear you well. Can you repeat?"],["Muy bien, gracias.","Very well, thanks."],["Me llamo Fátima.","My name is Fátima."]]},
   {q:["¿___ repetir, por favor?","___ you repeat, please?"], o:[["Puedes","Can"],["Sabes","Do you know how to"],["Tienes","Do you have"]]},
   {q:["Contestas al teléfono. Dices…","You answer the phone. You say…"], o:[["¿Diga?","Hello?"],["¿Cuánto es?","How much is it?"],["Hasta mañana.","See you tomorrow."]]},
   {q:["Escucha y toca","Listen and tap"], say:"el cargador", po:[["🔌📱","el cargador","the charger"],["🔋","la batería","the battery"],["📶","la wifi","the wifi"]]},
   {q:["¿Qué palabra es?","Which word is it?"], pic:"📻", o:[["la radio","the radio"],["el periódico","the newspaper"],["el ordenador","the computer"]]}
  ],
  practice:[["En pareja, espalda con espalda: uno llama y deja un recado; el otro lo escribe.","In pairs, back to back: one calls and leaves a message; the other writes it down."],["Deletrea tu nombre y tu apellido a un compañero.","Spell your first name and surname to a classmate."]],
  trace:[["🔁","¿Puedes repetir?"],["🐢","más despacio"],["📝","el recado"]]
},
{ id:"a1s12", c:"esp", b:"A1", ic:"☀️", t:["Tiempo libre y planes","Free time and plans"],
  goal:["Decir lo que te gusta y quedar con alguien.","Say what you like and arrange to meet someone."],
  learn:[
   {h:["Tiempo libre","Free time"], pics:[["🏖️","la playa","the beach"],["⚽","el fútbol","football"],["🎵","la música","music"],["🚶","pasear","to go for a walk"],["📺","ver la tele","to watch TV"],["🥘","cocinar","to cook"]]},
   {h:["Más palabras: el tiempo libre","More words: free time"], pics:[["🎬","el cine","the cinema"],["📕","leer","to read"],["🏊","nadar","to swim"],["🏃","correr","to run"],["🏋️","el gimnasio","the gym"],["🤼","la lucha canaria","Canarian wrestling"],["🥾⛰️","hacer senderismo","to go hiking"],["🎨","pintar","to paint"],["🎉","la fiesta","the party"]],
     lines:[["Los sábados voy al gimnasio y los domingos hago senderismo.","On Saturdays I go to the gym and on Sundays I go hiking."],["¿Te gusta la lucha canaria?","Do you like Canarian wrestling?"]]},
   {h:["Diálogo: ¿quedamos?","Dialogue: shall we meet?"], dlg:[
     ["Ana","Kofi, ¿qué vas a hacer el domingo?","Kofi, what are you going to do on Sunday?"],
     ["Kofi","No sé. ¿Por qué?","I don't know. Why?"],
     ["Ana","Voy a ir a la playa de Las Canteras. ¿Vienes?","I'm going to go to Las Canteras beach. Are you coming?"],
     ["Kofi","¡Sí! Me gusta mucho la playa.","Yes! I really like the beach."],
     ["Ana","¿Quedamos a las diez en la parada?","Shall we meet at ten at the bus stop?"],
     ["Kofi","Mejor a las once. El domingo me levanto tarde.","Better at eleven. On Sundays I get up late."],
     ["Ana","Vale, a las once. ¿Te gusta el fútbol? Por la tarde hay partido.","OK, at eleven. Do you like football? There's a match in the afternoon."],
     ["Kofi","No, no me gusta mucho. Prefiero pasear.","No, I don't like it much. I prefer going for a walk."]]},
   {h:["Así se dice","How to say it"], p:["<b>Me gusta</b> + una cosa: me gusta la playa. <b>Me gustan</b> + varias: me gustan los perros. <b>Voy a</b> + verbo = un plan: voy a cocinar.","<b>Me gusta</b> + one thing: I like the beach. <b>Me gustan</b> + several: I like dogs. <b>Voy a</b> + verb = a plan: I'm going to cook."], lines:[["Me gusta mucho la música.","I really like music."],["No me gusta ver la tele.","I don't like watching TV."],["El sábado voy a cocinar para mi familia.","On Saturday I'm going to cook for my family."],["¿Quedamos el domingo? ¿A qué hora?","Shall we meet on Sunday? At what time?"]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"pasear", po:[["🚶","pasear","to go for a walk"],["📺","ver la tele","to watch TV"],["🥘","cocinar","to cook"]]},
   {q:["Escucha y toca","Listen and tap"], say:"la playa", po:[["🏖️","la playa","the beach"],["⚽","el fútbol","football"],["🎵","la música","music"]]},
   {q:["Escucha y elige","Listen and choose"], say:"Voy a ir a la playa", o:[["Voy a ir a la playa.","I'm going to go to the beach."],["Voy a ir al mercado.","I'm going to go to the market."],["Voy a ir al médico.","I'm going to go to the doctor."]]},
   {q:["¿A qué hora quedan Ana y Kofi?","What time do Ana and Kofi meet?"], o:[["A las once.","At eleven."],["A las diez.","At ten."],["Por la tarde.","In the afternoon."]]},
   {q:["Lee el cartel: «Concierto gratis en el parque. Sábado, 19:00». ¿Cuánto cuesta?","Read the poster: «Free concert in the park. Saturday, 19:00». How much does it cost?"], o:[["Nada, es gratis.","Nothing, it's free."],["Diecinueve euros.","Nineteen euros."],["Un euro.","One euro."]]},
   {q:["Me ___ los perros.","I ___ dogs."], o:[["gustan","like"],["gusta","like (one thing)"],["gusto","taste"]]},
   {q:["El domingo ___ a cocinar.","On Sunday I'm ___ to cook."], o:[["voy","going"],["soy","am"],["tengo","have"]]},
   {q:["Kofi no quiere ver el fútbol. ¿Qué prefiere?","Kofi doesn't want to watch football. What does he prefer?"], o:[["Pasear.","Going for a walk."],["Cocinar.","Cooking."],["Dormir.","Sleeping."]]},
   {q:["Escucha y toca","Listen and tap"], say:"nadar", po:[["🏊","nadar","to swim"],["🏃","correr","to run"],["🎨","pintar","to paint"]]},
   {q:["¿Qué palabra es?","Which word is it?"], pic:"🎬", o:[["el cine","the cinema"],["la fiesta","the party"],["el gimnasio","the gym"]]}
  ],
  practice:[["En pareja: queda con un compañero para el fin de semana: qué, dónde y a qué hora.","In pairs: arrange to meet a classmate at the weekend: what, where and what time."],["Escribe tres cosas que te gustan y una que no te gusta.","Write three things you like and one you don't like."]],
  trace:[["❤️","me gusta"],["📅","voy a"],["🕐","¿quedamos?"]]
},
/* === A1 · REPASO DE VOCABULARIO === */
{ id:"a1r1", c:"esp", b:"A1R", ic:"😊", t:["Personas: cómo eres y cómo estás","People: what you're like and how you feel"],
  goal:["Repasar y ampliar las palabras para hablar de ti: cómo te sientes, cómo eres, tu cuerpo, tus datos y tu familia.","Review and expand the words to talk about yourself: how you feel, what you're like, your body, your details and your family."],
  learn:[
   {h:["¿Cómo estás?","How are you?"], pics:[["😊","contento","happy"],["😢","triste","sad"],["🥶","tengo frío","I'm cold"],["🥱","estoy cansado","I'm tired"],["😠","enfadado","angry"],["😨","tengo miedo","I'm scared"],["🥵","tengo calor","I'm hot"],["😬","nervioso","nervous"]],
     words:[["tengo hambre","I'm hungry"]],
     lines:[["Hoy estoy contento: tengo un trabajo nuevo.","Today I'm happy: I have a new job."],["Tengo frío. ¿Cierras la ventana, por favor?","I'm cold. Can you close the window, please?"]]},
   {h:["¿Cómo eres?","What are you like?"], pics:[["🧓","mayor","elderly"],["🧔","la barba","the beard"],["👱","rubio","blond"]],
     words:[["alto","tall"],["bajo","short"],["joven","young"],["moreno","dark-haired"],["simpático","nice"]],
     lines:[["Mi hermano es alto y moreno. Tiene barba.","My brother is tall and dark-haired. He has a beard."],["Mi vecina es mayor y muy simpática.","My neighbour is elderly and very nice."]]},
   {h:["El cuerpo","The body"], pics:[["🙂","la cara","the face"],["👄","la boca","the mouth"],["❤️","el corazón","the heart"]],
     words:[["el pelo","the hair"],["el cuello","the neck"],["la garganta","the throat"],["la espalda","the back"],["el estómago","the stomach"]],
     lines:[["Me duele el cuello.","My neck hurts."],["Tiene el pelo largo y la cara redonda.","She has long hair and a round face."]]},
   {h:["Tus datos","Your details"], pics:[["🆔","el NIE","the NIE (foreigner ID number)"],["🎂🔢","la edad","age"],["🇸🇳🇪🇸","la nacionalidad","nationality"],["👶📅","la fecha de nacimiento","the date of birth"],["💍","casado","married"],["👰💔🤵","divorciado","divorced"]],
     words:[["el apellido","the surname"],["soltero","single"]],
     lines:[["Mi apellido es Diallo y tengo cuarenta años.","My surname is Diallo and I'm forty years old."],["Estoy casada. Mi marido es de Gambia.","I'm married. My husband is from Gambia."]]},
   {h:["La familia y los amigos","Family and friends"], pics:[["👨‍👩‍👧","la familia","the family"],["💍👨","el marido","the husband"],["🧒","los niños","the children"],["💑","la pareja","the partner"],["👶","el bebé","the baby"]],
     words:[["el amigo","the friend"],["el tío","the uncle"],["la prima","the cousin"],["el vecino","the neighbour"]],
     lines:[["Vivo con mi pareja y nuestro bebé en Telde.","I live with my partner and our baby in Telde."],["Mi tío y mi prima viven en Vecindario.","My uncle and my cousin live in Vecindario."]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"triste", po:[["😢","triste","sad"],["😊","contento","happy"],["😠","enfadado","angry"]]},
   {q:["Escucha y toca","Listen and tap"], say:"tengo frío", po:[["🥶","tengo frío","I'm cold"],["🥵","tengo calor","I'm hot"],["😨","tengo miedo","I'm scared"]]},
   {q:["Escucha y toca","Listen and tap"], say:"la barba", po:[["🧔","la barba","the beard"],["👱","rubio","blond"],["🧓","mayor","elderly"]]},
   {q:["Escucha y toca","Listen and tap"], say:"la pareja", po:[["💑","la pareja","the partner"],["🧒","los niños","the children"],["👨‍👩‍👧","la familia","the family"]]},
   {q:["Escucha y toca","Listen and tap"], say:"la cara", po:[["🙂","la cara","the face"],["👄","la boca","the mouth"],["❤️","el corazón","the heart"]]},
   {q:["¿Qué palabra es?","Which word is it?"], pic:"😬", o:[["nervioso","nervous"],["contento","happy"],["enfadado","angry"]]},
   {q:["Escucha y elige","Listen and choose"], say:"Mi hermano es alto y moreno", o:[["Mi hermano es alto y moreno.","My brother is tall and dark-haired."],["Mi hermano es bajo y rubio.","My brother is short and blond."],["Mi hermano es mayor.","My brother is elderly."]]},
   {q:["Quieres comer. Dices…","You want to eat. You say…"], o:[["Tengo hambre.","I'm hungry."],["Tengo frío.","I'm cold."],["Tengo miedo.","I'm scared."]]},
   {q:["Hace mucho sol en la playa. Dices…","It's very sunny on the beach. You say…"], o:[["Tengo calor.","I'm hot."],["Estoy triste.","I'm sad."],["Tengo hambre.","I'm hungry."]]},
   {q:["La hermana de mi padre es mi…","My father's sister is my…"], o:[["tía","aunt"],["hermana","sister"],["abuela","grandmother"]]},
   {q:["El hijo de mi tío es mi…","My uncle's son is my…"], o:[["primo","cousin"],["hermano","brother"],["vecino","neighbour"]]},
   {q:["¿Qué palabra no es del cuerpo?","Which word is not a part of the body?"], o:[["la prima","the cousin"],["el cuello","the neck"],["la espalda","the back"]]},
   {q:["En el formulario: «Estado civil». No tienes pareja y no estás casado. Escribes…","On the form: «Marital status». You don't have a partner and you're not married. You write…"], o:[["soltero","single"],["divorciado","divorced"],["casado","married"]]}
  ],
  practice:[["En pareja: describe a una persona de tu familia: cómo es y cómo está hoy.","In pairs: describe someone in your family: what they are like and how they are today."],["Escribe tres frases: cómo te sientes hoy, cómo eres y con quién vives.","Write three sentences: how you feel today, what you're like and who you live with."]],
  trace:[["😊","contento"],["🧔","la barba"],["💑","la pareja"]]
},
{ id:"a1r2", c:"esp", b:"A1R", ic:"🏝️", t:["La isla: naturaleza y tiempo","The island: nature and weather"],
  goal:["Repasar y ampliar las palabras para hablar de la isla: el paisaje, el tiempo, los transportes, los viajes y el tiempo libre al aire libre.","Review and expand the words to talk about the island: the landscape, the weather, transport, trips and free time outdoors."],
  learn:[
   {h:["El paisaje de la isla","The island's landscape"], pics:[["🏖️","la playa","the beach"],["🌋","el volcán","the volcano"],["⛰️","la montaña","the mountain"],["🏜️","las dunas","the dunes"],["🌲","el pinar","the pine forest"],["🏞️","el barranco","the ravine"],["🌴","la palmera","the palm tree"]],
     words:[["la costa","the coast"],["la cumbre","the summit"]],
     lines:[["En el sur de la isla hay playas y dunas.","In the south of the island there are beaches and dunes."],["Los domingos subimos a la cumbre: hay pinares y barrancos.","On Sundays we go up to the summit: there are pine forests and ravines."]]},
   {h:["¿Qué tiempo hace?","What's the weather like?"], pics:[["☀️🌡️","hace calor","it's hot"],["❄️🌡️","hace frío","it's cold"],["☁️","está nublado","it's cloudy"],["⛈️","la tormenta","the storm"],["🌈","el arcoíris","the rainbow"]],
     words:[["el verano","summer"],["el invierno","winter"]],
     lines:[["Hoy está nublado en el norte, pero en el sur hace sol.","Today it's cloudy in the north, but in the south it's sunny."],["En verano hace calor y en invierno hace un poco de frío.","In summer it's hot and in winter it's a bit cold."]]},
   {h:["En guagua, en coche o a pie","By bus, by car or on foot"], pics:[["🚌","la guagua","the bus"],["🚏","la parada","the bus stop"],["🚌🏢","la estación de guaguas","the bus station"],["🕐","el horario","the timetable"],["🚗","el coche","the car"],["🚕","el taxi","the taxi"],["🛵","la moto","the motorbike"],["🚲","la bicicleta","the bike"],["👣","a pie","on foot"]],
     words:[["el conductor","the driver"]],
     lines:[["La guagua sale de la estación de guaguas a las ocho.","The bus leaves the bus station at eight."],["Voy al trabajo a pie, pero los sábados cojo el coche.","I walk to work, but on Saturdays I take the car."]]},
   {h:["De viaje","On a trip"], pics:[["✈️","el avión","the plane"],["⛴️","el barco","the boat"],["🎫","el billete","the ticket"],["🏨","el hotel","the hotel"],["⚓","el puerto","the port"],["🛫","el aeropuerto","the airport"],["🧳","la maleta","the suitcase"],["🛣️","la carretera","the road"],["⛽","la gasolinera","the petrol station"]],
     lines:[["El barco a Tenerife sale del puerto a las nueve.","The boat to Tenerife leaves the port at nine."],["Mi maleta está en el hotel, cerca del aeropuerto.","My suitcase is at the hotel, near the airport."]]},
   {h:["Al aire libre","Outdoors"], pics:[["🥾⛰️","hacer senderismo","to go hiking"],["🏊","nadar","to swim"],["🚶","pasear","to go for a walk"],["🏃","correr","to run"],["🏕️","ir de acampada","to go camping"],["🤿","bucear","to dive"],["🏄","hacer surf","to go surfing"],["🧴☀️","la crema solar","the sun cream"]],
     lines:[["El sábado vamos a la playa: nadamos y buceamos.","On Saturday we're going to the beach: we swim and dive."],["Para hacer senderismo necesitas agua, una gorra y crema solar.","To go hiking you need water, a cap and sun cream."]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"la montaña", po:[["⛰️","la montaña","the mountain"],["🌋","el volcán","the volcano"],["🏖️","la playa","the beach"]]},
   {q:["Escucha y toca","Listen and tap"], say:"la tormenta", po:[["⛈️","la tormenta","the storm"],["🌈","el arcoíris","the rainbow"],["☁️","está nublado","it's cloudy"]]},
   {q:["Escucha y toca","Listen and tap"], say:"el puerto", po:[["⚓","el puerto","the port"],["🛫","el aeropuerto","the airport"],["⛽","la gasolinera","the petrol station"]]},
   {q:["Escucha y toca","Listen and tap"], say:"bucear", po:[["🤿","bucear","to dive"],["🏄","hacer surf","to go surfing"],["🏊","nadar","to swim"]]},
   {q:["Escucha y toca","Listen and tap"], say:"la maleta", po:[["🧳","la maleta","the suitcase"],["🎫","el billete","the ticket"],["🏨","el hotel","the hotel"]]},
   {q:["¿Qué palabra es?","Which word is it?"], pic:"🏜️", o:[["las dunas","the dunes"],["la costa","the coast"],["el barranco","the ravine"]]},
   {q:["Escucha y elige","Listen and choose"], say:"Los domingos subimos a la cumbre", o:[["Los domingos subimos a la cumbre.","On Sundays we go up to the summit."],["Los domingos bajamos a la playa.","On Sundays we go down to the beach."],["Los sábados vamos al puerto.","On Saturdays we go to the port."]]},
   {q:["Hay muchas nubes y no hay sol. Dices…","There are a lot of clouds and no sun. You say…"], o:[["Está nublado.","It's cloudy."],["Hace calor.","It's hot."],["Hay un arcoíris.","There's a rainbow."]]},
   {q:["Vas a Tenerife en barco. Primero vas…","You're going to Tenerife by boat. First you go…"], o:[["al puerto","to the port"],["al aeropuerto","to the airport"],["a la gasolinera","to the petrol station"]]},
   {q:["El coche no tiene gasolina. Vas a…","The car has no petrol. You go to…"], o:[["la gasolinera","the petrol station"],["la parada","the bus stop"],["la estación de guaguas","the bus station"]]},
   {q:["¿Qué palabra no es un transporte?","Which word is not a means of transport?"], o:[["la palmera","the palm tree"],["la moto","the motorbike"],["la bicicleta","the bike"]]},
   {q:["Vas a la playa en agosto. Te pones…","You're going to the beach in August. You put on…"], o:[["crema solar","sun cream"],["el billete","the ticket"],["el horario","the timetable"]]},
   {q:["En invierno, en la cumbre…","In winter, at the summit…"], o:[["hace frío.","it's cold."],["hace calor.","it's hot."],["hay dunas.","there are dunes."]]}
  ],
  practice:[["En pareja: cuenta un paseo por la isla: adónde vas, cómo vas y qué tiempo hace.","In pairs: describe a trip around the island: where you go, how you get there and what the weather is like."],["Escribe tres frases sobre tu lugar favorito de Gran Canaria.","Write three sentences about your favourite place in Gran Canaria."]],
  trace:[["⛰️","la montaña"],["⚓","el puerto"],["🧳","la maleta"]]
},
{ id:"a1r3", c:"esp", b:"A1R", ic:"🏛️", t:["Trámites, servicios y dinero","Paperwork, services and money"],
  goal:["Repasar y ampliar las palabras de los trámites, los servicios del barrio, el dinero, las tiendas y el trabajo.","Review and expand the words for paperwork, local services, money, shops and work."],
  learn:[
   {h:["Papeles y trámites","Paperwork"], pics:[["📄","el formulario","the form"],["✍️","la firma","the signature"],["🏠","la dirección","the address"],["📅","la cita","the appointment"],["🛂","la Oficina de Extranjería","the Immigration Office"],["🏘️📋","empadronarse","to register at the town hall"],["🏛️","el Cabildo","the Cabildo (island council)"],["🗳️","votar","to vote"]],
     words:[["el permiso de residencia","the residence permit"]],
     lines:[["Tengo cita en la Oficina de Extranjería el lunes.","I have an appointment at the Immigration Office on Monday."],["Rellena el formulario y pon tu firma aquí.","Fill in the form and sign here."]]},
   {h:["Servicios del barrio","Local services"], pics:[["🏦","el banco","the bank"],["📮","Correos","the post office"],["👮","la policía","the police"],["🚒","los bomberos","the fire brigade"],["🏥","el hospital","the hospital"],["📚🏛️","la biblioteca","the library"]],
     words:[["abierto","open"],["cerrado","closed"]],
     lines:[["Si hay un fuego, llama al 112.","If there's a fire, call 112."],["La biblioteca abre a las nueve y cierra a las dos.","The library opens at nine and closes at two."]]},
   {h:["El dinero","Money"], pics:[["💶","en efectivo","in cash"],["💳","con tarjeta","by card"],["🧾","la factura","the bill"],["💰","ahorrar","to save money"],["🏷️💶","el precio","the price"]],
     words:[["la caja","the checkout"],["pagar","to pay"],["cobrar","to get paid"]],
     lines:[["¿Pagas en efectivo o con tarjeta?","Are you paying in cash or by card?"],["Este mes quiero ahorrar: gasto menos en ropa.","This month I want to save money: I'm spending less on clothes."]]},
   {h:["De compras","Shopping"], pics:[["💊","la farmacia","the pharmacy"],["🛒","el supermercado","the supermarket"],["🥖🏪","la panadería","the bakery"],["🛍️","la bolsa","the bag"],["🐟🏪","la pescadería","the fishmonger's"],["🥩🏪","la carnicería","the butcher's"],["🍎🏪","la frutería","the greengrocer's"]],
     lines:[["Compro el pan en la panadería y la fruta en la frutería.","I buy bread at the bakery and fruit at the greengrocer's."],["¿Me da una bolsa, por favor?","Can I have a bag, please?"]]},
   {h:["En el trabajo","At work"], pics:[["👨‍💼","el jefe","the boss"],["📃✍️","el contrato","the contract"],["💼💶","el sueldo","the salary"],["🏭","la fábrica","the factory"],["🏢","la oficina","the office"],["🏖️📅","las vacaciones","the holidays"]],
     words:[["estoy en paro","I'm unemployed"],["el turno","the shift"],["la nómina","the payslip"],["el compañero","the colleague"]],
     lines:[["Trabajo en una fábrica; este mes tengo turno de noche.","I work in a factory; this month I'm on the night shift."],["En la nómina ves tu sueldo de cada mes.","On your payslip you can see your salary for each month."]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"los bomberos", po:[["🚒","los bomberos","the fire brigade"],["👮","la policía","the police"],["🏥","el hospital","the hospital"]]},
   {q:["Escucha y toca","Listen and tap"], say:"la factura", po:[["🧾","la factura","the bill"],["🏷️💶","el precio","the price"],["📃✍️","el contrato","the contract"]]},
   {q:["Escucha y toca","Listen and tap"], say:"la pescadería", po:[["🐟🏪","la pescadería","the fishmonger's"],["🥩🏪","la carnicería","the butcher's"],["🍎🏪","la frutería","the greengrocer's"]]},
   {q:["Escucha y toca","Listen and tap"], say:"votar", po:[["🗳️","votar","to vote"],["🏛️","el Cabildo","the Cabildo (island council)"],["🛂","la Oficina de Extranjería","the Immigration Office"]]},
   {q:["Escucha y toca","Listen and tap"], say:"en efectivo", po:[["💶","en efectivo","in cash"],["💳","con tarjeta","by card"],["💰","ahorrar","to save money"]]},
   {q:["¿Qué palabra es?","Which word is it?"], pic:"📚🏛️", o:[["la biblioteca","the library"],["el banco","the bank"],["Correos","the post office"]]},
   {q:["Escucha y elige","Listen and choose"], say:"¿Pagas en efectivo o con tarjeta?", o:[["¿Pagas en efectivo o con tarjeta?","Are you paying in cash or by card?"],["¿Pagas la factura de la luz?","Are you paying the electricity bill?"],["¿Tienes cita en el banco?","Do you have an appointment at the bank?"]]},
   {q:["Quieres enviar un paquete. Vas a…","You want to send a parcel. You go to…"], o:[["Correos","the post office"],["la biblioteca","the library"],["la panadería","the bakery"]]},
   {q:["Hay fuego en la cocina del vecino. Llamas a…","There's a fire in your neighbour's kitchen. You call…"], o:[["los bomberos","the fire brigade"],["el banco","the bank"],["la farmacia","the pharmacy"]]},
   {q:["No tienes trabajo. Dices…","You don't have a job. You say…"], o:[["Estoy en paro.","I'm unemployed."],["Tengo un contrato.","I have a contract."],["Trabajo en una fábrica.","I work in a factory."]]},
   {q:["En el supermercado, pagas en…","At the supermarket, you pay at…"], o:[["la caja","the checkout"],["la biblioteca","the library"],["Correos","the post office"]]},
   {q:["Hoy es domingo y la farmacia no abre. Está…","Today is Sunday and the pharmacy doesn't open. It's…"], o:[["cerrada.","closed."],["abierta.","open."],["nueva.","new."]]},
   {q:["En la nómina ves…","On your payslip you see…"], o:[["el sueldo","the salary"],["el horario de la guagua","the bus timetable"],["el precio del pan","the price of bread"]]}
  ],
  practice:[["En pareja: uno trabaja en la ventanilla y el otro pide una cita: qué necesita y a qué hora.","In pairs: one works at the counter and the other asks for an appointment: what they need and at what time."],["Escribe tres frases: dónde compras, cómo pagas y qué servicios usas en tu barrio.","Write three sentences: where you shop, how you pay and which services you use in your neighbourhood."]],
  trace:[["🚒","los bomberos"],["🧾","la factura"],["🗳️","votar"]]
},
{ id:"a1r4", c:"esp", b:"A1R", ic:"🎉", t:["Fiestas, cultura y creencias","Celebrations, culture and beliefs"],
  goal:["Repasar y ampliar las palabras de las fiestas, las creencias, la música y el arte, el tiempo libre y la comida de fiesta.","Review and expand the words for celebrations, beliefs, music and art, free time and party food."],
  learn:[
   {h:["Fiestas y celebraciones","Parties and celebrations"], pics:[["🎉","la fiesta","the party"],["🎂","el cumpleaños","the birthday"],["💒","la boda","the wedding"],["🎁","el regalo","the present"],["🎆","los fuegos artificiales","the fireworks"],["🥳","¡Felicidades!","Happy birthday! / Congratulations!"]],
     words:[["la romería","the pilgrimage festival"]],
     lines:[["El sábado es mi cumpleaños. ¿Vienes a la fiesta?","Saturday is my birthday. Are you coming to the party?"],["En la romería del pueblo hay música y comida.","At the village pilgrimage festival there's music and food."]]},
   {h:["Creencias","Beliefs"], pics:[["⛪","la iglesia","the church"],["🕌","la mezquita","the mosque"],["🙏","rezar","to pray"],["🌙🍽️","el Ramadán","Ramadan"],["🐑🎉","la Fiesta del Cordero","Eid al-Adha"],["🎄","la Navidad","Christmas"]],
     lines:[["Los viernes voy a la mezquita y mi vecina va a la iglesia los domingos.","On Fridays I go to the mosque and my neighbour goes to church on Sundays."],["En Ramadán cenamos tarde con toda la familia.","During Ramadan we have dinner late with the whole family."]]},
   {h:["Música y arte","Music and art"], pics:[["🎵","la música","music"],["🎬","el cine","the cinema"],["🎨","pintar","to paint"],["📷","la foto","the photo"],["🎭","el teatro","the theatre"],["🎤","cantar","to sing"],["🖼️","el museo","the museum"],["🥁","el tambor","the drum"]],
     words:[["la canción","the song"]],
     lines:[["Esta noche hay un concierto en la plaza.","Tonight there's a concert in the square."],["Me gusta cantar canciones de mi país.","I like singing songs from my country."]]},
   {h:["Tiempo libre","Free time"], pics:[["⚽","el fútbol","football"],["📕","leer","to read"],["🏋️","el gimnasio","the gym"],["🤼","la lucha canaria","Canarian wrestling"],["📺","ver la tele","to watch TV"],["🃏","jugar a las cartas","to play cards"]],
     words:[["el partido","the match"]],
     lines:[["El domingo vemos el partido de fútbol en el bar.","On Sunday we watch the football match at the bar."],["Después del trabajo voy al gimnasio o leo un libro.","After work I go to the gym or read a book."]]},
   {h:["Comida de fiesta","Party food"], pics:[["🧀","queso","cheese"],["🐟","pescado","fish"],["🍗","pollo","chicken"],["🥩","carne","meat"],["🍌","plátanos","bananas"],["🥘","cocinar","to cook"],["🥔🧂","las papas arrugadas","Canarian wrinkled potatoes"],["🌶️","el mojo","mojo (Canarian sauce)"],["🍰","la tarta","the cake"]],
     words:[["el postre","the dessert"]],
     lines:[["Para la fiesta cocinamos pescado con papas arrugadas y mojo.","For the party we cook fish with wrinkled potatoes and mojo."],["De postre hay tarta de cumpleaños.","For dessert there's birthday cake."]]}
  ],
  quiz:[
   {q:["Escucha y toca","Listen and tap"], say:"la mezquita", po:[["🕌","la mezquita","the mosque"],["⛪","la iglesia","the church"],["🖼️","el museo","the museum"]]},
   {q:["Escucha y toca","Listen and tap"], say:"el regalo", po:[["🎁","el regalo","the present"],["🎂","el cumpleaños","the birthday"],["🎆","los fuegos artificiales","the fireworks"]]},
   {q:["Escucha y toca","Listen and tap"], say:"cantar", po:[["🎤","cantar","to sing"],["🎨","pintar","to paint"],["📕","leer","to read"]]},
   {q:["Escucha y toca","Listen and tap"], say:"la tarta", po:[["🍰","la tarta","the cake"],["🧀","queso","cheese"],["🍌","plátanos","bananas"]]},
   {q:["Escucha y toca","Listen and tap"], say:"el tambor", po:[["🥁","el tambor","the drum"],["🎵","la música","music"],["🎬","el cine","the cinema"]]},
   {q:["¿Qué palabra es?","Which word is it?"], pic:"💒", o:[["la boda","the wedding"],["la Navidad","Christmas"],["el teatro","the theatre"]]},
   {q:["Escucha y elige","Listen and choose"], say:"El sábado es mi cumpleaños", o:[["El sábado es mi cumpleaños.","Saturday is my birthday."],["El sábado es mi boda.","Saturday is my wedding."],["El sábado voy al museo.","On Saturday I'm going to the museum."]]},
   {q:["Es el cumpleaños de tu amiga. Le dices…","It's your friend's birthday. You say…"], o:[["¡Felicidades!","Happy birthday!"],["¡Buenas noches!","Good night!"],["¡Adiós!","Goodbye!"]]},
   {q:["Quieres ver una obra con actores. Vas al…","You want to see a play with actors. You go to the…"], o:[["teatro","theatre"],["museo","museum"],["gimnasio","gym"]]},
   {q:["¿Qué palabra no es una fiesta?","Which word is not a celebration?"], o:[["el museo","the museum"],["la boda","the wedding"],["la romería","the pilgrimage festival"]]},
   {q:["Las papas arrugadas se comen con…","Wrinkled potatoes are eaten with…"], o:[["mojo","mojo sauce"],["leche","milk"],["tarta","cake"]]},
   {q:["La lucha canaria es…","Canarian wrestling is…"], o:[["un deporte","a sport"],["una comida","a food"],["una canción","a song"]]},
   {q:["Tus amigos te invitan a comer. Llevas…","Your friends invite you for a meal. You bring…"], o:[["un postre","a dessert"],["un formulario","a form"],["una factura","a bill"]]}
  ],
  practice:[["En pareja: habla de una fiesta importante para ti: cuándo es, qué comes y qué haces.","In pairs: talk about a celebration that is important to you: when it is, what you eat and what you do."],["Escribe tres frases: qué haces en tu tiempo libre, qué música te gusta y qué fiesta celebras.","Write three sentences: what you do in your free time, what music you like and which celebration you celebrate."]],
  trace:[["🎁","el regalo"],["🕌","la mezquita"],["🥁","el tambor"]]
},
/* === A2 · SITUACIONES DE LA VIDA DIARIA === */
{ id:"a2s1", c:"esp", b:"A2", ic:"🗓️", t:["¿Qué hiciste el fin de semana?","What did you do at the weekend?"],
  goal:["Contar qué hiciste el fin de semana.","Say what you did at the weekend."],
  learn:[
   {h:["El fin de semana","The weekend"], pics:[["🧹","limpié la casa","I cleaned the house"],["🛒","compré en el mercado","I shopped at the market"],["🍽️","comí con mi familia","I had lunch with my family"],["🚶","salí a pasear","I went out for a walk"],["📞","llamé a mi madre","I called my mother"],["💼","trabajé el sábado","I worked on Saturday"]]},
   {h:["Diálogo: el lunes en el trabajo","Dialogue: Monday at work"], dlg:[
     ["Luis","Buenos días, Nadia. ¿Qué tal el fin de semana?","Good morning, Nadia. How was the weekend?"],
     ["Nadia","Muy bien, gracias. El sábado trabajé por la mañana en el hotel.","Very good, thanks. On Saturday I worked in the morning at the hotel."],
     ["Luis","¿Y por la tarde?","And in the afternoon?"],
     ["Nadia","Por la tarde descansé un poco y luego salí con mis hijos al parque.","In the afternoon I rested a bit and then I went out to the park with my children."],
     ["Luis","¡Qué bien! ¿Y el domingo?","How nice! And on Sunday?"],
     ["Nadia","El domingo comí en casa de mi hermana. ¿Y tú? ¿Qué hiciste?","On Sunday I had lunch at my sister's house. And you? What did you do?"],
     ["Luis","Yo no salí. Limpié la casa y llamé a mis padres por videollamada.","I didn't go out. I cleaned the house and called my parents on a video call."],
     ["Nadia","¿Y el partido de fútbol? ¿Lo miraste en la tele?","And the football match? Did you watch it on TV?"],
     ["Luis","Sí, lo miré con mi vecino. ¡Ganamos dos a uno!","Yes, I watched it with my neighbour. We won two-one!"],
     ["Nadia","¡Qué suerte! Yo no lo miré: me acosté pronto.","Lucky you! I didn't watch it: I went to bed early."]]},
   {h:["Así se dice","How to say it"], p:["Para hablar del pasado: <b>-ar</b> → trabaj<b>é</b>, trabaj<b>aste</b>, trabaj<b>ó</b>. <b>-er</b> y <b>-ir</b> → com<b>í</b>, com<b>iste</b>, com<b>ió</b>; sal<b>í</b>, sal<b>iste</b>, sal<b>ió</b>. Va con <b>ayer</b>, <b>el sábado</b>, <b>la semana pasada</b>.","To talk about the past: <b>-ar</b> → I worked, you worked, he/she worked. <b>-er</b> and <b>-ir</b> → I ate, you ate, he/she ate; I went out, you went out, he/she went out. It goes with <b>yesterday</b>, <b>on Saturday</b>, <b>last week</b>."], lines:[["Ayer trabajé ocho horas.","Yesterday I worked eight hours."],["El sábado comí con mis amigos.","On Saturday I had lunch with my friends."],["La semana pasada salí poco.","Last week I didn't go out much."],["¿Qué hiciste el domingo?","What did you do on Sunday?"]]}
  ],
  quiz:[
   {q:["Escucha y elige","Listen and choose"], say:"Ayer comí en casa de mi hermana", o:[["Ayer comí en casa de mi hermana.","Yesterday I had lunch at my sister's house."],["Ayer cociné en casa de mi hermana.","Yesterday I cooked at my sister's house."],["Ayer limpié la casa de mi hermana.","Yesterday I cleaned my sister's house."]]},
   {q:["Escucha y elige","Listen and choose"], say:"El sábado trabajé por la mañana", o:[["El sábado trabajé por la mañana.","On Saturday I worked in the morning."],["El sábado descansé por la mañana.","On Saturday I rested in the morning."],["El sábado trabajé por la tarde.","On Saturday I worked in the afternoon."]]},
   {q:["¿Qué hizo Nadia el domingo?","What did Nadia do on Sunday?"], o:[["Comió en casa de su hermana.","She had lunch at her sister's house."],["Trabajó en el hotel.","She worked at the hotel."],["Miró el partido.","She watched the match."]]},
   {q:["¿Con quién miró Luis el partido?","Who did Luis watch the match with?"], o:[["Con su vecino.","With his neighbour."],["Con sus padres.","With his parents."],["Con Nadia.","With Nadia."]]},
   {q:["Lee el mensaje. ¿Qué hizo Samira el sábado por la noche?","Read the message. What did Samira do on Saturday night?"], txt:"Hola, Pilar, ¿qué tal? Yo bien, pero muy cansada. El sábado por la mañana trabajé en la tienda y por la tarde limpié la casa. Por la noche salí a cenar con mi marido a un restaurante del puerto. Comimos pescado y volvimos tarde. ¡El domingo no me levanté hasta las once!\nUn beso, Samira", o:[["Cenó fuera con su marido.","She had dinner out with her husband."],["Trabajó en la tienda.","She worked in the shop."],["Limpió la casa.","She cleaned the house."]]},
   {q:["Lee el aviso. ¿Qué hicieron los vecinos el domingo?","Read the notice. What did the neighbours do on Sunday?"], txt:"ASOCIACIÓN DE VECINOS EJEMPLO\n¡Gracias a todos! El domingo pasado más de cien vecinos limpiamos la playa del barrio. Recogimos cuarenta bolsas de basura y después desayunamos juntos en la plaza.\nPróxima actividad: plantar árboles en el parque. Sábado, a las 10:00.", o:[["Limpiaron la playa.","They cleaned the beach."],["Plantaron árboles.","They planted trees."],["Cenaron en la plaza.","They had dinner in the square."]]},
   {q:["Ayer yo ___ ocho horas.","Yesterday I ___ eight hours."], o:[["trabajé","worked"],["trabajo","work"],["trabajó","he/she worked"]]},
   {q:["El domingo mi hermana ___ pescado.","On Sunday my sister ___ fish."], o:[["cocinó","cooked"],["cociné","I cooked"],["cocinas","you cook"]]},
   {q:["¿Qué ___ tú el sábado? —Limpié la casa.","What ___ you do on Saturday? —I cleaned the house."], o:[["hiciste","did"],["hice","I did"],["haces","do"]]}
  ],
  practice:[["Escribe un mensaje a un amigo: qué hiciste el sábado (60-70 palabras).","Write a message to a friend: what you did on Saturday (60-70 words)."],["En pareja: pregunta a tu compañero qué hizo el fin de semana y cuéntalo a la clase (2 minutos).","In pairs: ask your partner what they did at the weekend and tell the class (2 minutes)."]],
  trace:[["🗓️","el fin de semana"],["💼","trabajé"],["🍽️","comí"]]
},
{ id:"a2s2", c:"esp", b:"A2", ic:"🧳", t:["Mi historia: de dónde vengo","My story: where I come from"],
  goal:["Contar de dónde vienes y qué hiciste al llegar.","Say where you come from and what you did when you arrived."],
  learn:[
   {h:["Mi vida en fechas","My life in dates"], pics:[["✈️","vine a España en 2019","I came to Spain in 2019"],["🎓","estudié en mi país","I studied in my country"],["🚌","fui a Madrid","I went to Madrid"],["👶","tuve una hija","I had a daughter"],["🏝️","estuve dos años en Tenerife","I was in Tenerife for two years"],["💍","me casé en 2015","I got married in 2015"]]},
   {h:["Diálogo: ¿cuándo viniste?","Dialogue: when did you come?"], dlg:[
     ["Carmen","Ibrahim, ¿de dónde eres?","Ibrahim, where are you from?"],
     ["Ibrahim","Soy de Senegal, de un pueblo cerca de Dakar.","I'm from Senegal, from a village near Dakar."],
     ["Carmen","¿Y cuándo viniste a España?","And when did you come to Spain?"],
     ["Ibrahim","Vine en 2018. Primero estuve un año en Almería.","I came in 2018. First I was in Almería for a year."],
     ["Carmen","¿Y qué hiciste allí?","And what did you do there?"],
     ["Ibrahim","Trabajé en los invernaderos. Fue un trabajo muy duro.","I worked in the greenhouses. It was very hard work."],
     ["Carmen","¿Y cuándo llegaste a Gran Canaria?","And when did you arrive in Gran Canaria?"],
     ["Ibrahim","En 2019. Un amigo me dijo: «Aquí hay trabajo en la construcción». Y vine.","In 2019. A friend told me: «There's work in construction here». And I came."],
     ["Carmen","¿Tuviste problemas con el idioma?","Did you have problems with the language?"],
     ["Ibrahim","Sí, muchos. Por eso vine a esta escuela.","Yes, a lot. That's why I came to this school."]]},
   {h:["Así se dice","How to say it"], p:["Verbos irregulares en pasado: <b>ir</b> y <b>ser</b> → fui, fuiste, fue. <b>tener</b> → tuve, tuviste, tuvo. <b>venir</b> → vine, viniste, vino. <b>estar</b> → estuve, estuviste, estuvo. Los años se dicen así: <b>2018</b> = dos mil dieciocho.","Irregular verbs in the past: <b>ir</b> (to go) and <b>ser</b> (to be) → I went, you went, he/she went. <b>tener</b> (to have) → I had, you had, he/she had. <b>venir</b> (to come) → I came, you came, he/she came. <b>estar</b> (to be) → I was, you were, he/she was. Years are said like this: <b>2018</b> = two thousand eighteen."], lines:[["Nací en 1990 en Marruecos.","I was born in 1990 in Morocco."],["Vine a España en 2019.","I came to Spain in 2019."],["Estuve dos años en Madrid.","I was in Madrid for two years."],["En 2021 tuve a mi hija.","In 2021 I had my daughter."]]}
  ],
  quiz:[
   {q:["Escucha y elige","Listen and choose"], say:"Vine a España en 2019", o:[["Vine a España en 2019.","I came to Spain in 2019."],["Vine a España en 2009.","I came to Spain in 2009."],["Vine a España en 2016.","I came to Spain in 2016."]]},
   {q:["Escucha y elige","Listen and choose"], say:"Estuve un año en Almería", o:[["Estuve un año en Almería.","I was in Almería for a year."],["Estuve un mes en Almería.","I was in Almería for a month."],["Estoy en Almería.","I'm in Almería."]]},
   {q:["¿Dónde trabajó Ibrahim en Almería?","Where did Ibrahim work in Almería?"], o:[["En los invernaderos.","In the greenhouses."],["En la construcción.","In construction."],["En un hotel.","In a hotel."]]},
   {q:["¿Por qué vino Ibrahim a Gran Canaria?","Why did Ibrahim come to Gran Canaria?"], o:[["Un amigo le habló de trabajo.","A friend told him about work."],["Estudió aquí.","He studied here."],["Su familia vive aquí.","His family lives here."]]},
   {q:["Lee el correo. ¿Cuándo llegó Rosa a Gran Canaria?","Read the email. When did Rosa arrive in Gran Canaria?"], txt:"Asunto: ¡Hola desde Gran Canaria!\nQuerida Lucía:\nPor fin te escribo. Llegué a Gran Canaria en marzo, después de dos años en Sevilla. Al principio estuve en casa de mi primo, pero en junio tuve suerte: encontré un piso pequeño y un trabajo en una panadería. Ayer fui a la playa por primera vez.\nUn abrazo,\nRosa", o:[["En marzo.","In March."],["En junio.","In June."],["Ayer.","Yesterday."]]},
   {q:["Lee el anuncio. ¿Qué busca la asociación?","Read the ad. What is the association looking for?"], txt:"ASOCIACIÓN CULTURAL EJEMPLO\n¿Viniste a Canarias desde otro país? Buscamos personas que quieran contar su historia en nuestra exposición «Vine, viví, me quedé». Solo tienes que traer una foto de tu llegada y escribir unas líneas.\nMás información: los martes por la tarde en el local de la asociación.", o:[["Historias de personas de otros países.","Stories of people from other countries."],["Fotos de playas de Canarias.","Photos of beaches in the Canaries."],["Profesores de idiomas.","Language teachers."]]},
   {q:["El año pasado yo ___ a Madrid.","Last year I ___ to Madrid."], o:[["fui","went"],["fue","he/she went"],["voy","go"]]},
   {q:["¿Cuándo ___ tú a España? —En 2020.","When ___ to Spain? —In 2020."], o:[["viniste","did you come"],["vine","I came"],["vienes","do you come"]]},
   {q:["En 2021 mi hermana ___ un hijo.","In 2021 my sister ___ a son."], o:[["tuvo","had"],["tuve","I had"],["tiene","has"]]}
  ],
  practice:[["Escribe tu historia: de dónde eres, cuándo viniste y qué hiciste al llegar (60-80 palabras).","Write your story: where you are from, when you came and what you did when you arrived (60-80 words)."],["En pareja: dibuja una línea del tiempo de tu vida con cinco fechas y cuéntala.","In pairs: draw a timeline of your life with five dates and tell it."]],
  trace:[["✈️","vine"],["🚌","fui"],["🏝️","estuve"]]
},
{ id:"a2s3", c:"esp", b:"A2", ic:"🏦", t:["En el banco","At the bank"],
  goal:["Abrir una cuenta y entender un recibo.","Open an account and understand a bill."],
  learn:[
   {h:["Palabras del banco","Bank words"], pics:[["🏦","el banco","the bank"],["💳","la tarjeta","the card"],["🧾","el recibo","the bill"],["💶","la comisión","the fee"],["🔢","el número de cuenta","the account number"],["🏧","el cajero","the cash machine"]]},
   {h:["Diálogo: abrir una cuenta","Dialogue: opening an account"], dlg:[
     ["Empleado","Buenos días. ¿En qué puedo ayudarle?","Good morning. How can I help you?"],
     ["Grace","Hola. Quería abrir una cuenta para cobrar la nómina.","Hello. I'd like to open an account to receive my salary."],
     ["Empleado","Muy bien. ¿Me deja su NIE o su pasaporte?","Very good. Can I have your NIE or your passport?"],
     ["Grace","Aquí tiene. ¿La cuenta tiene comisiones?","Here you are. Does the account have fees?"],
     ["Empleado","Si cobra la nómina aquí, no paga nada. Si no, son cinco euros al mes.","If you receive your salary here, you don't pay anything. If not, it's five euros a month."],
     ["Grace","Vale. ¿Y cuánto cuesta la tarjeta?","OK. And how much does the card cost?"],
     ["Empleado","La tarjeta de débito es gratis. Le llega a casa en una semana.","The debit card is free. It arrives at your home in a week."],
     ["Grace","Perfecto. Otra pregunta: ¿puedo pagar aquí el recibo de la luz?","Perfect. Another question: can I pay the electricity bill here?"],
     ["Empleado","Sí, lo puede domiciliar. Así se paga solo cada mes.","Yes, you can set up a direct debit. That way it's paid automatically every month."],
     ["Grace","Muy bien, gracias. Firmo aquí, ¿no?","Very good, thanks. I sign here, right?"]]},
   {h:["Así se dice","How to say it"], p:["Los números grandes: <b>100</b> cien, <b>150</b> ciento cincuenta, <b>500</b> quinientos, <b>1000</b> mil, <b>1250</b> mil doscientos cincuenta. En España, los decimales llevan coma: <b>12,50 €</b> = doce euros con cincuenta.","Big numbers: <b>100</b> a hundred, <b>150</b> a hundred and fifty, <b>500</b> five hundred, <b>1000</b> a thousand, <b>1250</b> one thousand two hundred and fifty. In Spain, decimals use a comma: <b>12,50 €</b> = twelve euros fifty."], lines:[["Quería abrir una cuenta.","I'd like to open an account."],["¿Cuánto es la comisión?","How much is the fee?"],["¿Puedo domiciliar el recibo?","Can I set up a direct debit for the bill?"],["He perdido la tarjeta.","I've lost my card."]]}
  ],
  quiz:[
   {q:["Escucha y elige","Listen and choose"], say:"quinientos cincuenta euros", o:[["550 €","five hundred and fifty euros"],["515 €","five hundred and fifteen euros"],["505 €","five hundred and five euros"]]},
   {q:["Escucha y elige","Listen and choose"], say:"Quería abrir una cuenta", o:[["Quería abrir una cuenta.","I'd like to open an account."],["Quería cerrar una cuenta.","I'd like to close an account."],["Quería pagar un recibo.","I'd like to pay a bill."]]},
   {q:["¿Cuándo no paga comisión Grace?","When doesn't Grace pay a fee?"], o:[["Si cobra la nómina en el banco.","If she receives her salary at the bank."],["Si usa el cajero.","If she uses the cash machine."],["Si paga la luz.","If she pays for electricity."]]},
   {q:["¿Cuánto cuesta la tarjeta?","How much does the card cost?"], o:[["Nada, es gratis.","Nothing, it's free."],["Cinco euros al mes.","Five euros a month."],["Cincuenta euros.","Fifty euros."]]},
   {q:["Lee el recibo. ¿Cuánto se paga?","Read the bill. How much is paid?"], txt:"BANCO EJEMPLO · Recibo domiciliado\nTitular: Ana Ejemplo Ejemplo\nConcepto: luz – Eléctrica Ejemplo\nPeriodo: 1 de enero a 28 de febrero\nImporte: 86,40 €\nFecha de cargo: 5 de marzo\nCuenta: ES00 0000 0000 0000 0000 0000", o:[["Ochenta y seis euros con cuarenta.","Eighty-six euros forty."],["Veintiocho euros.","Twenty-eight euros."],["Cinco euros.","Five euros."]]},
   {q:["Lee el SMS. ¿Qué pasó?","Read the text message. What happened?"], txt:"BANCO EJEMPLO: Hoy, a las 18:32, alguien pagó 1250,00 € con su tarjeta acabada en 0000 en una tienda de internet. Si no fue usted, llame ahora al 600 000 000. Recuerde: el banco nunca le pide sus claves por SMS.", o:[["Alguien pagó 1250 € con la tarjeta.","Someone paid 1,250 € with the card."],["El banco cerró la cuenta.","The bank closed the account."],["El banco pide las claves.","The bank asks for the passwords."]]},
   {q:["¿Cómo se dice 750?","How do you say 750?"], o:[["setecientos cincuenta","seven hundred and fifty"],["setenta y cinco","seventy-five"],["siete mil cincuenta","seven thousand and fifty"]]},
   {q:["Buenos días. Yo ___ abrir una cuenta.","Good morning. ___ to open an account."], o:[["Quería","I'd like"],["Quieres","you want"],["Quieren","they want"]]}
  ],
  practice:[["En pareja: uno es el empleado del banco y el otro quiere abrir una cuenta. Pregunta por la comisión y la tarjeta (3 minutos).","In pairs: one is the bank clerk and the other wants to open an account. Ask about the fee and the card (3 minutes)."],["Mira un recibo de tu casa (luz o agua) y busca el importe y la fecha.","Look at a bill from home (electricity or water) and find the amount and the date."]],
  trace:[["🏦","el banco"],["🧾","el recibo"],["💳","la tarjeta"]]
},
{ id:"a2s4", c:"esp", b:"A2", ic:"💼", t:["El SEPE y buscar trabajo","The job centre and looking for work"],
  goal:["Hablar de tu experiencia en una entrevista de trabajo.","Talk about your experience in a job interview."],
  learn:[
   {h:["Buscar trabajo","Looking for work"], pics:[["📄","el currículum","the CV"],["🤝","la entrevista","the interview"],["🏢","la oficina de empleo","the job centre"],["📋","la oferta de trabajo","the job offer"],["🕗","la jornada completa","full-time"],["🧑‍🍳","la experiencia","experience"]]},
   {h:["Diálogo: la entrevista","Dialogue: the interview"], dlg:[
     ["Encargada","Buenos días, Yusuf. Siéntate, por favor. ¿Trabajaste antes en una cocina?","Good morning, Yusuf. Sit down, please. Did you work in a kitchen before?"],
     ["Yusuf","Sí. Trabajé tres años de ayudante de cocina en un hotel de Maspalomas.","Yes. I worked for three years as a kitchen assistant in a hotel in Maspalomas."],
     ["Encargada","¿Y por qué dejaste ese trabajo?","And why did you leave that job?"],
     ["Yusuf","El contrato terminó en octubre. Era un contrato de temporada.","The contract ended in October. It was a seasonal contract."],
     ["Encargada","Entiendo. ¿Hiciste algún curso?","I see. Did you do any course?"],
     ["Yusuf","Sí, el año pasado hice el curso de manipulador de alimentos.","Yes, last year I did the food handler course."],
     ["Encargada","Muy bien. El puesto es de jornada completa, de lunes a viernes. ¿Puedes trabajar de mañana?","Very good. The job is full-time, Monday to Friday. Can you work mornings?"],
     ["Yusuf","Sí, sin problema. Tengo coche.","Yes, no problem. I have a car."],
     ["Encargada","Perfecto. Te llamo la semana que viene.","Perfect. I'll call you next week."],
     ["Yusuf","Muchas gracias. Hasta pronto.","Thank you very much. See you soon."]]},
   {h:["Así se dice","How to say it"], p:["En la entrevista hablas de tu experiencia en pasado: <b>trabajé</b> tres años en…, <b>estuve</b> en…, <b>hice</b> un curso de… Y de lo que sabes hacer ahora: <b>sé</b> cocinar, <b>puedo</b> trabajar por la tarde.","In the interview you talk about your experience in the past: <b>I worked</b> for three years in…, <b>I was</b> in…, <b>I did</b> a course in… And about what you can do now: <b>I know how</b> to cook, <b>I can</b> work in the afternoon."], lines:[["Trabajé dos años de camarera.","I worked as a waitress for two years."],["Hice un curso de informática.","I did a computer course."],["Puedo empezar mañana.","I can start tomorrow."],["Quería pedir cita en la oficina de empleo.","I'd like to make an appointment at the job centre."]]}
  ],
  quiz:[
   {q:["Escucha y elige","Listen and choose"], say:"Trabajé tres años en un hotel", o:[["Trabajé tres años en un hotel.","I worked in a hotel for three years."],["Trabajé dos años en un hotel.","I worked in a hotel for two years."],["Trabajé tres años en una tienda.","I worked in a shop for three years."]]},
   {q:["Escucha y elige","Listen and choose"], say:"Puedo empezar el lunes", o:[["Puedo empezar el lunes.","I can start on Monday."],["Puedo empezar el martes.","I can start on Tuesday."],["No puedo empezar el lunes.","I can't start on Monday."]]},
   {q:["¿Por qué dejó Yusuf el trabajo del hotel?","Why did Yusuf leave the hotel job?"], o:[["Porque terminó el contrato.","Because the contract ended."],["Porque no le gustaba.","Because he didn't like it."],["Porque se fue a otra isla.","Because he went to another island."]]},
   {q:["¿Qué curso hizo Yusuf?","What course did Yusuf do?"], o:[["Manipulador de alimentos.","Food handler."],["Informática.","Computing."],["Inglés.","English."]]},
   {q:["Lee la oferta. ¿Qué piden?","Read the job offer. What do they ask for?"], txt:"SE BUSCA DEPENDIENTE/A\nSupermercado Ejemplo busca dependiente/a para la sección de frutería. Jornada completa, de lunes a sábado, en turno de mañana. Se pide un año de experiencia en tiendas y saber trabajar en equipo. Deja tu currículum en la caja de la tienda.", o:[["Un año de experiencia en tiendas.","One year of experience in shops."],["Tener coche.","Having a car."],["Hablar inglés.","Speaking English."]]},
   {q:["Lee el aviso. ¿Qué documentos pide?","Read the notice. What documents does it ask for?"], txt:"OFICINA DE EMPLEO EJEMPLO\nCita previa para la inscripción como demandante de empleo.\nDía: martes. Hora: 9:30.\nTraiga su NIE o pasaporte, su número de la Seguridad Social y su currículum. Si no puede venir, cambie la cita antes del lunes.", o:[["El NIE, el número de la Seguridad Social y el currículum.","The NIE, the Social Security number and the CV."],["Solo el pasaporte.","Only the passport."],["Una foto y el contrato.","A photo and the contract."]]},
   {q:["El año pasado yo ___ un curso de cocina.","Last year ___ a cooking course."], o:[["hice","I did"],["hago","I do"],["hizo","he/she did"]]},
   {q:["—¿___ antes en una tienda? —Sí, dos años.","—___ before in a shop? —Yes, two years."], o:[["Trabajaste","Did you work"],["Trabajas","Do you work"],["Trabajarás","Will you work"]]}
  ],
  practice:[["Escribe tu experiencia para el currículum: dónde trabajaste, cuántos años y qué hacías (50-60 palabras).","Write your experience for your CV: where you worked, how many years and what you did (50-60 words)."],["En pareja: haz una entrevista de trabajo con tu compañero; uno pregunta y el otro responde (3 minutos).","In pairs: do a job interview with your partner; one asks and the other answers (3 minutes)."]],
  trace:[["📄","el currículum"],["🤝","la entrevista"],["💼","la experiencia"]]
},
{ id:"a2s5", c:"esp", b:"A2", ic:"🏠", t:["El piso: contrato y averías","The flat: contract and breakdowns"],
  goal:["Explicar una avería y pedir que la arreglen.","Explain a breakdown and ask for it to be fixed."],
  learn:[
   {h:["En casa","At home"], pics:[["🚿","la ducha","the shower"],["🚰","el grifo","the tap"],["❄️","la nevera","the fridge"],["🔌","el enchufe","the socket"],["🪟","la ventana","the window"],["🔑","la llave","the key"]]},
   {h:["Diálogo: llamar al casero","Dialogue: calling the landlord"], dlg:[
     ["Aminata","¿Señor Pérez? Soy Aminata, la del piso de la calle Ejemplo.","Mr Pérez? It's Aminata, from the flat on Ejemplo Street."],
     ["Sr. Pérez","Hola, Aminata. ¿Qué tal? ¿Pasa algo?","Hello, Aminata. How are you? Is something wrong?"],
     ["Aminata","Sí, la ducha no funciona. No sale agua caliente desde ayer.","Yes, the shower isn't working. There's been no hot water since yesterday."],
     ["Sr. Pérez","Vaya. ¿Y el calentador está encendido?","Oh dear. And is the water heater on?"],
     ["Aminata","Sí, está encendido, pero hace un ruido raro. Y el grifo de la cocina está roto también.","Yes, it's on, but it makes a strange noise. And the kitchen tap is broken too."],
     ["Sr. Pérez","Bueno, mañana mando a un fontanero.","Well, I'll send a plumber tomorrow."],
     ["Aminata","¿Puede venir por la tarde? Por la mañana estoy trabajando.","Can he come in the afternoon? In the morning I'm working."],
     ["Sr. Pérez","Sí, a las cinco. ¿Estás en casa a esa hora?","Yes, at five. Are you at home at that time?"],
     ["Aminata","Sí, estoy. Muchas gracias.","Yes, I am. Thank you very much."],
     ["Sr. Pérez","De nada. Y recuerda: el alquiler se paga antes del día cinco.","You're welcome. And remember: the rent is paid before the fifth."]]},
   {h:["Así se dice","How to say it"], p:["Para explicar una avería: <b>no funciona</b> + cosa (la nevera no funciona); <b>está roto</b> o <b>está rota</b> (la ventana está rota); <b>está sucio</b>, <b>está atascado</b>. Para pedir ayuda: <b>¿Puede venir a arreglar</b> el grifo?","To explain a breakdown: <b>doesn't work</b> + thing (the fridge doesn't work); <b>is broken</b> (the window is broken); <b>is dirty</b>, <b>is blocked</b>. To ask for help: <b>Can you come and fix</b> the tap?"], lines:[["La nevera no funciona.","The fridge doesn't work."],["La ventana del baño está rota.","The bathroom window is broken."],["El fregadero está atascado.","The sink is blocked."],["¿Puede venir a arreglar el enchufe?","Can you come and fix the socket?"]]}
  ],
  quiz:[
   {q:["Escucha y elige","Listen and choose"], say:"La nevera no funciona", o:[["La nevera no funciona.","The fridge doesn't work."],["La ducha no funciona.","The shower doesn't work."],["La nevera funciona bien.","The fridge works well."]]},
   {q:["Escucha y elige","Listen and choose"], say:"El grifo está roto", o:[["El grifo está roto.","The tap is broken."],["El grifo está sucio.","The tap is dirty."],["El enchufe está roto.","The socket is broken."]]},
   {q:["¿Qué problema tiene la ducha?","What's wrong with the shower?"], o:[["No sale agua caliente.","There's no hot water."],["Está sucia.","It's dirty."],["No tiene luz.","It has no light."]]},
   {q:["¿Cuándo viene el fontanero?","When is the plumber coming?"], o:[["Mañana a las cinco.","Tomorrow at five."],["Hoy por la mañana.","This morning."],["El día cinco.","On the fifth."]]},
   {q:["Lee el aviso. ¿Por qué no hay agua el jueves?","Read the notice. Why is there no water on Thursday?"], txt:"COMUNIDAD DE VECINOS · C/ Ejemplo, 12\nAVISO: El jueves, de 9:00 a 14:00, no habrá agua en el edificio. Los fontaneros van a cambiar las tuberías del garaje. Por favor, guarden agua el miércoles por la noche. Perdonen las molestias.\nLa administración", o:[["Porque cambian las tuberías.","Because they're changing the pipes."],["Porque no pagaron el agua.","Because they didn't pay for the water."],["Porque limpian el garaje.","Because they're cleaning the garage."]]},
   {q:["Lee el anuncio. ¿Qué entra en el precio?","Read the ad. What is included in the price?"], txt:"SE ALQUILA PISO\nDos habitaciones, salón, cocina y un baño. Amueblado, con nevera y lavadora nuevas. 650 € al mes con el agua incluida; la luz no está incluida. Se piden dos meses de fianza.\nLlamar al 600 000 000 por las tardes.", o:[["El agua.","The water."],["La luz.","The electricity."],["El agua y la luz.","The water and the electricity."]]},
   {q:["La ventana ___ rota.","The window ___ broken."], o:[["está","is"],["es","is (always)"],["hay","there is"]]},
   {q:["¿Puede venir a ___ la nevera?","Can you come and ___ the fridge?"], o:[["arreglar","fix"],["arreglo","I fix"],["arreglado","fixed"]]}
  ],
  practice:[["Escribe un mensaje al casero: qué no funciona y cuándo puede venir el técnico (40-50 palabras).","Write a message to the landlord: what isn't working and when the technician can come (40-50 words)."],["En pareja: llama por teléfono al casero y explica una avería.","In pairs: phone the landlord and explain a breakdown."]],
  trace:[["🚿","no funciona"],["🪟","está roto"],["🔧","arreglar"]]
},
{ id:"a2s6", c:"esp", b:"A2", ic:"🚑", t:["Urgencias y el 112","Emergencies and 112"],
  goal:["Llamar al 112: decir qué pasó y dónde estás.","Call 112: say what happened and where you are."],
  learn:[
   {h:["El cuerpo y la urgencia","The body and the emergency"], pics:[["🤕","la cabeza","the head"],["🦵","la pierna","the leg"],["🦶","el pie","the foot"],["✋","la mano","the hand"],["💪","el brazo","the arm"],["🚑","la ambulancia","the ambulance"]]},
   {h:["Diálogo: la llamada al 112","Dialogue: the call to 112"], dlg:[
     ["Operadora","Emergencias 112, ¿dígame?","Emergency 112, how can I help?"],
     ["Karim","Hola, mi vecino se cayó por la escalera y no se puede levantar.","Hello, my neighbour fell down the stairs and can't get up."],
     ["Operadora","Tranquilo. ¿Dónde están? Dígame la dirección.","Stay calm. Where are you? Tell me the address."],
     ["Karim","En la calle Ejemplo, número 12, en Las Palmas. Es el segundo piso.","On Ejemplo Street, number 12, in Las Palmas. It's the second floor."],
     ["Operadora","¿Está despierto? ¿Puede hablar?","Is he awake? Can he talk?"],
     ["Karim","Sí, habla, pero le duele mucho la pierna. Y tiene sangre en la cabeza.","Yes, he can talk, but his leg hurts a lot. And he has blood on his head."],
     ["Operadora","Muy bien. Quédese con él. La ambulancia sale ahora.","Very good. Stay with him. The ambulance is leaving now."],
     ["Karim","Vale. ¿Abro la puerta de la calle?","OK. Shall I open the street door?"],
     ["Operadora","Sí, ábrala, y no cuelgue el teléfono, por favor.","Yes, open it, and don't hang up, please."],
     ["Karim","De acuerdo. Ya está abierta.","All right. It's open now."]]},
   {h:["Así se dice","How to say it"], p:["Para contar qué pasó: <b>se cayó</b>, <b>se cortó</b>, <b>se quemó</b>. Para decir dónde duele: <b>me duele</b> la cabeza, <b>le duele</b> la pierna, <b>me duelen</b> los pies. Para dar la dirección: <b>calle</b>, <b>número</b>, <b>piso</b> y <b>pueblo o ciudad</b>.","To say what happened: <b>he/she fell</b>, <b>he/she got cut</b>, <b>he/she got burnt</b>. To say where it hurts: <b>my head hurts</b>, <b>his/her leg hurts</b>, <b>my feet hurt</b>. To give the address: <b>street</b>, <b>number</b>, <b>floor</b> and <b>town or city</b>."], lines:[["Mi hijo se cortó en la mano.","My son cut his hand."],["Me duele mucho el brazo.","My arm hurts a lot."],["Estamos en la calle Ejemplo, número 12, tercer piso.","We're at Ejemplo Street, number 12, third floor."],["Por favor, manden una ambulancia.","Please send an ambulance."]]}
  ],
  quiz:[
   {q:["Escucha y elige","Listen and choose"], say:"Le duele la pierna", o:[["Le duele la pierna.","His/her leg hurts."],["Le duele la cabeza.","His/her head hurts."],["Me duele la pierna.","My leg hurts."]]},
   {q:["Escucha y elige","Listen and choose"], say:"Calle Ejemplo, número doce", o:[["Calle Ejemplo, número 12.","Ejemplo Street, number 12."],["Calle Ejemplo, número 2.","Ejemplo Street, number 2."],["Calle Ejemplo, número 20.","Ejemplo Street, number 20."]]},
   {q:["¿Qué le pasó al vecino de Karim?","What happened to Karim's neighbour?"], o:[["Se cayó por la escalera.","He fell down the stairs."],["Se cortó en la cocina.","He cut himself in the kitchen."],["Se quemó con agua.","He burnt himself with water."]]},
   {q:["¿Qué hace Karim al final?","What does Karim do at the end?"], o:[["Abre la puerta y no cuelga.","He opens the door and doesn't hang up."],["Lleva al vecino al hospital.","He takes the neighbour to hospital."],["Cuelga el teléfono.","He hangs up the phone."]]},
   {q:["Lee el folleto. ¿Cuándo llamas al 112?","Read the leaflet. When do you call 112?"], txt:"EL 112: ¿CUÁNDO LLAMAR?\nLlama al 112 si hay un accidente, un fuego o una persona que no respira o no despierta. La llamada es gratis. Primero di dónde estás: calle, número y pueblo. Habla despacio y no cuelgues.\nSi necesitas una consulta médica sin urgencia, pide cita en tu centro de salud.", o:[["Cuando hay un accidente o un fuego.","When there's an accident or a fire."],["Cuando quieres una cita médica.","When you want a doctor's appointment."],["Cuando pierdes el NIE.","When you lose your NIE."]]},
   {q:["Lee el mensaje. ¿Dónde está Omar ahora?","Read the message. Where is Omar now?"], txt:"Mamá, no te asustes. Esta mañana me caí con la bici en el parque y me hice daño en el brazo. Fui a urgencias y me hicieron una radiografía. No está roto, solo es un golpe. Ahora estoy en casa de Ali. Llego a casa a las ocho.", o:[["En casa de un amigo.","At a friend's house."],["En el hospital.","At the hospital."],["En el parque.","In the park."]]},
   {q:["Me ___ los pies.","My feet ___."], o:[["duelen","hurt"],["duele","it hurts"],["dolor","pain"]]},
   {q:["Ayer mi hija ___ en la cocina.","Yesterday my daughter ___ in the kitchen."], o:[["se quemó","got burnt"],["se quema","gets burnt"],["me quemé","I got burnt"]]}
  ],
  practice:[["En pareja: uno llama al 112 y el otro es la operadora. Di qué pasó y la dirección (2 minutos).","In pairs: one calls 112 and the other is the operator. Say what happened and the address (2 minutes)."],["Escribe una dirección completa inventada: calle, número, piso, código postal y pueblo.","Write a full made-up address: street, number, floor, postcode and town."]],
  trace:[["🚑","la ambulancia"],["🤕","me duele"],["📞","el 112"]]
},
{ id:"a2s7", c:"esp", b:"A2", ic:"🛍️", t:["Reclamar en una tienda","Complaining in a shop"],
  goal:["Devolver algo en una tienda y reclamar con educación.","Return something in a shop and complain politely."],
  learn:[
   {h:["En la tienda","In the shop"], pics:[["🧾","el tique","the receipt"],["🔄","devolver","to return"],["💶","el dinero","the money"],["👟","las zapatillas","the trainers"],["📏","la talla","the size"],["🏷️","la etiqueta","the label"]]},
   {h:["Diálogo: quería devolver…","Dialogue: I'd like to return…"], dlg:[
     ["Dependienta","Hola, buenas tardes. ¿Le puedo ayudar?","Hello, good afternoon. Can I help you?"],
     ["Joseph","Sí, por favor. Quería devolver estas zapatillas. Las compré el sábado.","Yes, please. I'd like to return these trainers. I bought them on Saturday."],
     ["Dependienta","¿Qué les pasa?","What's wrong with them?"],
     ["Joseph","Me quedan pequeñas. Y además, mire: la suela está rota.","They're too small for me. And also, look: the sole is broken."],
     ["Dependienta","Es verdad, lo siento mucho. ¿Tiene el tique?","That's true, I'm very sorry. Do you have the receipt?"],
     ["Joseph","Sí, aquí está. ¿Me puede devolver el dinero?","Yes, here it is. Can you give me my money back?"],
     ["Dependienta","Claro. ¿Prefiere el dinero o cambiarlas por otra talla?","Of course. Do you prefer the money or to change them for another size?"],
     ["Joseph","Prefiero el dinero, por favor. Pagué con tarjeta.","I prefer the money, please. I paid by card."],
     ["Dependienta","Muy bien. En tres o cuatro días tiene el dinero en la cuenta.","Very good. In three or four days you'll have the money in your account."],
     ["Joseph","Perfecto. Muchas gracias por su ayuda.","Perfect. Thank you very much for your help."]]},
   {h:["Así se dice","How to say it"], p:["Para reclamar con educación: <b>Quería devolver</b>… / <b>Quería cambiar</b>… Para explicar el problema: <b>me queda pequeño</b> o <b>grande</b>, <b>está roto</b>, <b>no funciona</b>. Para pedir: <b>¿Me puede devolver el dinero?</b> Si no hay solución, puedes pedir la <b>hoja de reclamaciones</b>.","To complain politely: <b>I'd like to return</b>… / <b>I'd like to change</b>… To explain the problem: <b>it's too small</b> or <b>too big for me</b>, <b>it's broken</b>, <b>it doesn't work</b>. To ask: <b>Can you give me my money back?</b> If there is no solution, you can ask for the <b>complaint form</b>."], lines:[["Quería devolver este pantalón.","I'd like to return these trousers."],["Me queda grande.","It's too big for me."],["¿Me lo puede cambiar por otra talla?","Can you change it for another size?"],["Quería la hoja de reclamaciones, por favor.","I'd like the complaint form, please."]]}
  ],
  quiz:[
   {q:["Escucha y elige","Listen and choose"], say:"Quería devolver estas zapatillas", o:[["Quería devolver estas zapatillas.","I'd like to return these trainers."],["Quería cambiar estas zapatillas.","I'd like to change these trainers."],["Quería comprar estas zapatillas.","I'd like to buy these trainers."]]},
   {q:["Escucha y elige","Listen and choose"], say:"Me queda pequeño", o:[["Me queda pequeño.","It's too small for me."],["Me queda grande.","It's too big for me."],["Me queda bien.","It fits me well."]]},
   {q:["¿Qué problema tienen las zapatillas?","What's wrong with the trainers?"], o:[["Son pequeñas y la suela está rota.","They're small and the sole is broken."],["Son muy grandes.","They're very big."],["Son muy caras.","They're very expensive."]]},
   {q:["¿Qué prefiere Joseph?","What does Joseph prefer?"], o:[["El dinero.","The money."],["Otra talla.","Another size."],["Otras zapatillas.","Other trainers."]]},
   {q:["Lee el cartel. ¿Cuántos días tienes para devolver algo?","Read the sign. How many days do you have to return something?"], txt:"CAMBIOS Y DEVOLUCIONES\nTienes 30 días para cambiar o devolver tus compras. Trae el producto con la etiqueta y el tique. Devolvemos el dinero de la misma forma en que pagaste: en efectivo o en la tarjeta. La ropa interior y los bañadores no se pueden devolver.", o:[["Treinta días.","Thirty days."],["Tres días.","Three days."],["Una semana.","A week."]]},
   {q:["Lee el correo. ¿Qué quiere Marta?","Read the email. What does Marta want?"], txt:"Asunto: Pedido 0000\nBuenas tardes:\nEl lunes recibí mi pedido, pero la cafetera no funciona: no se enciende. La compré en su tienda de internet hace una semana. Quería cambiarla por otra nueva o recibir el dinero. Envío una foto del tique.\nUn saludo,\nMarta Ejemplo", o:[["Cambiar la cafetera o recibir el dinero.","To change the coffee maker or get the money."],["Comprar otra cafetera.","To buy another coffee maker."],["Saber el precio de la cafetera.","To know the price of the coffee maker."]]},
   {q:["Esta camisa me ___ grande.","This shirt ___ too big for me."], o:[["queda","is"],["quedan","are"],["quedo","I stay"]]},
   {q:["¿Me ___ devolver el dinero?","___ give me my money back?"], o:[["puede","Can you"],["puedo","Can I"],["poder","to be able to"]]}
  ],
  practice:[["En pareja: uno es el dependiente y el otro quiere devolver algo. Explica el problema (2 minutos).","In pairs: one is the shop assistant and the other wants to return something. Explain the problem (2 minutes)."],["Escribe un correo a una tienda de internet: qué compraste y qué problema tiene (50-60 palabras).","Write an email to an online shop: what you bought and what's wrong with it (50-60 words)."]],
  trace:[["🧾","el tique"],["🔄","devolver"],["📏","la talla"]]
},
{ id:"a2s8", c:"esp", b:"A2", ic:"📑", t:["Trámites: empadronamiento y cita previa","Paperwork: census registration and appointments"],
  goal:["Pedir cita y saber qué papeles hay que llevar.","Make an appointment and know what papers you have to take."],
  learn:[
   {h:["Papeles y trámites","Papers and paperwork"], pics:[["🏛️","el ayuntamiento","the town hall"],["📅","la cita previa","the appointment"],["🪪","el pasaporte","the passport"],["📝","el formulario","the form"],["📃","el contrato de alquiler","the rental contract"],["🖨️","la fotocopia","the photocopy"]]},
   {h:["Diálogo: en el ayuntamiento","Dialogue: at the town hall"], dlg:[
     ["Fatou","Buenos días. Quería empadronarme. Tengo cita a las diez.","Good morning. I'd like to register on the census. I have an appointment at ten."],
     ["Funcionaria","Muy bien. ¿Me da su pasaporte, por favor?","Very good. Can you give me your passport, please?"],
     ["Fatou","Aquí tiene. También traigo el contrato del piso.","Here you are. I've also brought the flat contract."],
     ["Funcionaria","Perfecto. ¿Tiene el formulario relleno?","Perfect. Do you have the form filled in?"],
     ["Fatou","No, no sabía que había que traerlo.","No, I didn't know you had to bring it."],
     ["Funcionaria","No pasa nada. Tiene que rellenarlo aquí. Mire: aquí va su nombre y aquí la dirección.","It doesn't matter. You have to fill it in here. Look: your name goes here and the address here."],
     ["Fatou","¿Hay que firmar también?","Do you have to sign too?"],
     ["Funcionaria","Sí, abajo. Y hay que poner la fecha.","Yes, at the bottom. And you have to put the date."],
     ["Fatou","Ya está. ¿Cuándo tengo el certificado?","Done. When do I get the certificate?"],
     ["Funcionaria","Ahora mismo se lo imprimo.","I'll print it for you right now."]]},
   {h:["Así se dice","How to say it"], p:["Para hablar de obligaciones: <b>tengo que</b> + verbo (tengo que pedir cita) es para una persona. <b>Hay que</b> + verbo (hay que traer el pasaporte) es para todos, en general. Para no olvidar nada, pregunta: <b>¿Qué tengo que traer?</b>","To talk about obligations: <b>I have to</b> + verb (I have to make an appointment) is for one person. <b>You have to</b> + verb (you have to bring your passport) is for everyone, in general. So as not to forget anything, ask: <b>What do I have to bring?</b>"], lines:[["Tengo que pedir cita previa.","I have to make an appointment."],["Hay que rellenar este formulario.","You have to fill in this form."],["¿Qué papeles tengo que traer?","What papers do I have to bring?"],["¿Dónde hay que firmar?","Where do you have to sign?"]]}
  ],
  quiz:[
   {q:["Escucha y elige","Listen and choose"], say:"Tengo que pedir cita", o:[["Tengo que pedir cita.","I have to make an appointment."],["Tengo cita mañana.","I have an appointment tomorrow."],["No tengo que pedir cita.","I don't have to make an appointment."]]},
   {q:["Escucha y elige","Listen and choose"], say:"Hay que traer una fotocopia", o:[["Hay que traer una fotocopia.","You have to bring a photocopy."],["Hay que traer dos fotos.","You have to bring two photos."],["Hay que firmar la fotocopia.","You have to sign the photocopy."]]},
   {q:["¿Qué no trajo Fatou?","What didn't Fatou bring?"], o:[["El formulario relleno.","The filled-in form."],["El pasaporte.","The passport."],["El contrato del piso.","The flat contract."]]},
   {q:["¿Cuándo le dan el certificado?","When do they give her the certificate?"], o:[["Ahora mismo.","Right now."],["Mañana.","Tomorrow."],["En una semana.","In a week."]]},
   {q:["Lee el aviso. ¿Cómo se pide la cita?","Read the notice. How do you make the appointment?"], txt:"AYUNTAMIENTO DE EJEMPLO · Padrón\nPara empadronarte hay que pedir cita previa. Puedes pedirla en la web del ayuntamiento o por teléfono, de lunes a viernes de 8:00 a 14:00. El día de la cita tienes que traer tu documento de identidad y el contrato de alquiler o una autorización del dueño del piso.", o:[["Por la web o por teléfono.","On the website or by phone."],["Solo en persona.","Only in person."],["Por carta.","By letter."]]},
   {q:["Lee el formulario. ¿Qué falta?","Read the form. What is missing?"], txt:"SOLICITUD DE CITA PREVIA\nNombre: Fatou\nApellidos: Ejemplo Ejemplo\nDocumento: pasaporte n.º 000000\nTeléfono: 600 000 000\nCorreo electrónico:\nTrámite: empadronamiento\nFirma: Fatou E.", o:[["El correo electrónico.","The email address."],["El teléfono.","The phone number."],["La firma.","The signature."]]},
   {q:["Para el padrón ___ traer el pasaporte.","For the census you ___ bring your passport."], o:[["hay que","have to"],["tengo","I have (got)"],["hay","there is"]]},
   {q:["Mañana yo ___ que ir al ayuntamiento.","Tomorrow I ___ go to the town hall."], o:[["tengo","I have to"],["tiene","has to"],["hay","there is"]]}
  ],
  practice:[["Rellena un formulario de cita previa con datos inventados.","Fill in an appointment form with made-up details."],["En pareja: explica a tu compañero qué tiene que hacer para pedir cita en el ayuntamiento (2 minutos).","In pairs: explain to your partner what they have to do to make an appointment at the town hall (2 minutes)."]],
  trace:[["📅","la cita previa"],["📝","el formulario"],["✍️","hay que firmar"]]
},
{ id:"a2s9", c:"esp", b:"A2", ic:"🏷️", t:["Comparar precios y ofertas","Comparing prices and offers"],
  goal:["Comparar precios y elegir la mejor oferta.","Compare prices and choose the best offer."],
  learn:[
   {h:["De compras","Shopping"], pics:[["🏷️","la oferta","the offer"],["💸","barato","cheap"],["💰","caro","expensive"],["📰","el folleto","the leaflet"],["⚖️","comparar","to compare"],["🛒","el carro","the trolley"]]},
   {h:["Diálogo: en el supermercado","Dialogue: at the supermarket"], dlg:[
     ["Elena","Lamine, ¿qué aceite compramos? Este cuesta 8 euros y ese, 6.","Lamine, which oil shall we buy? This one costs 8 euros and that one, 6."],
     ["Lamine","El de 6 es más barato, pero la botella es más pequeña.","The 6 one is cheaper, but the bottle is smaller."],
     ["Elena","Es verdad. La de 8 tiene dos litros, y la otra, solo uno.","That's true. The 8 one has two litres, and the other one only one."],
     ["Lamine","Entonces la grande es la más barata. Compramos la de 8.","Then the big one is the cheapest. We'll buy the 8 one."],
     ["Elena","Mira el folleto: hoy los plátanos están en oferta.","Look at the leaflet: today the bananas are on offer."],
     ["Lamine","¿Sí? ¿A cuánto están?","Really? How much are they?"],
     ["Elena","A 1,50 el kilo. En el mercado están más caros.","At 1.50 a kilo. At the market they're more expensive."],
     ["Lamine","Pero los del mercado son mejores. Son de aquí, de Gran Canaria.","But the ones at the market are better. They're from here, from Gran Canaria."],
     ["Elena","Vale, pero aquí son menos caros. Hoy compramos aquí.","OK, but here they're less expensive. Today we'll buy here."],
     ["Lamine","De acuerdo. ¡Tú eres la más lista de la familia!","All right. You're the smartest in the family!"]]},
   {h:["Así se dice","How to say it"], p:["Para comparar: <b>más</b> + adjetivo + <b>que</b> (el aceite es más caro que el agua); <b>menos</b> + adjetivo + <b>que</b>; <b>tan</b> + adjetivo + <b>como</b>. Para el número uno: <b>el más</b> barato, <b>la más</b> grande. Ojo: se dice <b>mejor</b> y <b>peor</b>, no «más bueno».","To compare: <b>more</b> + adjective + <b>than</b> (oil is more expensive than water); <b>less</b> + adjective + <b>than</b>; <b>as</b> + adjective + <b>as</b>. For number one: <b>the cheapest</b>, <b>the biggest</b>. Careful: you say <b>better</b> and <b>worse</b>, not «more good»."], lines:[["Este móvil es más caro que ese.","This mobile is more expensive than that one."],["La fruta del mercado es mejor.","The fruit at the market is better."],["Esta oferta es la más barata.","This offer is the cheapest."],["¿A cuánto están los tomates?","How much are the tomatoes?"]]}
  ],
  quiz:[
   {q:["Escucha y elige","Listen and choose"], say:"Es más barato que el otro", o:[["Es más barato que el otro.","It's cheaper than the other one."],["Es más caro que el otro.","It's more expensive than the other one."],["Es tan barato como el otro.","It's as cheap as the other one."]]},
   {q:["Escucha y elige","Listen and choose"], say:"Están a dos euros el kilo", o:[["Están a dos euros el kilo.","They're two euros a kilo."],["Están a doce euros el kilo.","They're twelve euros a kilo."],["Están a dos euros la caja.","They're two euros a box."]]},
   {q:["¿Por qué compran el aceite de 8 euros?","Why do they buy the 8-euro oil?"], o:[["Porque la botella es más grande.","Because the bottle is bigger."],["Porque es mejor.","Because it's better."],["Porque está en oferta.","Because it's on offer."]]},
   {q:["¿Dónde están más caros los plátanos?","Where are the bananas more expensive?"], o:[["En el mercado.","At the market."],["En el supermercado.","At the supermarket."],["En el folleto.","In the leaflet."]]},
   {q:["Lee el folleto. ¿Qué producto tiene oferta solo el sábado?","Read the leaflet. Which product is on offer only on Saturday?"], txt:"SUPERMERCADO EJEMPLO · OFERTAS DE LA SEMANA\nLeche entera, pack de 6: 5,40 €\nArroz, 1 kg: 1,10 €\nPollo entero: 2,99 € el kilo (solo el sábado)\nGofio de millo, 1 kg: 1,80 €\nDetergente: la segunda unidad, a mitad de precio\nOfertas de lunes a sábado.", o:[["El pollo.","The chicken."],["La leche.","The milk."],["El arroz.","The rice."]]},
   {q:["Lee el mensaje. ¿Qué tarifa prefiere Hamid?","Read the message. Which tariff does Hamid prefer?"], txt:"Hola, Sara. Ya miré las tarifas de móvil. La de Telefonía Ejemplo es la más barata, 9 € al mes, pero tiene menos datos: solo 10 GB. La de Móviles Ejemplo cuesta 15 €, pero tiene más datos y llamadas a Marruecos. Yo prefiero la segunda, porque llamo mucho a mi familia.\nHamid", o:[["La de 15 €, porque tiene llamadas a Marruecos.","The 15 € one, because it has calls to Morocco."],["La de 9 €, porque es más barata.","The 9 € one, because it's cheaper."],["Ninguna de las dos.","Neither of them."]]},
   {q:["El pescado es ___ caro que el pollo.","Fish is ___ expensive than chicken."], o:[["más","more"],["mejor","better"],["muy","very"]]},
   {q:["Esta fruta es ___ que la del supermercado.","This fruit is ___ than the one from the supermarket."], o:[["mejor","better"],["bueno","good"],["el mejor","the best"]]}
  ],
  practice:[["Mira el folleto de un supermercado y compara tres productos con «más… que» y «menos… que».","Look at a supermarket leaflet and compare three products with «more… than» and «less… than»."],["En pareja: decide con tu compañero qué tienda es la más barata y explica por qué (3 minutos).","In pairs: decide with your partner which shop is the cheapest and explain why (3 minutes)."]],
  trace:[["🏷️","la oferta"],["💸","más barato"],["💰","más caro"]]
},
{ id:"a2s10", c:"esp", b:"A2", ic:"🌦️", t:["El tiempo y la ropa","The weather and clothes"],
  goal:["Hablar del tiempo y describir la ropa.","Talk about the weather and describe clothes."],
  learn:[
   {h:["El tiempo y la ropa","The weather and clothes"], pics:[["☀️","hace sol","it's sunny"],["🌧️","llueve","it's raining"],["💨","hace viento","it's windy"],["🌫️","hay calima","there's dust haze"],["🧥","la chaqueta","the jacket"],["👖","los vaqueros","the jeans"]]},
   {h:["Diálogo: una isla, dos tiempos","Dialogue: one island, two weathers"], dlg:[
     ["David","¿Qué tal en Teror el domingo?","How was it in Teror on Sunday?"],
     ["Nora","Uf, hacía mucho frío y había niebla. ¡Y yo llevaba una camiseta!","Ugh, it was very cold and there was fog. And I was wearing a T-shirt!"],
     ["David","¿No llevabas chaqueta?","Weren't you wearing a jacket?"],
     ["Nora","No. En Las Palmas hacía sol cuando salí de casa.","No. In Las Palmas it was sunny when I left home."],
     ["David","Es normal. En el norte llueve más y en la cumbre hace más frío.","It's normal. In the north it rains more and in the mountains it's colder."],
     ["Nora","Ahora ya lo sé. ¿Y tú? ¿Fuiste a la playa?","Now I know. And you? Did you go to the beach?"],
     ["David","Sí, a Maspalomas. Hacía calor, pero había calima y no se veía bien el mar.","Yes, to Maspalomas. It was hot, but there was dust haze and you couldn't see the sea well."],
     ["Nora","¡Qué diferente! Una isla y dos tiempos.","How different! One island and two weathers."],
     ["David","Por eso aquí siempre hay que llevar una chaqueta en el coche.","That's why here you always have to keep a jacket in the car."],
     ["Nora","La próxima vez llevo chaqueta y paraguas.","Next time I'll take a jacket and an umbrella."]]},
   {h:["Así se dice","How to say it"], p:["Para el tiempo: <b>hace</b> sol, calor, frío, viento; <b>llueve</b>; <b>hay</b> niebla, nubes, calima. Para describir el pasado se usa el <b>imperfecto</b>: <b>hacía</b> calor, <b>había</b> niebla, <b>llevaba</b> una chaqueta azul.","For the weather: <b>it's</b> sunny, hot, cold, windy; <b>it's raining</b>; <b>there's</b> fog, clouds, dust haze. To describe the past you use the <b>imperfect</b>: <b>it was</b> hot, <b>there was</b> fog, <b>I was wearing</b> a blue jacket."], lines:[["Hoy hace mucho viento.","Today it's very windy."],["Ayer hacía calor y había calima.","Yesterday it was hot and there was dust haze."],["Llevaba unos vaqueros y una camisa blanca.","I was wearing jeans and a white shirt."],["Coge el paraguas, que llueve.","Take the umbrella, it's raining."]]}
  ],
  quiz:[
   {q:["Escucha y elige","Listen and choose"], say:"Hace mucho viento", o:[["Hace mucho viento.","It's very windy."],["Hace mucho calor.","It's very hot."],["Hace mucho frío.","It's very cold."]]},
   {q:["Escucha y elige","Listen and choose"], say:"Llevaba una chaqueta azul", o:[["Llevaba una chaqueta azul.","I was wearing a blue jacket."],["Llevaba una camisa azul.","I was wearing a blue shirt."],["Lleva una chaqueta azul.","He/she is wearing a blue jacket."]]},
   {q:["¿Qué tiempo hacía en Teror?","What was the weather like in Teror?"], o:[["Hacía frío y había niebla.","It was cold and there was fog."],["Hacía sol y calor.","It was sunny and hot."],["Había calima.","There was dust haze."]]},
   {q:["¿Qué llevaba Nora?","What was Nora wearing?"], o:[["Una camiseta.","A T-shirt."],["Una chaqueta.","A jacket."],["Un paraguas.","An umbrella."]]},
   {q:["Lee el aviso. ¿Qué tiempo va a hacer el martes?","Read the warning. What will the weather be like on Tuesday?"], txt:"AVISO AMARILLO POR VIENTO Y CALIMA\nEl martes va a hacer mucho viento en el norte y en la cumbre de Gran Canaria. En el sur va a haber calima y mucho calor, hasta 34 grados. Bebe agua, no hagas deporte al mediodía y cierra bien las ventanas.", o:[["Viento en el norte y calor con calima en el sur.","Wind in the north and heat with dust haze in the south."],["Lluvia en toda la isla.","Rain all over the island."],["Frío y niebla en el sur.","Cold and fog in the south."]]},
   {q:["Lee el anuncio. ¿Qué perdió Joel?","Read the notice. What did Joel lose?"], txt:"SE BUSCA CHAQUETA PERDIDA\nEl viernes por la tarde perdí mi chaqueta en la guagua de la línea 1. Era una chaqueta negra, de hombre, con una cremallera roja. En el bolsillo llevaba unas llaves. Si la encuentras, déjala en la conserjería del centro de adultos. ¡Gracias!\nJoel", o:[["Una chaqueta negra con unas llaves.","A black jacket with some keys."],["Unas llaves rojas.","Some red keys."],["Una cremallera.","A zip."]]},
   {q:["Ayer ___ mucho calor.","Yesterday ___ very hot."], o:[["hacía","it was"],["hace","it is"],["hago","I do"]]},
   {q:["Cuando salí de casa, ___ niebla.","When I left home, ___ fog."], o:[["había","there was"],["hay","there is"],["habrá","there will be"]]}
  ],
  practice:[["Describe qué ropa llevabas ayer y qué tiempo hacía (40-50 palabras).","Describe what clothes you were wearing yesterday and what the weather was like (40-50 words)."],["En pareja: describe a una persona de la clase por su ropa; tu compañero adivina quién es.","In pairs: describe a person in the class by their clothes; your partner guesses who it is."]],
  trace:[["☀️","hace sol"],["🌧️","llueve"],["🧥","la chaqueta"]]
},
{ id:"a2s11", c:"esp", b:"A2", ic:"🎭", t:["Fiestas y costumbres de Canarias","Festivals and customs of the Canaries"],
  goal:["Contar qué hacías antes y qué haces ahora en las fiestas.","Say what you used to do and what you do now at festivals."],
  learn:[
   {h:["Fiestas de Canarias","Festivals of the Canaries"], pics:[["🎭","el Carnaval","the Carnival"],["🌿","la Bajada de la Rama","the Bajada de la Rama (branch festival)"],["🥘","el sancocho","sancocho (salted fish stew)"],["🌾","el gofio","gofio (toasted flour)"],["💃","bailar","to dance"],["🎸","el timple","the timple (small Canarian guitar)"]]},
   {h:["Diálogo: antes y ahora","Dialogue: before and now"], dlg:[
     ["Moussa","Pino, ¿tú ibas al Carnaval de pequeña?","Pino, did you use to go to the Carnival when you were little?"],
     ["Pino","Sí, todos los años. Mi madre me hacía el disfraz en casa.","Yes, every year. My mother used to make my costume at home."],
     ["Moussa","¿Y ahora? ¿Todavía vas?","And now? Do you still go?"],
     ["Pino","Ahora voy menos. Antes salía toda la noche; ahora voy por la tarde con mis nietos.","Now I go less. Before I used to go out all night; now I go in the afternoon with my grandchildren."],
     ["Moussa","En mi país también teníamos fiestas con música y bailes.","In my country we also had festivals with music and dancing."],
     ["Pino","¿Sí? ¿Y qué comíais?","Really? And what did you use to eat?"],
     ["Moussa","Comíamos arroz con pescado y bebíamos té muy dulce.","We used to eat rice with fish and drink very sweet tea."],
     ["Pino","Aquí en las fiestas comemos sancocho. ¿Lo probaste?","Here at festivals we eat sancocho. Did you try it?"],
     ["Moussa","Sí, ¡con mojo y gofio! Me encanta.","Yes, with mojo and gofio! I love it."],
     ["Pino","Pues en verano te llevo a la Bajada de la Rama, en Agaete.","Well, in summer I'll take you to the Bajada de la Rama, in Agaete."]]},
   {h:["Así se dice","How to say it"], p:["Para hablar de costumbres del pasado se usa el <b>imperfecto</b>: -ar → <b>bailaba</b>, bailabas, bailaba; -er e -ir → <b>comía</b>, <b>salía</b>. Se compara con el presente: <b>antes</b> salía mucho, <b>ahora</b> salgo poco.","To talk about past habits you use the <b>imperfect</b>: -ar → <b>I used to dance</b>, you used to dance, he/she used to dance; -er and -ir → <b>I used to eat</b>, <b>I used to go out</b>. You compare it with the present: <b>before</b> I used to go out a lot, <b>now</b> I go out a little."], lines:[["De pequeño, iba a la playa todos los domingos.","As a child, I used to go to the beach every Sunday."],["En mi país celebrábamos el fin del Ramadán con la familia.","In my country we used to celebrate the end of Ramadan with the family."],["Antes no comía gofio; ahora me encanta.","Before I didn't eat gofio; now I love it."],["En Carnaval la gente se disfraza.","At Carnival people dress up."]]}
  ],
  quiz:[
   {q:["Escucha y elige","Listen and choose"], say:"Antes salía mucho", o:[["Antes salía mucho.","Before I used to go out a lot."],["Ahora salgo mucho.","Now I go out a lot."],["Antes salía poco.","Before I used to go out a little."]]},
   {q:["Escucha y elige","Listen and choose"], say:"Comíamos pescado con arroz", o:[["Comíamos pescado con arroz.","We used to eat fish with rice."],["Comemos pescado con arroz.","We eat fish with rice."],["Comíamos pollo con arroz.","We used to eat chicken with rice."]]},
   {q:["¿Quién hacía el disfraz de Pino?","Who used to make Pino's costume?"], o:[["Su madre.","Her mother."],["Ella misma.","She herself."],["Su abuela.","Her grandmother."]]},
   {q:["¿Adónde va a llevar Pino a Moussa?","Where is Pino going to take Moussa?"], o:[["A la Bajada de la Rama.","To the Bajada de la Rama."],["Al Carnaval.","To the Carnival."],["A su país.","To his country."]]},
   {q:["Lee el folleto. ¿Qué se hace en la Bajada de la Rama?","Read the leaflet. What do people do at the Bajada de la Rama?"], txt:"LA BAJADA DE LA RAMA (AGAETE)\nEs una fiesta muy antigua. Cada verano, mucha gente sube a la montaña, coge ramas de pino y baja al pueblo bailando detrás de la banda de música. Al final, todos golpean el agua del mar con las ramas para pedir lluvia. Antes la hacían los pastores; ahora va gente de toda la isla.", o:[["Bajan ramas bailando y golpean el agua del mar.","They bring branches down dancing and beat the sea water."],["Se disfrazan y salen de noche.","They dress up and go out at night."],["Comen sancocho en la playa.","They eat sancocho on the beach."]]},
   {q:["Lee el mensaje. ¿Qué hacía Aisha antes los domingos?","Read the message. What did Aisha use to do on Sundays?"], txt:"Querida profe: le escribo desde Lanzarote. Ahora vivo aquí con mi familia. En Gran Canaria, los domingos íbamos siempre a la playa de Las Canteras y comíamos en casa de mis suegros. Aquí, los domingos hacemos excursiones por la isla. ¡Echo de menos la clase!\nUn abrazo, Aisha", o:[["Iba a la playa y comía con sus suegros.","She used to go to the beach and have lunch with her in-laws."],["Hacía excursiones por Lanzarote.","She used to go on trips around Lanzarote."],["Iba a clase de español.","She used to go to Spanish class."]]},
   {q:["De niño, yo ___ al fútbol todos los días.","As a child, I ___ football every day."], o:[["jugaba","used to play"],["juego","play"],["jugué","played"]]},
   {q:["Antes mis padres ___ en el campo; ahora viven en la ciudad.","Before, my parents ___ in the countryside; now they live in the city."], o:[["vivían","used to live"],["viven","they live"],["vivieron","lived"]]}
  ],
  practice:[["Escribe cómo era una fiesta de tu país: qué hacíais, qué comíais y qué ropa llevabais (60-70 palabras).","Write what a festival in your country was like: what you used to do, eat and wear (60-70 words)."],["En pareja: cuenta qué hacías antes los domingos y qué haces ahora (2 minutos).","In pairs: say what you used to do on Sundays and what you do now (2 minutes)."]],
  trace:[["🎭","el Carnaval"],["🌿","la Rama"],["🌾","el gofio"]]
},
{ id:"a2s12", c:"esp", b:"A2", ic:"🎯", t:["Planes y futuro","Plans and the future"],
  goal:["Hablar de tus planes y dar tu opinión.","Talk about your plans and give your opinion."],
  learn:[
   {h:["Mis planes","My plans"], pics:[["🎓","sacar el título","to get the qualification"],["🚗","el carné de conducir","the driving licence"],["📝","aprobar el examen","to pass the exam"],["🏠","alquilar un piso","to rent a flat"],["💼","encontrar trabajo","to find a job"],["✈️","viajar","to travel"]]},
   {h:["Diálogo: ¿qué planes tienes?","Dialogue: what plans do you have?"], dlg:[
     ["Laura","Abdou, el curso termina en junio. ¿Qué planes tienes?","Abdou, the course ends in June. What plans do you have?"],
     ["Abdou","Primero voy a presentarme al DELE A2.","First I'm going to take the DELE A2."],
     ["Laura","¡Muy bien! ¿Y después?","Very good! And after that?"],
     ["Abdou","Quiero sacar el carné de conducir. Pienso empezar en septiembre.","I want to get my driving licence. I'm thinking of starting in September."],
     ["Laura","¿Para el trabajo?","For work?"],
     ["Abdou","Sí. Creo que con carné voy a encontrar un trabajo mejor, de repartidor.","Yes. I think that with a licence I'm going to find a better job, as a delivery driver."],
     ["Laura","Seguro que sí. ¿Y vas a seguir estudiando?","I'm sure you will. And are you going to keep studying?"],
     ["Abdou","Me gustaría hacer un curso de mecánica, pero no sé si voy a tener tiempo.","I'd like to do a mechanics course, but I don't know if I'm going to have time."],
     ["Laura","Creo que puedes hacerlo por la tarde. Pregunta en la oficina de empleo.","I think you can do it in the afternoon. Ask at the job centre."],
     ["Abdou","Vale, la semana que viene voy a preguntar. ¡Gracias, profe!","OK, next week I'm going to ask. Thanks, teacher!"]]},
   {h:["Así se dice","How to say it"], p:["Para hablar del futuro: <b>voy a</b> + verbo (voy a estudiar); <b>quiero</b> + verbo (quiero trabajar); <b>pienso</b> + verbo (pienso viajar en verano); <b>me gustaría</b> + verbo. Para opinar: <b>creo que</b>… y <b>para mí</b>…","To talk about the future: <b>I'm going to</b> + verb (I'm going to study); <b>I want to</b> + verb (I want to work); <b>I'm thinking of</b> + verb (I'm thinking of travelling in summer); <b>I'd like to</b> + verb. To give your opinion: <b>I think that</b>… and <b>for me</b>…"], lines:[["El año que viene voy a estudiar el B1.","Next year I'm going to study B1."],["Quiero sacar el carné de conducir.","I want to get my driving licence."],["Pienso buscar un piso más grande.","I'm thinking of looking for a bigger flat."],["Creo que voy a aprobar.","I think I'm going to pass."]]}
  ],
  quiz:[
   {q:["Escucha y elige","Listen and choose"], say:"Voy a sacar el carné", o:[["Voy a sacar el carné.","I'm going to get my licence."],["Voy a sacar la basura.","I'm going to take out the rubbish."],["Fui a sacar el carné.","I went to get my licence."]]},
   {q:["Escucha y elige","Listen and choose"], say:"Pienso viajar en verano", o:[["Pienso viajar en verano.","I'm thinking of travelling in summer."],["Pienso trabajar en verano.","I'm thinking of working in summer."],["Pienso viajar en invierno.","I'm thinking of travelling in winter."]]},
   {q:["¿Qué va a hacer Abdou primero?","What is Abdou going to do first?"], o:[["Presentarse al DELE A2.","Take the DELE A2."],["Sacar el carné.","Get his licence."],["Hacer un curso de mecánica.","Do a mechanics course."]]},
   {q:["¿Para qué quiere Abdou el carné?","What does Abdou want the licence for?"], o:[["Para encontrar un trabajo mejor.","To find a better job."],["Para viajar.","To travel."],["Para ir a clase.","To go to class."]]},
   {q:["Lee el anuncio. ¿Cuándo son las clases de la tarde?","Read the ad. When are the afternoon classes?"], txt:"CENTRO DE ADULTOS EJEMPLO · MATRÍCULA ABIERTA\n¿Quieres seguir estudiando el curso que viene? Vamos a tener clases de español B1, informática y preparación del carné de conducir. Hay grupos de mañana, de 9:00 a 12:00, y de tarde, de 17:00 a 20:00. Pide información en la secretaría.", o:[["De 17:00 a 20:00.","From 17:00 to 20:00."],["De 9:00 a 12:00.","From 9:00 to 12:00."],["Los sábados.","On Saturdays."]]},
   {q:["Lee el mensaje. ¿Qué va a hacer Salma en agosto?","Read the message. What is Salma going to do in August?"], txt:"¡Hola, Pilar! Te cuento mis planes: en julio voy a trabajar en un hotel del sur, porque necesito dinero. En agosto pienso ir a ver a mi familia a Marruecos. Y en septiembre quiero empezar el curso de B1. ¡Creo que va a ser un año muy bueno!\nBesos, Salma", o:[["Ir a ver a su familia.","Go and see her family."],["Trabajar en un hotel.","Work in a hotel."],["Empezar el B1.","Start B1."]]},
   {q:["El sábado yo ___ a ir al cine.","On Saturday I'm ___ to go to the cinema."], o:[["voy","going"],["vas","you're going"],["fui","I went"]]},
   {q:["___ que el examen va a ser fácil.","I ___ that the exam is going to be easy."], o:[["Creo","think"],["Quiero","want"],["Voy","go"]]}
  ],
  practice:[["Escribe tus planes para el año que viene: trabajo, estudios y familia (60-80 palabras).","Write your plans for next year: work, studies and family (60-80 words)."],["En pareja: habla de tus planes durante 2 minutos; tu compañero te hace preguntas.","In pairs: talk about your plans for 2 minutes; your partner asks you questions."]],
  trace:[["🎯","voy a"],["💭","creo que"],["🚗","el carné"]]
},

/* === DELE A2 · SIMULACROS ===
   Formato del DELE A2 (2020): Leer 60 min, 4 tareas, 25 preguntas · Escuchar 40 min, 4 tareas, 25 preguntas.
   Textos propios, ambientados en Gran Canaria. Todo el examen en español (sin subtítulos).
   La ficha de Escribir va en la unidad «l» y la de Hablar en la «e». */
{
  id:"d2s1l", c:"esp", b:"D2", ic:"📖",
  t:["Simulacro 1 · Leer","Mock exam 1 · Reading"],
  goal:["Hacer la prueba de Leer como en el examen DELE A2.","Do the Reading test as in the DELE A2 exam."],
  exam:{prueba:"leer", min:60, tareas:[
    {h:"Tarea 1", ins:"Lee el correo de Inés a su amiga Rocío. Elige la opción correcta (A, B o C).",
     txt:["Hola, Rocío:\n¿Qué tal por Madrid? Yo estoy muy contenta, porque desde el lunes tengo trabajo nuevo. Trabajo en la cocina de un restaurante de Arucas, cerca de la iglesia. Empiezo a las diez de la mañana y termino a las cuatro de la tarde, así que por la tarde puedo recoger a los niños del colegio.\nEl restaurante es pequeño, pero los compañeros son muy simpáticos. El jefe se llama Tomás y es de Lanzarote. Los martes el restaurante está cerrado y ese día voy a clase de español en el centro de adultos.\nTe cuento otra cosa: en marzo mi hermana viene de Senegal con su marido. Van a vivir un mes en mi casa, así que este fin de semana voy a comprar una cama nueva para la habitación pequeña.\n¿Cuándo vienes a Gran Canaria? Aquí ya hace calor y podemos ir a la playa.\nUn beso,\nInés"],
     items:[
      {q:"Inés trabaja…", o:["en un restaurante de Arucas.","en un colegio.","en Madrid."]},
      {q:"Por la tarde, Inés…", o:["recoge a sus hijos.","trabaja en la cocina.","va a la playa."]},
      {q:"Los martes, Inés…", o:["va a clase de español.","trabaja con Tomás.","va a la iglesia."]},
      {q:"La hermana de Inés…", o:["va a vivir un mes con ella.","vive en Lanzarote.","trabaja en el restaurante."]},
      {q:"Este fin de semana, Inés va a…", o:["comprar una cama.","ir a Madrid.","ir a la playa con Rocío."]}]},
    {h:"Tarea 2", ins:"Lee los ocho anuncios. Elige la opción correcta (A, B o C) para cada anuncio.",
     txt:[
      "ANUNCIO 1\nCLASES DE NATACIÓN PARA PERSONAS ADULTAS\nPiscina municipal de Ejemplo. Grupos de mañana (lunes y miércoles, de 9:00 a 10:00) y de noche (martes y jueves, de 20:00 a 21:00). Trae gorro y toalla. Inscripción en la recepción de la piscina.",
      "ANUNCIO 2\nSE ALQUILA HABITACIÓN\nHabitación individual en un piso compartido, con ventana a la calle. Cocina y baño compartidos con dos chicas. Cerca de la parada de guagua. No se permiten animales. Llama por la tarde al 600 000 000.",
      "ANUNCIO 3\nFARMACIA EJEMPLO\nEste mes, la farmacia abre de lunes a sábado, de 9:00 a 21:00. Los domingos y festivos, mira en la puerta cuál es la farmacia de guardia más cercana.",
      "ANUNCIO 4\nSE BUSCA CAMARERO O CAMARERA\nCafetería en la playa de Las Canteras busca camarero o camarera para julio y agosto. Horario de tarde. Es necesario hablar inglés. Deja tu currículum en la cafetería.",
      "ANUNCIO 5\nMERCADILLO SOLIDARIO\nEl sábado, en la plaza del barrio, mercadillo de ropa y juguetes de segunda mano. Todo el dinero es para el comedor social. Si quieres vender, apúntate antes del jueves en la asociación de vecinos.",
      "ANUNCIO 6\nCENTRO DE SALUD DE EJEMPLO\nCharla gratis: «Comer bien con poco dinero». El jueves, a las 18:00, en la sala 2. No hace falta pedir cita. Puedes venir con tus hijos.",
      "ANUNCIO 7\nTALLER DE BICICLETAS EJEMPLO\nArreglamos tu bici en el día: si la traes antes de las 11:00, puedes recogerla a partir de las 18:00. Los sábados solo abrimos por la mañana.",
      "ANUNCIO 8\nGUAGUAS: CAMBIO DE PARADA\nPor obras en la calle Ejemplo, desde el lunes y durante dos semanas, la parada de la línea 12 está en la plaza de la iglesia, cien metros más arriba."],
     items:[
      {q:"Anuncio 1. En las clases de natación…", o:["hay grupos de mañana y de noche.","solo hay clases los fines de semana.","la toalla está incluida."]},
      {q:"Anuncio 2. En el piso…", o:["viven ya dos chicas.","se puede tener un perro.","hay dos baños."]},
      {q:"Anuncio 3. Los domingos, la farmacia…", o:["está cerrada.","abre de 9:00 a 21:00.","abre solo por la mañana."]},
      {q:"Anuncio 4. El trabajo es…", o:["para el verano.","de mañana.","para todo el año."]},
      {q:"Anuncio 5. Para vender en el mercadillo…", o:["hay que apuntarse antes del jueves.","hay que ir a la plaza el jueves.","hay que llevar comida."]},
      {q:"Anuncio 6. Para ir a la charla…", o:["no hace falta pedir cita.","hay que pagar.","no se puede ir con niños."]},
      {q:"Anuncio 7. Si llevas la bici a las 10:00 un martes…", o:["está arreglada esa tarde.","está arreglada al día siguiente.","está arreglada a las 11:00."]},
      {q:"Anuncio 8. Durante las obras, la parada de la línea 12…", o:["está en otro sitio.","no funciona.","está cerrada los lunes."]}]},
    {h:"Tarea 3", ins:"Lee lo que cuentan tres personas sobre su barrio. Relaciona cada frase con un texto: A, B o C.",
     letras:[
      ["A","Bilal: Vivo en Vegueta, en el centro histórico de Las Palmas de Gran Canaria. Las calles son muy bonitas y hay muchos museos, pero los pisos son caros y viejos. Mi piso no tiene ascensor y vivo en un tercero. Para ir a trabajar camino diez minutos: no necesito coche ni guagua."],
      ["B","Mercedes: Yo vivo en un pueblo de las medianías, en Valsequillo. Es muy tranquilo y en invierno hace frío. No hay tiendas grandes, así que una vez a la semana bajo en coche a Telde a hacer la compra. Lo mejor son los vecinos: todos nos conocemos."],
      ["C","Óscar: Mi barrio está en el sur, cerca de la playa. En verano hay muchos turistas y mucho ruido por la noche. Trabajo en un hotel y voy en guagua todos los días. Me gusta mucho porque tiene un parque grande donde juego al fútbol con mis hijos los domingos."]],
     items:[
      {q:"Va al trabajo a pie.", ok:"A"},
      {q:"Hace la compra fuera de su pueblo.", ok:"B"},
      {q:"Juega con sus hijos en un parque.", ok:"C"},
      {q:"Su casa no tiene ascensor.", ok:"A"},
      {q:"Usa el transporte público para ir a trabajar.", ok:"C"},
      {q:"Conoce a todas las personas de su barrio.", ok:"B"}]},
    {h:"Tarea 4", ins:"Lee la noticia. Elige la opción correcta (A, B o C).",
     txt:["UNA HUERTA EN LA AZOTEA\nLos vecinos de un edificio del barrio de San Gregorio, en Telde, tienen desde hace un año una huerta en la azotea. La idea fue de Carmen Santana, una vecina jubilada de 68 años. «Antes la azotea solo servía para tender la ropa. Ahora tenemos tomates, lechugas, papas y hierbas para cocinar», explica.\nAl principio solo participaban cuatro familias; hoy son quince. Cada familia cuida la huerta un día a la semana y los sábados por la mañana trabajan todos juntos. Las verduras se reparten entre todos y lo que sobra se lleva al comedor social del barrio.\nLos niños del edificio también ayudan. «Ahora mis hijos comen más verdura, porque la plantan ellos», dice Adama, un vecino que llegó de Mali hace cinco años. El próximo proyecto es recoger el agua de la lluvia para regar."],
     items:[
      {q:"La huerta está…", o:["en la azotea de un edificio.","en un parque de Telde.","en el comedor social."]},
      {q:"Carmen Santana…", o:["ya no trabaja.","vive en un pueblo.","tiene quince hijos."]},
      {q:"Antes, la azotea se usaba para…", o:["secar la ropa.","jugar con los niños.","plantar tomates."]},
      {q:"Los sábados por la mañana…", o:["trabajan juntos todos los vecinos.","cuida la huerta una sola familia.","venden las verduras."]},
      {q:"Las verduras que sobran…", o:["se llevan al comedor social.","se venden en el mercado.","se tiran."]},
      {q:"Según Adama, sus hijos…", o:["comen más verdura que antes.","no quieren ayudar en la huerta.","nacieron en Mali."]}]}]},
  ficha:{t:"Expresión e interacción escritas", min:45, tareas:[
    {h:"Tarea 1", pal:"60-70 palabras", lineas:10,
     ins:"Tu amiga Rocío te escribe este correo:\n«¡Hola! El mes que viene voy a Gran Canaria una semana. ¿Qué puedo hacer en la isla? ¿Dónde puedo comer bien? ¿Quedamos un día? Un beso, Rocío».\nContesta a Rocío. En tu correo:\n– salúdala;\n– recomiéndale dos sitios para visitar;\n– recomiéndale un restaurante o una comida típica;\n– proponle un día y una hora para quedar;\n– despídete."},
    {h:"Tarea 2", pal:"70-80 palabras", lineas:12,
     ins:"Elige una opción.\nOPCIÓN 1. Escribe en tu diario cómo fue tu primer día en Gran Canaria: cuándo llegaste, con quién, qué hiciste, qué te gustó y qué fue difícil.\nOPCIÓN 2. Mira las imágenes y escribe cómo fue el día de trabajo de Adama en el mercado: a qué hora empezó, qué hizo, qué pasó y cómo terminó el día.",
     lamina:"🌅 🚚 🍅 👵 💶 🌙", desc:"Opción 2: Adama llega temprano al mercado, descarga la furgoneta, vende fruta, una señora mayor le compra mucho, cuenta el dinero y vuelve a casa de noche."}]},
  practice:[["Escribe la tarea 1 de la ficha: un correo de 60-70 palabras.","Write task 1 on the worksheet: an email of 60-70 words."],["Escribe la tarea 2 de la ficha: elige la opción 1 o la 2 (70-80 palabras).","Write task 2 on the worksheet: choose option 1 or 2 (70-80 words)."]]
},
{
  id:"d2s1e", c:"esp", b:"D2", ic:"🎧",
  t:["Simulacro 1 · Escuchar","Mock exam 1 · Listening"],
  goal:["Hacer la prueba de Escuchar como en el examen DELE A2.","Do the Listening test as in the DELE A2 exam."],
  exam:{prueba:"escuchar", min:40, tareas:[
    {h:"Tarea 1", ins:"Vas a escuchar seis conversaciones. Puedes escuchar cada una dos veces. Elige la opción correcta (A, B o C).",
     items:[
      {q:"Conversación 1. ¿Qué compra la mujer?", o:["🍌 Plátanos.","🍅 Tomates.","🥚 Huevos."],
       dlg:[["Dependiente","Buenos días. ¿Qué te pongo?"],["Clienta","Quería un kilo de tomates… No, mejor un kilo de plátanos. Tomates tengo en casa."],["Dependiente","Muy bien. ¿Algo más? Hoy los huevos están muy bien de precio."],["Clienta","No, huevos tengo también. Solo los plátanos, gracias."]]},
      {q:"Conversación 2. ¿Dónde está la farmacia?", o:["Al lado del banco.","Enfrente del mercado.","Al final de la calle."],
       dlg:[["Hombre","Perdona, ¿hay una farmacia por aquí?"],["Mujer","Sí. Sigue recto hasta el banco. La farmacia está al lado del banco, enfrente de la panadería."],["Hombre","¿Al final de la calle?"],["Mujer","No, no, antes. Justo al lado del banco."]]},
      {q:"Conversación 3. ¿A qué hora sale la próxima guagua?", o:["🕙 A las 10:15.","🕘 A las 9:15.","🕘 A las 9:45."],
       dlg:[["Mujer","Perdone, ¿a qué hora sale la próxima guagua para Agüimes?"],["Conductor","La de las nueve y cuarto ya salió. La próxima sale a las diez y cuarto."],["Mujer","¿Y no hay una a las diez menos cuarto?"],["Conductor","No, esa es solo los sábados."]]},
      {q:"Conversación 4. ¿Qué le duele al hombre?", o:["🦷 Una muela.","🤕 La cabeza.","🦶 El pie."],
       dlg:[["Mujer","¿Qué te pasa? Tienes mala cara."],["Hombre","Me duele mucho una muela desde ayer. No puedo comer nada."],["Mujer","¿Y no te duele la cabeza?"],["Hombre","No, la cabeza no. Mañana voy al dentista."]]},
      {q:"Conversación 5. ¿Qué van a hacer el domingo?", o:["🏖️ Ir a la playa.","🎬 Ir al cine.","🍽️ Comer en un restaurante."],
       dlg:[["Hombre","¿Vamos al cine el domingo?"],["Mujer","El domingo no, que va a hacer mucho calor. Mejor vamos a la playa por la mañana."],["Hombre","Vale. Y el sábado, si quieres, comemos en casa de tu madre."],["Mujer","¡Perfecto!"]]},
      {q:"Conversación 6. ¿En qué trabaja ahora la mujer?", o:["🧹 Limpia oficinas.","🍳 Cocina en un hotel.","👶 Cuida niños."],
       dlg:[["Hombre","¿Sigues cuidando a los niños de tu vecina?"],["Mujer","No, ahora limpio oficinas por la tarde."],["Hombre","¿Y el hotel?"],["Mujer","Antes trabajaba en la cocina de un hotel, pero era muy duro. Ahora estoy mejor."]]}]},
    {h:"Tarea 2", ins:"Vas a escuchar seis anuncios de radio. Puedes escuchar cada uno dos veces. Elige la opción correcta (A, B o C).",
     items:[
      {q:"Anuncio 1. La biblioteca…", o:["cierra los sábados en verano.","abre por la tarde en verano.","está cerrada en agosto."],
       dlg:[["Locutora","La biblioteca municipal cambia de horario en verano. En julio y agosto abre de lunes a viernes, de ocho de la mañana a dos de la tarde. Los sábados está cerrada."]]},
      {q:"Anuncio 2. En el supermercado, esta semana…", o:["hay una oferta en las naranjas.","la fruta es gratis para todos.","solo venden fruta."],
       dlg:[["Locutor","¡Semana de la fruta en Supermercados Ejemplo! Si compras dos kilos de naranjas, el tercero es gratis. Y con la tarjeta del supermercado, tienes un diez por ciento de descuento en toda la fruta."]]},
      {q:"Anuncio 3. La fiesta del barrio…", o:["cambia de sitio este año.","es el domingo.","no tiene actividades para niños."],
       dlg:[["Locutora","Este año la fiesta del barrio no es en la plaza, porque están arreglando el suelo. La verbena y los juegos para los niños son en el campo de fútbol. ¡Os esperamos el viernes desde las ocho!"]]},
      {q:"Anuncio 4. Los cursos de informática…", o:["empiezan en octubre.","son solo por la mañana.","solo se pueden pedir en octubre."],
       dlg:[["Locutor","Academia Ejemplo: cursos de informática para personas adultas. Grupos pequeños, de mañana o de tarde. Las clases empiezan en octubre, pero ya puedes apuntarte por teléfono. Llama al seis cero cero, cero cero cero, cero cero cero."]]},
      {q:"Anuncio 5. Mañana, en el norte de la isla…", o:["va a llover por la tarde.","va a hacer treinta grados.","no va a hacer viento."],
       dlg:[["Locutora","El tiempo para mañana: en el sur, sol y calor, con treinta grados. En el norte de la isla, nubes por la mañana y lluvia débil por la tarde. Por la noche, viento en toda la isla."]]},
      {q:"Anuncio 6. La tienda de muebles…", o:["se cambia a otro pueblo.","abre una tienda más pequeña.","solo vende muebles de cocina."],
       dlg:[["Locutor","Muebles Ejemplo cierra su tienda de Telde y abre una nueva, más grande, en Ingenio. Hasta final de mes, todos los muebles de la tienda de Telde están a mitad de precio."]]}]},
    {h:"Tarea 3", ins:"Vas a escuchar una conversación entre dos amigos, Yeray y Carmen. Puedes escucharla dos veces. ¿Cada frase habla de Yeray (A), de Carmen (B) o de ninguno de los dos (C)?",
     letras:[["A","Yeray"],["B","Carmen"],["C","Ninguno de los dos"]],
     dlg:[["Yeray","¡Carmen! ¡Cuánto tiempo! ¿Qué tal estás?"],["Carmen","¡Hola, Yeray! Muy bien. Ahora vivo en Arucas, con mi pareja. Nos mudamos en enero."],["Yeray","¡Qué bien! Yo sigo en el mismo piso, pero ahora trabajo desde casa tres días a la semana."],["Carmen","¡Qué suerte! Yo tengo que coger dos guaguas para ir al trabajo. Por eso estoy sacando el carné de conducir."],["Yeray","Yo lo saqué el año pasado, pero no tengo coche. ¿Y tus clases de inglés?"],["Carmen","Las dejé, no tenía tiempo. ¿Y tú? ¿Sigues haciendo deporte?"],["Yeray","Sí, voy a nadar los lunes y los jueves. Y los domingos salgo a caminar por la montaña con mi hermano."],["Carmen","Pues un domingo voy con vosotros. Me encanta la montaña."],["Yeray","¡Claro! Te llamo esta semana."]],
     items:[
      {q:"Se ha cambiado de casa.", ok:"B"},
      {q:"Trabaja algunos días en casa.", ok:"A"},
      {q:"Está aprendiendo a conducir.", ok:"B"},
      {q:"Tiene coche.", ok:"C"},
      {q:"Ya no estudia inglés.", ok:"B"},
      {q:"Sale a la montaña con su hermano.", ok:"A"}]},
    {h:"Tarea 4", ins:"Vas a escuchar siete mensajes. Puedes escuchar cada uno dos veces. Relaciona cada mensaje con una frase (A-J). Hay diez frases: sobran tres.",
     letras:[["A","Cambian la hora de una cita."],["B","Alguien ha perdido las llaves."],["C","Invitan a una cena de cumpleaños."],["D","Hay que recoger un paquete."],["E","Piden llevar comida a una clase."],["F","Una niña está enferma en el colegio."],["G","Una tienda está cerrada por vacaciones."],["H","Avisan de que no va a haber agua."],["I","Ofrecen una entrevista de trabajo."],["J","Hay un problema con un coche."]],
     items:[
      {q:"Mensaje 1", ok:"A", dlg:[["Voz","Hola, Bilal. Te llamo del centro de salud. Tu cita con la enfermera era el martes a las diez, pero tenemos que cambiarla al miércoles a la misma hora. Si no puedes venir, llámanos."]]},
      {q:"Mensaje 2", ok:"F", dlg:[["Voz","Buenos días, le llamo del colegio Ejemplo. Su hija tiene fiebre y le duele la cabeza. ¿Puede venir a buscarla, por favor?"]]},
      {q:"Mensaje 3", ok:"C", dlg:[["Voz","¡Hola, Inés! El sábado es el cumpleaños de Yeray y hacemos una cena sorpresa en mi casa a las nueve. ¡No le digas nada! ¿Vienes?"]]},
      {q:"Mensaje 4", ok:"D", dlg:[["Voz","Hola, soy el cartero. Tengo un paquete para usted, pero no hay nadie en casa. Puede recogerlo en la oficina de correos a partir de mañana."]]},
      {q:"Mensaje 5", ok:"E", dlg:[["Voz","Hola a todos. El jueves es la última clase de español antes de las vacaciones. Cada uno trae algo de comer de su país y hacemos una pequeña fiesta en clase."]]},
      {q:"Mensaje 6", ok:"H", dlg:[["Voz","Aviso de la comunidad de vecinos: mañana, de nueve a doce, no va a haber agua en el edificio, porque están arreglando las tuberías. Perdonen las molestias."]]},
      {q:"Mensaje 7", ok:"I", dlg:[["Voz","Hola, Karim. Te llamo de la empresa de limpieza. Hemos visto tu currículum y tenemos un puesto de lunes a viernes, por las mañanas. ¿Puedes venir a una entrevista el lunes?"]]}]}]},
  ficha:{t:"Expresión e interacción orales", min:12, prep:12, tareas:[
    {h:"Tarea 1 · Monólogo (2-3 minutos)", ins:"Habla de tu barrio o de tu pueblo.\n– ¿Dónde está? ¿Cómo es?\n– ¿Qué hay: tiendas, parques, transporte?\n– ¿Qué te gusta y qué no te gusta?\n– ¿Qué haces allí un día normal?", lamina:"🏘️ 🛒 🚌 🌳"},
    {h:"Tarea 2 · Describir una foto (2-3 minutos)", ins:"Describe la foto: ¿dónde están estas personas? ¿Cómo son? ¿Qué hacen? ¿Qué hay alrededor?", lamina:"🧺 🍎 🍌 🧑‍🤝‍🧑 🧾", desc:"Una pareja hace la compra en un mercado: él elige fruta y ella paga en la caja."},
    {h:"Tarea 3 · Conversación (3-4 minutos)", ins:"Estás en el mercado de la foto. Tu docente es el dependiente o la dependienta. Pregunta los precios, pide lo que necesitas para una comida con amigos y paga.", lamina:"🧑‍🌾 💬 🧺"}]},
  practice:[["Prepara las tareas de Hablar de la ficha en 12 minutos.","Prepare the Speaking tasks on the worksheet in 12 minutes."],["Haz las tareas de Hablar con tu docente o con un compañero (12 minutos).","Do the Speaking tasks with your teacher or a classmate (12 minutes)."]]
},
{
  id:"d2s2l", c:"esp", b:"D2", ic:"📖",
  t:["Simulacro 2 · Leer","Mock exam 2 · Reading"],
  goal:["Hacer la prueba de Leer como en el examen DELE A2.","Do the Reading test as in the DELE A2 exam."],
  exam:{prueba:"leer", min:60, tareas:[
    {h:"Tarea 1", ins:"Lee el correo de Mariama a su amiga Lucía. Elige la opción correcta (A, B o C).",
     txt:["Hola, Lucía:\n¡Cuánto tiempo! ¿Qué tal por Fuerteventura? Aquí todo va bien. Te cuento las novedades.\nDesde enero ayudo los sábados por la mañana en el banco de alimentos del barrio. Ordenamos la comida y la repartimos entre las familias. Allí he conocido a gente muy simpática.\nMi hijo Ousmane ya va al instituto. Está muy contento, porque juega en el equipo de baloncesto y tiene muchos amigos.\nEn la lavandería ahora trabajo solo por las mañanas, de lunes a viernes. Gano menos, pero tengo más tiempo para mi familia.\nY una cosa más: el mes que viene cumplo cuarenta años y voy a hacer una cena en casa. ¿Por qué no vienes? Puedes venir en barco el viernes y volver el domingo.\nUn abrazo,\nMariama"],
     items:[
      {q:"Los sábados, Mariama…", o:["ayuda en el banco de alimentos.","trabaja en la lavandería.","juega al baloncesto."]},
      {q:"Ousmane…", o:["está contento en el instituto.","trabaja con su madre.","vive en Fuerteventura."]},
      {q:"Ahora, en la lavandería, Mariama…", o:["trabaja menos horas.","trabaja también los sábados.","gana más dinero."]},
      {q:"El mes que viene, Mariama…", o:["hace una cena por su cumpleaños.","se va a Fuerteventura.","empieza un trabajo nuevo."]},
      {q:"Mariama le propone a Lucía…", o:["venir a su casa un fin de semana.","buscar trabajo en Gran Canaria.","ayudar en el banco de alimentos."]}]},
    {h:"Tarea 2", ins:"Lee los ocho anuncios. Elige la opción correcta (A, B o C) para cada anuncio.",
     txt:[
      "ANUNCIO 1\nPOLIDEPORTIVO EJEMPLO · BAILE PARA ADULTOS\nLunes y miércoles, a las 19:00. Salsa, bachata y música canaria. ¡La primera clase es gratis! Ven a probar con ropa cómoda.",
      "ANUNCIO 2\nSE VENDE LAVADORA\nCasi nueva: solo tiene dos años. La vendo porque me cambio de casa. No la llevo: hay que venir a buscarla. Llama por las tardes al 600 000 000.",
      "ANUNCIO 3\nOFICINA DE CORREOS DE EJEMPLO\nEn agosto, la oficina abre de lunes a viernes, solo por la mañana, de 8:30 a 14:30. En septiembre vuelve el horario normal, de mañana y de tarde.",
      "ANUNCIO 4\nSE BUSCA PERSONA PARA ACOMPAÑAR A UNA SEÑORA MAYOR\nPor las tardes, de lunes a viernes. Pasear con ella y hacer la compra. No hace falta tener experiencia. Pregunta en la panadería de la plaza.",
      "ANUNCIO 5\nCENTRO DE ADULTOS · EXCURSIÓN A AGAETE\nEl sábado visitamos el puerto y el valle. Salimos a las 8:00 desde la puerta del centro. Trae agua, comida y calzado cómodo.",
      "ANUNCIO 6\nLAVANDERÍA EJEMPLO · AUTOSERVICIO\nAbierta las 24 horas, todos los días del año. Puedes pagar con monedas o con tarjeta. Lavado y secado en una hora.",
      "ANUNCIO 7\nBIBLIOTECA MUNICIPAL\nPuedes llevarte tres libros a casa durante quince días. Para llevarte libros necesitas el carné de la biblioteca: pídelo en el mostrador.",
      "ANUNCIO 8\nAVISO A LOS VECINOS\nEl ascensor está averiado. El técnico viene el viernes. Hasta ese día, por favor, usen la escalera. Perdonen las molestias."],
     items:[
      {q:"Anuncio 1. En las clases de baile…", o:["la primera clase no se paga.","las clases son por la mañana.","las clases son para niños."]},
      {q:"Anuncio 2. La persona que compra la lavadora…", o:["tiene que ir a buscarla.","recibe la lavadora en su casa.","compra una lavadora muy vieja."]},
      {q:"Anuncio 3. En agosto, la oficina de correos…", o:["cierra por la tarde.","abre más horas.","está cerrada."]},
      {q:"Anuncio 4. Para este trabajo…", o:["no es necesario tener experiencia.","hay que trabajar de noche.","hay que cocinar."]},
      {q:"Anuncio 5. Para la excursión…", o:["hay que llevar comida.","la comida está incluida.","hay que ir al puerto a las 8:00."]},
      {q:"Anuncio 6. La lavandería…", o:["abre también por la noche.","solo acepta monedas.","cierra los domingos."]},
      {q:"Anuncio 7. Para llevarte libros de la biblioteca…", o:["necesitas un carné.","tienes que pagar.","tienes que leerlos en quince días en la biblioteca."]},
      {q:"Anuncio 8. Hasta el viernes, los vecinos…", o:["tienen que subir por la escalera.","no tienen luz.","pueden usar el ascensor por la mañana."]}]},
    {h:"Tarea 3", ins:"Lee lo que cuentan tres personas sobre su tiempo libre. Relaciona cada frase con un texto: A, B o C.",
     letras:[
      ["A","Fatou: En mi tiempo libre coso ropa. Aprendí de niña con mi abuela, en Senegal. Ahora hago vestidos para mis vecinas y para mis hijas. Por la noche, cuando los niños duermen, veo series en español en la tele: así aprendo palabras nuevas."],
      ["B","Andrés: Estoy jubilado desde hace tres años y por fin tengo tiempo. Los miércoles por la tarde canto en el coro del barrio: somos veinte personas y cantamos música canaria. Por las tardes también juego al dominó con mis amigos en el bar de la plaza."],
      ["C","Leila: Me levanto a las seis y salgo a correr por la playa antes de ir a trabajar. Estoy en un grupo de mujeres corredoras; nos escribimos por el móvil para quedar. En octubre vamos a correr juntas una carrera de diez kilómetros."]],
     items:[
      {q:"Aprendió su afición en su país.", ok:"A"},
      {q:"Hace deporte.", ok:"C"},
      {q:"Canta con otras personas.", ok:"B"},
      {q:"Usa la televisión para aprender español.", ok:"A"},
      {q:"Practica su afición antes de ir a trabajar.", ok:"C"},
      {q:"Ya no trabaja.", ok:"B"}]},
    {h:"Tarea 4", ins:"Lee la noticia. Elige la opción correcta (A, B o C).",
     txt:["LA BIBLIOTECA QUE VIAJA\nTodos los martes, una guagua muy especial sube a los pueblos de la cumbre de Gran Canaria. No lleva pasajeros: lleva dos mil libros. Es el bibliobús, una biblioteca sobre ruedas.\nJuana Ojeda es la conductora y también la bibliotecaria. «En muchos pueblos no hay biblioteca y la ciudad está lejos. Por eso vamos nosotros», explica. Los vecinos pueden llevarse libros durante tres semanas, y no pagan nada.\nEn el bibliobús también hay dos ordenadores. Juana enseña a las personas mayores a usar internet y a hacer videollamadas con su familia.\nPedro, de 80 años, espera la guagua cada martes en la plaza de su pueblo. «Antes no tenía libros cerca de casa. Ahora leo dos o tres cada mes», dice.\nEl año que viene quieren comprar otro bibliobús para los barrios del sur."],
     items:[
      {q:"El bibliobús va…", o:["a los pueblos de la cumbre.","a los colegios de la ciudad.","a los barrios del sur."]},
      {q:"Juana…", o:["conduce la guagua y presta los libros.","vive en la cumbre.","vende libros."]},
      {q:"Los vecinos pueden tener los libros…", o:["tres semanas.","tres días.","un mes."]},
      {q:"En el bibliobús, las personas mayores…", o:["aprenden a usar internet.","hacen la compra.","aprenden a conducir."]},
      {q:"Pedro…", o:["lee más que antes.","trabaja en la plaza.","tiene una biblioteca en casa."]},
      {q:"El año que viene…", o:["va a haber otro bibliobús.","el bibliobús va a cerrar.","los libros van a costar dinero."]}]}]},
  ficha:{t:"Expresión e interacción escritas", min:45, tareas:[
    {h:"Tarea 1", pal:"60-70 palabras", lineas:10,
     ins:"La semana que viene no puedes ir a clase de español. Escribe un correo a tu profesora, Ana. En tu correo:\n– salúdala;\n– explica por qué no puedes ir;\n– pregunta qué tareas tienes que hacer;\n– di qué día vuelves a clase;\n– despídete."},
    {h:"Tarea 2", pal:"70-80 palabras", lineas:12,
     ins:"Elige una opción.\nOPCIÓN 1. Escribe sobre una persona importante en tu vida: quién es, cómo es, qué hacíais juntos y por qué es importante para ti.\nOPCIÓN 2. Mira las imágenes y escribe qué le pasó a Fatou el lunes pasado: a qué hora se despertó, qué pasó, cómo llegó al trabajo y cómo terminó el día.",
     lamina:"⏰ 🌧️ 🚌 🏃‍♀️ 😓 ☕", desc:"Opción 2: Fatou se despierta tarde, llueve, pierde la guagua, llega corriendo al trabajo, está muy cansada y al final toma un café con una compañera."}]},
  practice:[["Escribe la tarea 1 de la ficha: un correo de 60-70 palabras.","Write task 1 on the worksheet: an email of 60-70 words."],["Escribe la tarea 2 de la ficha: elige la opción 1 o la 2 (70-80 palabras).","Write task 2 on the worksheet: choose option 1 or 2 (70-80 words)."]]
},
{
  id:"d2s2e", c:"esp", b:"D2", ic:"🎧",
  t:["Simulacro 2 · Escuchar","Mock exam 2 · Listening"],
  goal:["Hacer la prueba de Escuchar como en el examen DELE A2.","Do the Listening test as in the DELE A2 exam."],
  exam:{prueba:"escuchar", min:40, tareas:[
    {h:"Tarea 1", ins:"Vas a escuchar seis conversaciones. Puedes escuchar cada una dos veces. Elige la opción correcta (A, B o C).",
     items:[
      {q:"Conversación 1. ¿Qué ha olvidado el hombre?", o:["🔑 Las llaves.","👓 Las gafas.","📱 El móvil."],
       dlg:[["Mujer","¿Nos vamos? ¿Lo tienes todo?"],["Hombre","Sí: el móvil, las gafas… ¡Ay, no! Las llaves están encima de la mesa."],["Mujer","¡Siempre igual! Venga, cógelas, que llegamos tarde."]]},
      {q:"Conversación 2. ¿Cuánto paga la mujer por la camiseta?", o:["15 euros.","12 euros.","20 euros."],
       dlg:[["Clienta","¿Cuánto cuesta esta camiseta blanca?"],["Dependienta","Normalmente cuesta veinte euros, pero esta semana está rebajada: quince."],["Clienta","¿Y la azul?"],["Dependienta","La azul, doce."],["Clienta","Me gusta más la blanca. Me la llevo."]]},
      {q:"Conversación 3. ¿Dónde quedan los amigos?", o:["🎬 En la puerta del cine.","🚏 En la parada de guagua.","☕ En la cafetería."],
       dlg:[["Hombre","¿Quedamos en la parada de la guagua y vamos juntos al cine?"],["Mujer","Mejor quedamos directamente en la puerta del cine, a las ocho. Yo voy en coche."],["Hombre","Vale. Y después tomamos algo en la cafetería de enfrente."]]},
      {q:"Conversación 4. ¿Qué día es la cita con el médico?", o:["El jueves.","El martes.","El viernes."],
       dlg:[["Recepcionista","Con el médico de familia tengo hueco el martes a las nueve."],["Paciente","El martes trabajo. ¿Tiene otro día?"],["Recepcionista","El jueves a las doce, o el viernes a las ocho de la mañana."],["Paciente","El jueves a las doce, perfecto."]]},
      {q:"Conversación 5. ¿Qué va a comer hoy el niño?", o:["🐟 Pescado.","🍗 Pollo.","🍝 Macarrones."],
       dlg:[["Niño","Mamá, ¿hoy hay macarrones?"],["Madre","No, hoy hay pescado con papas."],["Niño","¿Y pollo?"],["Madre","El pollo es para mañana."],["Niño","Bueno, vale."]]},
      {q:"Conversación 6. ¿Cómo va ahora la mujer al trabajo?", o:["🚲 En bici.","🚗 En coche.","🚶 Andando."],
       dlg:[["Hombre","¿Sigues yendo en coche al trabajo?"],["Mujer","No, ahora voy en bici. Es más barato y llego en veinte minutos."],["Hombre","¿Y cuando llueve?"],["Mujer","Cuando llueve voy andando, pero aquí casi nunca llueve."]]}]},
    {h:"Tarea 2", ins:"Vas a escuchar seis avisos y anuncios. Puedes escuchar cada uno dos veces. Elige la opción correcta (A, B o C).",
     items:[
      {q:"Anuncio 1. El barco…", o:["sale más tarde.","no sale hoy.","va a Fuerteventura."],
       dlg:[["Locutora","Atención, señores pasajeros: el barco de las diez para Santa Cruz de Tenerife sale con treinta minutos de retraso. La nueva hora de salida es las diez y media."]]},
      {q:"Anuncio 2. En el supermercado…", o:["un coche tiene las luces encendidas.","van a cerrar las cajas.","un coche está mal aparcado."],
       dlg:[["Locutor","Atención, por favor: el coche rojo que está en la puerta del supermercado tiene las luces encendidas. Su dueño puede pasar por el mostrador de información."]]},
      {q:"Anuncio 3. El concierto…", o:["es gratis.","es el domingo.","es siempre en el teatro."],
       dlg:[["Locutora","Este sábado, a las ocho de la tarde, concierto de música canaria en el parque. La entrada es gratis. Si llueve, el concierto es en el teatro municipal."]]},
      {q:"Anuncio 4. Para tirar muebles viejos…", o:["hay que llamar antes.","hay que llevarlos al ayuntamiento.","hay que pagar."],
       dlg:[["Locutor","¿Tienes muebles viejos en casa? El ayuntamiento los recoge el primer lunes de cada mes. Llama antes al seis cero cero, cero cero cero, cero cero cero y deja los muebles en la puerta de tu casa la noche anterior."]]},
      {q:"Anuncio 5. Ahora pueden apuntarse a la escuela de música…", o:["niños de seis a doce años.","personas adultas.","solo los que tocan el piano."],
       dlg:[["Locutora","Escuela municipal de música: ya puedes apuntar a tus hijos de seis a doce años. Hay clases de guitarra, timple y piano. Las clases para personas adultas empiezan en enero."]]},
      {q:"Anuncio 6. Hasta septiembre…", o:["la piscina sigue abierta.","la piscina está cerrada.","el polideportivo abre por la mañana."],
       dlg:[["Locutor","El polideportivo está cerrado por obras hasta septiembre. La piscina no cierra: sigue abierta con su horario normal."]]}]},
    {h:"Tarea 3", ins:"Vas a escuchar una conversación entre dos compañeros de trabajo, Nadia y Rubén. Puedes escucharla dos veces. ¿Cada frase habla de Nadia (A), de Rubén (B) o de ninguno de los dos (C)?",
     letras:[["A","Nadia"],["B","Rubén"],["C","Ninguno de los dos"]],
     dlg:[["Rubén","¡Hola, Nadia! ¿Qué tal el fin de semana?"],["Nadia","Bien, pero estoy cansada. Los miércoles por la tarde hago un curso de cocina y el sábado preparamos una comida para las familias."],["Rubén","¡Qué bien! Yo no duermo nada. Mi hija nació hace un mes y se despierta tres veces cada noche."],["Nadia","¡Felicidades! ¿Y vas a coger vacaciones en agosto?"],["Rubén","Sí, pero me quedo aquí. Vamos unos días a casa de mis suegros, en La Aldea."],["Nadia","Yo me voy a Marruecos a ver a mis padres. Por cierto, quiero pedir el turno de mañana. ¿Tú sigues de mañana?"],["Rubén","Sí, empiezo a las siete. Es duro, pero tengo las tardes libres."],["Nadia","Pues voy a hablar con la jefa. ¡Hasta luego!"]],
     items:[
      {q:"Hace un curso.", ok:"A"},
      {q:"Duerme poco.", ok:"B"},
      {q:"Va a viajar a otro país.", ok:"A"},
      {q:"Va a dejar su trabajo.", ok:"C"},
      {q:"Trabaja por la mañana.", ok:"B"},
      {q:"Quiere cambiar de horario.", ok:"A"}]},
    {h:"Tarea 4", ins:"Vas a escuchar siete mensajes. Puedes escuchar cada uno dos veces. Relaciona cada mensaje con una frase (A-J). Hay diez frases: sobran tres.",
     letras:[["A","Cambian el día de una reunión."],["B","Una persona va a llegar tarde."],["C","Ofrecen un descuento."],["D","Piden ayuda para cambiarse de casa."],["E","Piden llevar un documento."],["F","Han encontrado algo perdido."],["G","Invitan a una boda."],["H","Un médico da un resultado."],["I","Felicitan a alguien."],["J","Preguntan por una dirección."]],
     items:[
      {q:"Mensaje 1", ok:"E", dlg:[["Voz","Hola, Bilal. Soy Sergio, de la tienda de móviles. Para cambiar tu contrato tienes que traer el pasaporte; sin él no podemos hacerlo. Te esperamos mañana."]]},
      {q:"Mensaje 2", ok:"B", dlg:[["Voz","Hola, Nadia, soy Rubén. Hay mucho tráfico en la autopista y voy a llegar unos veinte minutos tarde. Empezad sin mí."]]},
      {q:"Mensaje 3", ok:"D", dlg:[["Voz","¡Hola! Soy Adama. El sábado me cambio de piso y necesito ayuda para bajar los muebles. ¿Puedes venir a las nueve? Después os invito a comer."]]},
      {q:"Mensaje 4", ok:"F", dlg:[["Voz","Buenas tardes. Le llamamos de la piscina municipal. Hemos encontrado una mochila azul con su nombre. Puede venir a buscarla a la recepción."]]},
      {q:"Mensaje 5", ok:"C", dlg:[["Voz","Hola, te llamamos de Zapatería Ejemplo. Esta semana, por ser cliente, tienes un veinte por ciento menos en todos los zapatos."]]},
      {q:"Mensaje 6", ok:"A", dlg:[["Voz","Buenas tardes, familias. La reunión de madres y padres ya no es el martes: la cambiamos al jueves, a la misma hora. Gracias."]]},
      {q:"Mensaje 7", ok:"I", dlg:[["Voz","¡Inés! Me ha dicho la profesora que has aprobado el examen. ¡Muchísimas felicidades! Esto hay que celebrarlo."]]}]}]},
  ficha:{t:"Expresión e interacción orales", min:12, prep:12, tareas:[
    {h:"Tarea 1 · Monólogo (2-3 minutos)", ins:"Habla de tu trabajo o de lo que haces cada día.\n– ¿A qué te dedicas?\n– ¿Qué haces en un día normal?\n– ¿Qué te gusta y qué no te gusta?\n– ¿Qué trabajo te gustaría tener en el futuro?", lamina:"👷 ⏰ 🏠 💼"},
    {h:"Tarea 2 · Describir una foto (2-3 minutos)", ins:"Describe la foto: ¿dónde están estas personas? ¿Cómo son? ¿Qué hacen? ¿Qué hay alrededor?", lamina:"🏖️ 👨‍👩‍👧 ⛱️ 🍉", desc:"Una familia pasa el día en la playa: la madre lee debajo de la sombrilla y el padre y la niña comen sandía."},
    {h:"Tarea 3 · Conversación (3-4 minutos)", ins:"Estás en la estación de guaguas. Tu docente trabaja en información. Pregunta a qué hora salen las guaguas para Maspalomas el domingo y cuánto tarda el viaje, y compra el billete.", lamina:"🚌 🕘 🎫"}]},
  practice:[["Prepara las tareas de Hablar de la ficha en 12 minutos.","Prepare the Speaking tasks on the worksheet in 12 minutes."],["Haz las tareas de Hablar con tu docente o con un compañero (12 minutos).","Do the Speaking tasks with your teacher or a classmate (12 minutes)."]]
},
{
  id:"d2s3l", c:"esp", b:"D2", ic:"📖",
  t:["Simulacro 3 · Leer","Mock exam 3 · Reading"],
  goal:["Hacer la prueba de Leer como en el examen DELE A2.","Do the Reading test as in the DELE A2 exam."],
  exam:{prueba:"leer", min:60, tareas:[
    {h:"Tarea 1", ins:"Lee la nota de Valentina a su vecina Pilar. Elige la opción correcta (A, B o C).",
     txt:["Hola, Pilar:\nTe escribo porque mañana me voy a Colombia dos semanas: ¡mi hermano pequeño se casa! Vuelvo el día 20 por la noche.\n¿Me puedes ayudar con la casa? Solo tienes que darle de comer al gato por la mañana y regar las plantas del balcón dos veces por semana. El cartero viene todos los días: deja las cartas encima de la mesa de la cocina, por favor.\nLas llaves las tiene Antonio, el vecino del segundo. Él trabaja por la tarde, así que puedes pedírselas por la mañana.\nMuchas gracias. Te voy a traer un café de Colombia buenísimo.\nUn abrazo,\nValentina"],
     items:[
      {q:"Valentina se va a Colombia…", o:["a la boda de su hermano.","de vacaciones con su marido.","a trabajar."]},
      {q:"Pilar tiene que darle de comer al gato…", o:["por la mañana.","dos veces por semana.","por la noche."]},
      {q:"Pilar tiene que dejar las cartas…", o:["en la cocina.","en el balcón.","en el buzón."]},
      {q:"Para tener las llaves, Pilar tiene que…", o:["hablar con un vecino.","ir por la tarde.","llamar al cartero."]},
      {q:"Valentina le va a traer a Pilar…", o:["café.","dulces.","plantas."]}]},
    {h:"Tarea 2", ins:"Lee los ocho anuncios. Elige la opción correcta (A, B o C) para cada anuncio.",
     txt:[
      "ANUNCIO 1\nASOCIACIÓN EJEMPLO · CURSO DE PRIMEROS AUXILIOS\nCurso gratis de dos sábados, de 10:00 a 13:00. Solo hay quince plazas. Apúntate por teléfono en el 600 000 000.",
      "ANUNCIO 2\n¡LIMPIAMOS LA PLAYA!\nEl domingo, a las 9:00, te esperamos en la playa del barrio para recoger basura. La asociación da los guantes y las bolsas. Tú trae agua y gorra.",
      "ANUNCIO 3\nPELUQUERÍA EJEMPLO\nLos martes, las personas mayores de 65 años pagan la mitad. De martes a sábado, de 9:00 a 19:00. No hace falta pedir cita.",
      "ANUNCIO 4\nCINE DE VERANO EN LA PLAZA\nTodos los jueves de julio, a las 21:30. Películas para toda la familia. La entrada es gratis, pero no hay sillas: trae la tuya.",
      "ANUNCIO 5\nCLASES DE GUITARRA\nProfesor con experiencia da clases particulares para principiantes, por las tardes. Voy a tu casa. Pregunta en la tienda de música Ejemplo.",
      "ANUNCIO 6\nRESTAURANTE EJEMPLO\nMenú del día de lunes a viernes: primer plato, segundo plato, bebida y postre. Los fines de semana, solo comida a la carta.",
      "ANUNCIO 7\nTIENDA DE MÓVILES EJEMPLO\nSi se te rompe la pantalla, te la cambiamos en una hora. Para otras reparaciones, necesitamos de dos a tres días.",
      "ANUNCIO 8\nAVISO DEL COLEGIO\nEl viernes no hay comedor ni actividades por la tarde. Los niños y niñas salen a las 13:00. Gracias por su comprensión."],
     items:[
      {q:"Anuncio 1. En el curso de primeros auxilios…", o:["hay pocas plazas.","hay que pagar.","las clases son un solo día."]},
      {q:"Anuncio 2. Para limpiar la playa…", o:["no hace falta llevar guantes.","hay que llevar bolsas.","hay que ir el sábado."]},
      {q:"Anuncio 3. Si tienes 70 años, los martes…", o:["pagas la mitad.","no pagas.","te cortan el pelo en tu casa."]},
      {q:"Anuncio 4. Para ir al cine de verano…", o:["hay que llevar una silla.","hay que comprar una entrada.","hay que ir un domingo."]},
      {q:"Anuncio 5. Las clases de guitarra…", o:["son en casa del alumno.","son en una academia.","son por la mañana."]},
      {q:"Anuncio 6. El sábado, en el restaurante…", o:["no hay menú del día.","el menú incluye postre.","está cerrado."]},
      {q:"Anuncio 7. Si se te rompe la pantalla del móvil…", o:["te la cambian en una hora.","tienes que esperar tres días.","no la pueden arreglar."]},
      {q:"Anuncio 8. El viernes, los niños…", o:["salen antes del colegio.","comen en el colegio.","tienen actividades por la tarde."]}]},
    {h:"Tarea 3", ins:"Lee lo que cuentan tres personas sobre su lugar favorito de Gran Canaria. Relaciona cada frase con un texto: A, B o C.",
     letras:[
      ["A","Rosa: Mi sitio favorito es el Roque Nublo. Subo con mis amigos en primavera, cuando todo está verde. Hay que salir temprano y llevar chaqueta, porque por la mañana hace frío arriba. Desde allí se ve el Teide, en Tenerife."],
      ["B","Samuel: A mí me encantan las dunas de Maspalomas. Voy con mis hijos casi todos los meses. Llevamos agua y una sombrilla, porque hace mucho calor. Lo más bonito es la puesta de sol: siempre esperamos hasta que se va el sol."],
      ["C","Miriam: Yo prefiero Teror, un pueblo antiguo con casas de balcones de madera. Los domingos voy con mi madre: paseamos por la calle principal y compramos pan y chorizo en los puestos. Después tomamos un chocolate."]],
     items:[
      {q:"Va con sus hijos.", ok:"B"},
      {q:"Compra comida allí.", ok:"C"},
      {q:"Sube a la montaña.", ok:"A"},
      {q:"Va con su madre.", ok:"C"},
      {q:"Lleva ropa de abrigo.", ok:"A"},
      {q:"Se queda hasta la noche.", ok:"B"}]},
    {h:"Tarea 4", ins:"Lee la noticia. Elige la opción correcta (A, B o C).",
     txt:["APRENDER A LEER A LOS SETENTA\nDolores Medina tiene 72 años y vive en Ingenio. De niña no fue al colegio: con ocho años ya trabajaba en el campo con sus padres, cogiendo tomates. «Siempre quise aprender, pero nunca tenía tiempo», cuenta.\nHace dos años, su nieta la apuntó en el centro de adultos del pueblo. En su clase hay doce personas de seis países: unas aprenden a leer y otras aprenden español.\nAhora Dolores lee el periódico todas las mañanas y escribe mensajes a sus nietos por el móvil. «Antes me los leía mi hija. Ahora los leo yo sola», dice contenta.\nSu profesora, Elena Suárez, dice que Dolores no falta nunca a clase: «Es la primera en llegar y la última en irse».\nSu próximo objetivo es escribir un libro con las recetas de su madre para toda la familia."],
     items:[
      {q:"De niña, Dolores…", o:["trabajaba en el campo.","iba al colegio.","vivía en la ciudad."]},
      {q:"Hace dos años, Dolores…", o:["empezó a estudiar.","se fue a vivir a Ingenio.","dejó de trabajar."]},
      {q:"En la clase de Dolores…", o:["hay personas de varios países.","solo hay mujeres.","todos aprenden español."]},
      {q:"Ahora Dolores…", o:["escribe mensajes a sus nietos.","necesita ayuda para leer los mensajes.","trabaja en un periódico."]},
      {q:"Según su profesora, Dolores…", o:["va siempre a clase.","llega tarde a veces.","se va pronto de clase."]},
      {q:"Dolores quiere…", o:["escribir un libro de recetas.","aprender a cocinar.","abrir un restaurante."]}]}]},
  ficha:{t:"Expresión e interacción escritas", min:45, tareas:[
    {h:"Tarea 1", pal:"60-70 palabras", lineas:10,
     ins:"Vas a hacer una fiesta por tu cumpleaños. Escribe un correo a tu amigo Rubén. En tu correo:\n– salúdalo;\n– invítalo a la fiesta;\n– di el día, la hora y el lugar;\n– explica cómo llegar;\n– pídele que lleve algo;\n– despídete."},
    {h:"Tarea 2", pal:"70-80 palabras", lineas:12,
     ins:"Elige una opción.\nOPCIÓN 1. Escribe cómo era tu casa en tu país: dónde estaba, cómo era, con quién vivías y qué hacíais allí.\nOPCIÓN 2. Mira las imágenes y escribe qué le pasó a Samuel el domingo en la playa: qué hizo, qué perdió, qué hizo después y cómo terminó el día.",
     lamina:"🏖️ 📱 😟 👮 📞 😊", desc:"Opción 2: Samuel está en la playa, deja el móvil en la toalla, después no lo encuentra, habla con un policía, recibe una llamada y al final recupera el móvil."}]},
  practice:[["Escribe la tarea 1 de la ficha: un correo de 60-70 palabras.","Write task 1 on the worksheet: an email of 60-70 words."],["Escribe la tarea 2 de la ficha: elige la opción 1 o la 2 (70-80 palabras).","Write task 2 on the worksheet: choose option 1 or 2 (70-80 words)."]]
},
{
  id:"d2s3e", c:"esp", b:"D2", ic:"🎧",
  t:["Simulacro 3 · Escuchar","Mock exam 3 · Listening"],
  goal:["Hacer la prueba de Escuchar como en el examen DELE A2.","Do the Listening test as in the DELE A2 exam."],
  exam:{prueba:"escuchar", min:40, tareas:[
    {h:"Tarea 1", ins:"Vas a escuchar seis conversaciones. Puedes escuchar cada una dos veces. Elige la opción correcta (A, B o C).",
     items:[
      {q:"Conversación 1. ¿Qué deporte hace ahora el hombre?", o:["🏃 Corre.","⚽ Juega al fútbol.","🏊 Nada."],
       dlg:[["Mujer","¿Sigues jugando al fútbol los domingos?"],["Hombre","No, me hice daño en la rodilla. Ahora salgo a correr por la avenida."],["Mujer","¿Y por qué no vas a la piscina?"],["Hombre","Porque no me gusta nadar."]]},
      {q:"Conversación 2. ¿Qué le compran a la abuela?", o:["💐 Unas flores.","👜 Un bolso.","📚 Un libro."],
       dlg:[["Hija","Papá, ¿le compramos un libro a la abuela?"],["Padre","Ya no ve bien para leer. ¿Y un bolso?"],["Hija","Tiene muchos. Mejor unas flores: le encantan."],["Padre","Vale, flores."]]},
      {q:"Conversación 3. ¿A qué piso va la mujer?", o:["Al tercero.","Al quinto.","Al segundo."],
       dlg:[["Mujer","¿Me da al quinto, por favor? Voy al dentista."],["Hombre","¿Al dentista? El dentista está en el tercero. En el quinto hay una academia."],["Mujer","¡Ah, perdone! Entonces al tercero."]]},
      {q:"Conversación 4. ¿Qué se ha roto?", o:["🧺 La lavadora.","🧊 La nevera.","📺 La tele."],
       dlg:[["Hombre","¿Qué te pasa? Estás muy seria."],["Mujer","Se ha roto la lavadora y tengo toda la ropa sucia."],["Hombre","¿Otra vez? El mes pasado fue la nevera."],["Mujer","Sí… En esta casa solo funciona la tele."]]},
      {q:"Conversación 5. ¿Dónde está el gato?", o:["🛏️ Debajo de la cama.","🌇 En el balcón.","🍳 En la cocina."],
       dlg:[["Niña","¡Mamá, no encuentro a Michi! ¿Está en el balcón?"],["Madre","No, el balcón está cerrado. ¿Has mirado en la cocina?"],["Niña","Sí, y no está… ¡Ah, mira, aquí está, debajo de mi cama!"]]},
      {q:"Conversación 6. ¿Qué toma el hombre?", o:["☕ Un café con leche.","🧃 Un zumo de naranja.","💧 Agua."],
       dlg:[["Camarero","Buenos días. ¿Qué le pongo?"],["Hombre","Un zumo de naranja… Bueno, no, mejor un café con leche, que hoy hace fresco."],["Camarero","¿Le pongo también un vaso de agua?"],["Hombre","No, gracias."]]}]},
    {h:"Tarea 2", ins:"Vas a escuchar seis avisos y anuncios. Puedes escuchar cada uno dos veces. Elige la opción correcta (A, B o C).",
     items:[
      {q:"Anuncio 1. El vuelo a Madrid…", o:["sale por otra puerta.","sale con retraso.","está cancelado."],
       dlg:[["Locutora","Pasajeros del vuelo con destino a Madrid: el embarque es ahora por la puerta doce, no por la puerta ocho. Gracias."]]},
      {q:"Anuncio 2. El centro comercial…", o:["va a cerrar pronto.","abre mañana más tarde.","tiene ofertas hoy."],
       dlg:[["Locutor","Señores clientes: el centro comercial cierra en quince minutos. Por favor, vayan pasando por las cajas. Gracias por su visita."]]},
      {q:"Anuncio 3. En el concurso de la radio…", o:["se puede ganar una cena.","hay que cocinar en la radio.","hay que enviar la receta el sábado."],
       dlg:[["Locutora","Concurso de recetas canarias de Radio Ejemplo: envíanos tu receta de potaje o de gofio escaldado antes del viernes. El premio es una cena para dos personas."]]},
      {q:"Anuncio 4. Para vacunar a tu animal…", o:["hay que llevar un documento.","hay que pedir cita.","hay que ir por la tarde."],
       dlg:[["Locutor","El sábado por la mañana, en la plaza del ayuntamiento, vacunación de perros y gatos. No hace falta cita. Trae la cartilla de tu animal."]]},
      {q:"Anuncio 5. En la autopista…", o:["hay mucha cola.","no hay tráfico.","han abierto un carril nuevo."],
       dlg:[["Locutora","Información de tráfico: hay un accidente en la autopista del sur, a la altura de Telde, y hay mucha cola. Si puede, vaya por la carretera vieja."]]},
      {q:"Anuncio 6. Las entradas para el teatro…", o:["se compran el mismo día.","se compran por internet.","son gratis."],
       dlg:[["Locutor","El domingo a las doce, en el teatro municipal, obra para toda la familia: «El viaje de la tortuga». Las entradas se venden en la taquilla una hora antes."]]}]},
    {h:"Tarea 3", ins:"Vas a escuchar una conversación entre dos compañeros de clase, Yolanda e Ibrahim. Puedes escucharla dos veces. ¿Cada frase habla de Yolanda (A), de Ibrahim (B) o de ninguno de los dos (C)?",
     letras:[["A","Yolanda"],["B","Ibrahim"],["C","Ninguno de los dos"]],
     dlg:[["Yolanda","¿Qué tal el examen, Ibrahim?"],["Ibrahim","Regular. La parte de escuchar fue muy difícil para mí. Hablaban muy rápido."],["Yolanda","Pues a mí me costó más escribir. Nunca sé qué poner."],["Ibrahim","Yo para escuchar uso pódcast en el móvil. Los escucho en la guagua, de camino al trabajo."],["Yolanda","Buena idea. Yo estudio por la noche con mi hija: ella me corrige los textos. Y este verano voy a ver películas en español."],["Ibrahim","Yo este año me voy a presentar al DELE. Quiero tener el diploma."],["Yolanda","Yo todavía no. ¿Sabes cuándo nos dan las notas?"],["Ibrahim","Ni idea. La profesora no dijo nada."]],
     items:[
      {q:"Le costó la prueba de escribir.", ok:"A"},
      {q:"Estudia en la guagua.", ok:"B"},
      {q:"Estudia con alguien de su familia.", ok:"A"},
      {q:"Se va a presentar al DELE.", ok:"B"},
      {q:"Ya sabe su nota.", ok:"C"},
      {q:"Va a ver películas en español.", ok:"A"}]},
    {h:"Tarea 4", ins:"Vas a escuchar siete mensajes. Puedes escuchar cada uno dos veces. Relaciona cada mensaje con una frase (A-J). Hay diez frases: sobran tres.",
     letras:[["A","Anulan una cita médica."],["B","Piden devolver algo prestado."],["C","Una entrega llega más tarde."],["D","Proponen estudiar juntos."],["E","Algo ya está listo para recoger."],["F","Piden cambiar el turno de trabajo."],["G","Invitan a una excursión."],["H","Alguien ha ganado un premio."],["I","Recuerdan pagar una cuota."],["J","Preguntan por la salud de alguien."]],
     items:[
      {q:"Mensaje 1", ok:"E", dlg:[["Voz","Hola, le llamamos de Óptica Ejemplo. Sus gafas nuevas ya están listas. Puede pasar a recogerlas de lunes a sábado."]]},
      {q:"Mensaje 2", ok:"F", dlg:[["Voz","Hola, Yolanda, soy Mónica, del trabajo. ¿Me puedes cambiar el turno del sábado? Yo hago tu turno del domingo."]]},
      {q:"Mensaje 3", ok:"C", dlg:[["Voz","Buenos días, le llamamos de Hogar Ejemplo. Lo sentimos: su sofá no llega el martes. Llega el jueves por la mañana."]]},
      {q:"Mensaje 4", ok:"D", dlg:[["Voz","Hola, soy Ibrahim. El jueves tenemos examen. ¿Quedamos el miércoles en la biblioteca y estudiamos juntos?"]]},
      {q:"Mensaje 5", ok:"B", dlg:[["Voz","Hola, soy Lola, la vecina del tercero. ¿Me puedes devolver la escalera que te dejé? La necesito para pintar el sábado."]]},
      {q:"Mensaje 6", ok:"J", dlg:[["Voz","¡Hola, guapa! Me dijo tu hermana que tenías gripe. ¿Estás mejor? Si necesitas algo de la farmacia, dímelo."]]},
      {q:"Mensaje 7", ok:"G", dlg:[["Voz","Aviso de la asociación de vecinos: el domingo hacemos una salida a Tejeda. Salimos a las ocho desde la plaza. Si quieres venir, apúntate antes del viernes."]]}]}]},
  ficha:{t:"Expresión e interacción orales", min:12, prep:12, tareas:[
    {h:"Tarea 1 · Monólogo (2-3 minutos)", ins:"Habla de la comida.\n– ¿Qué comes en un día normal?\n– ¿Quién cocina en tu casa?\n– ¿Cuál es tu comida favorita de tu país?\n– ¿Qué comida canaria conoces?", lamina:"🍲 🥘 🍌 🧑‍🍳"},
    {h:"Tarea 2 · Describir una foto (2-3 minutos)", ins:"Describe la foto: ¿dónde están estas personas? ¿Cómo son? ¿Qué hacen? ¿Qué hay alrededor?", lamina:"🎂 🎈 🎁 🌳 👫", desc:"Un grupo de amigos celebra un cumpleaños en un parque: hay una tarta y globos, y un niño abre un regalo."},
    {h:"Tarea 3 · Conversación (3-4 minutos)", ins:"Llamas por teléfono a un restaurante para reservar una mesa para tu cumpleaños. Tu docente es el camarero o la camarera. Di el día, la hora y cuántas personas sois, pregunta por la comida y pide algo especial (una tarta, una mesa en la terraza…).", lamina:"📞 🍽️ 🎂"}]},
  practice:[["Prepara las tareas de Hablar de la ficha en 12 minutos.","Prepare the Speaking tasks on the worksheet in 12 minutes."],["Haz las tareas de Hablar con tu docente o con un compañero (12 minutos).","Do the Speaking tasks with your teacher or a classmate (12 minutes)."]]
},

/* === CCSE · LECCIONES === */
{ id:"cc1", c:"esp", b:"CC", ic:"📜", t:["La Constitución, el Rey y las lenguas","The Constitution, the King and the languages"],
  goal:["Conocer la Constitución, la Corona, los símbolos y las lenguas de España.","Learn about the Constitution, the Crown, the symbols and the languages of Spain."],
  banco:[1001,1002,1003,1006,1009,1010,1011,1015,1018,1028,1030,1032,1033,1034,1036,1037,1038,1042,1044,1045,1046,1049,1050,1053,1056,1059,1060,1066,1069,1072,1082,1095,1110],
  learn:[
   {h:["La Constitución","The Constitution"], pics:[["📜","la Constitución: la ley más importante","the Constitution: the most important law"],["🗳️","1978: el pueblo la aprueba en referéndum","1978: the people approve it in a referendum"],["👥","el poder es del pueblo español","power belongs to the Spanish people"],["⚖️","tres poderes: legislativo, ejecutivo y judicial","three powers: legislative, executive and judicial"],["🕊️","valores: libertad, justicia, igualdad y pluralismo político","values: freedom, justice, equality and political pluralism"]]},
   {h:["El Rey y los símbolos","The King and the symbols"], pics:[["👑","Felipe VI, rey desde 2014","Felipe VI, king since 2014"],["🏰","el Palacio de la Zarzuela: la casa del rey","the Zarzuela Palace: the king's home"],["👸","la princesa de Asturias: la heredera","the Princess of Asturias: the heir"],["🇪🇸","la bandera de España: roja y amarilla","the flag of Spain: red and yellow"],["🇪🇺","la bandera europea: azul, con 12 estrellas","the European flag: blue, with 12 stars"]]},
   {h:["Las lenguas","The languages"], pics:[["🗣️","el castellano: oficial en toda España","Castilian: official in all of Spain"],["📚","la Real Academia Española: las normas del español","the Royal Spanish Academy: the rules of Spanish"],["🌍","el Instituto Cervantes: el español en el mundo","the Instituto Cervantes: Spanish around the world"],["💬","catalán, gallego y euskera: lenguas cooficiales","Catalan, Galician and Basque: co-official languages"]]},
   {h:["Diálogo: en la biblioteca","Dialogue: at the library"], dlg:[
     ["Yusuf","Nieves, estudio para el examen CCSE. ¿Quién manda en España? ¿El rey?","Nieves, I'm studying for the CCSE exam. Who is in charge in Spain? The king?"],
     ["Nieves","España es una monarquía parlamentaria. El rey es el jefe del Estado, pero no gobierna.","Spain is a parliamentary monarchy. The king is the head of State, but he doesn't govern."],
     ["Yusuf","¿Y qué hace el rey?","And what does the king do?"],
     ["Nieves","Es el árbitro de las instituciones: modera su trabajo. Y tiene el mando supremo de las Fuerzas Armadas.","He is the referee of the institutions: he moderates their work. And he has supreme command of the Armed Forces."],
     ["Yusuf","¿Una mujer puede ser reina?","Can a woman be queen?"],
     ["Nieves","Sí, en España pueden reinar hombres y mujeres. La heredera es la princesa de Asturias, la hija del rey.","Yes, in Spain men and women can reign. The heir is the Princess of Asturias, the king's daughter."],
     ["Yusuf","¿Y quién era el rey antes de Felipe VI?","And who was king before Felipe VI?"],
     ["Nieves","Juan Carlos I. Con él, después de Franco, volvió la democracia.","Juan Carlos I. With him, after Franco, democracy came back."]]},
   {h:["Así se dice","How to say it"], lines:[
     ["España es un Estado social y democrático de Derecho.","Spain is a social and democratic State under the rule of law."],
     ["La bandera de España está en todos los edificios públicos.","The flag of Spain is on all public buildings."],
     ["El castellano también se llama español.","Castilian is also called Spanish."],
     ["Todos los españoles tienen el deber de conocer el castellano.","All Spaniards have the duty to know Castilian."],
     ["En el País Vasco se habla euskera, y en Baleares, catalán.","In the Basque Country they speak Basque, and in the Balearic Islands, Catalan."],
     ["El aranés es cooficial en Cataluña.","Aranese is co-official in Catalonia."],
     ["El Instituto Etxepare enseña el euskera y la cultura vasca.","The Etxepare Institute teaches Basque and Basque culture."],
     ["España es el segundo país más grande de la Unión Europea.","Spain is the second largest country in the European Union."],
     ["España es miembro del Fondo Monetario Internacional (FMI).","Spain is a member of the International Monetary Fund (IMF)."]]}
  ],
  quiz:[
   {q:["Escucha y elige","Listen and choose"], say:"España es una monarquía parlamentaria", o:[["España es una monarquía parlamentaria.","Spain is a parliamentary monarchy."],["España es una monarquía absoluta.","Spain is an absolute monarchy."],["España tiene un presidente de la república.","Spain has a president of the republic."]], w:["El rey es el jefe del Estado y hay un Parlamento.","The king is the head of State and there is a Parliament."]},
   {q:["Escucha y elige","Listen and choose"], say:"La Constitución es de 1978", o:[["La Constitución es de 1978.","The Constitution is from 1978."],["La Constitución es de 1987.","The Constitution is from 1987."],["La Constitución es de 1998.","The Constitution is from 1998."]], w:["En 1978 el pueblo la aprobó en referéndum.","In 1978 the people approved it in a referendum."]},
   {q:["Felipe VI es rey desde 2014. ¿Verdadero o falso?","Felipe VI has been king since 2014. True or false?"], o:[["Verdadero","True"],["Falso","False"]], w:["Felipe VI es el jefe del Estado desde 2014.","Felipe VI has been head of State since 2014."]},
   {q:["En España, solo los hombres pueden ser reyes. ¿Verdadero o falso?","In Spain, only men can be kings. True or false?"], o:[["Falso","False"],["Verdadero","True"]], w:["Pueden reinar hombres y mujeres. La heredera es la princesa de Asturias.","Men and women can reign. The heir is the Princess of Asturias."]},
   {q:["¿Qué hace el rey de España?","What does the King of Spain do?"], o:[["Es el jefe del Estado.","He is the head of State."],["Preside el Gobierno y elige a los ministros.","He presides over the Government and chooses the ministers."],["Hace las leyes con el Congreso y el Senado.","He makes the laws with the Congress and the Senate."]], w:["Además, modera las instituciones y tiene el mando supremo de las Fuerzas Armadas.","He also moderates the institutions and has supreme command of the Armed Forces."]},
   {q:["El Palacio de la Zarzuela es…","The Zarzuela Palace is…"], o:[["la casa del rey.","the king's home."],["un hospital.","a hospital."],["un estadio de fútbol.","a football stadium."]], w:["El rey vive en el Palacio de la Zarzuela.","The king lives in the Zarzuela Palace."]},
   {q:["¿Cuáles son los tres poderes del Estado?","What are the three powers of the State?"], o:[["Legislativo, ejecutivo y judicial.","Legislative, executive and judicial."],["Legislativo, militar y judicial.","Legislative, military and judicial."],["Ejecutivo, económico y religioso.","Executive, economic and religious."]], w:["La Constitución separa los tres poderes.","The Constitution separates the three powers."]},
   {q:["Según la Constitución, ¿de quién es el poder?","According to the Constitution, whose is the power?"], o:[["Del pueblo español.","The Spanish people's."],["Del rey y de la familia real.","Of the king and the royal family."],["Del Gobierno y de sus ministros.","Of the Government and its ministers."]], w:["La soberanía nacional está en el pueblo español.","National sovereignty lies with the Spanish people."]},
   {q:["Una bandera roja y amarilla. ¿De qué país es?","A red and yellow flag. Which country is it from?"], o:[["De España.","From Spain."],["De Italia.","From Italy."],["De Francia.","From France."]], w:["La bandera de España está en todos los edificios públicos.","The flag of Spain is on all public buildings."]},
   {q:["¿Qué lengua es oficial en toda España?","Which language is official in all of Spain?"], o:[["El castellano o español.","Castilian or Spanish."],["El castellano y el catalán, las dos.","Castilian and Catalan, both of them."],["Cada comunidad elige la suya.","Each community chooses its own."]], w:["Además, algunas comunidades tienen otra lengua cooficial.","Also, some regions have another co-official language."]},
   {q:["La Real Academia Española…","The Royal Spanish Academy…"], o:[["dicta las normas del español.","sets the rules of Spanish."],["enseña español en el extranjero.","teaches Spanish abroad."],["traduce las leyes.","translates the laws."]], w:["Enseñar y difundir el español en el mundo es el trabajo del Instituto Cervantes.","Teaching and spreading Spanish around the world is the job of the Instituto Cervantes."]},
   {q:["El euskera es cooficial en el País Vasco. ¿Verdadero o falso?","Basque is co-official in the Basque Country. True or false?"], o:[["Verdadero","True"],["Falso","False"]], w:["En Baleares es cooficial el catalán, y en Galicia, el gallego.","In the Balearic Islands Catalan is co-official, and in Galicia, Galician."]},
   {q:["Juan Carlos I…","Juan Carlos I…"], o:[["fue rey cuando volvió la democracia, después de Franco.","was king when democracy came back, after Franco."],["es el rey de hoy.","is today's king."],["fue presidente del Gobierno.","was Prime Minister."]], w:["Hoy el rey es Felipe VI.","Today the king is Felipe VI."]}
  ],
  practice:[["Haz en el manual las preguntas 1001-1003, 1006, 1009-1011, 1015, 1018, 1028, 1030, 1032-1034, 1036-1038, 1042, 1044-1046, 1049-1050, 1053, 1056, 1059-1060, 1066, 1069, 1072, 1082, 1095, 1110.","Do the questions 1001-1003, 1006, 1009-1011, 1015, 1018, 1028, 1030, 1032-1034, 1036-1038, 1042, 1044-1046, 1049-1050, 1053, 1056, 1059-1060, 1066, 1069, 1072, 1082, 1095, 1110 in the manual."],["En pareja: pregunta y contesta. ¿Quién es el jefe del Estado? ¿De qué año es la Constitución? ¿Qué lenguas hay en España?","In pairs: ask and answer. Who is the head of State? What year is the Constitution from? What languages are there in Spain?"]]
},
{ id:"cc2", c:"esp", b:"CC", ic:"🏛️", t:["Las Cortes, el Gobierno y las elecciones","The Cortes, the Government and elections"],
  goal:["Saber quién hace las leyes, quién gobierna y cómo votamos.","Know who makes the laws, who governs and how we vote."],
  banco:[1004,1013,1016,1024,1025,1026,1029,1039,1041,1043,1052,1054,1055,1058,1061,1063,1064,1071,1073,1074,1079,1085,1088,1093,1094,1099,1100,1103,1109,1111,1112,1113,1115,1116,1120],
  learn:[
   {h:["Las Cortes Generales","The Cortes Generales"], pics:[["🏛️","las Cortes Generales: el Parlamento de España","the Cortes Generales: the Parliament of Spain"],["2️⃣","dos cámaras: el Congreso y el Senado","two chambers: the Congress and the Senate"],["🪑","el Congreso: 350 diputados","the Congress: 350 deputies"],["🗺️","el Senado: la cámara de los territorios","the Senate: the chamber of the territories"],["📜","las Cortes hacen las leyes: el poder legislativo","the Cortes make the laws: legislative power"],["💶","las Cortes aprueban los presupuestos del Estado","the Cortes approve the State budget"],["📰","el BOE: allí se publican las leyes","the BOE: laws are published there"]]},
   {h:["El Gobierno","The Government"], pics:[["👔","el Gobierno: el presidente y los ministros","the Government: the president and the ministers"],["🏢","la Moncloa: la casa del presidente, en Madrid","Moncloa: the president's home, in Madrid"],["🧭","el Gobierno dirige la política interior y exterior","the Government directs domestic and foreign policy"]]},
   {h:["Las elecciones","Elections"], pics:[["🗳️","votar es un derecho, desde los 18 años","voting is a right, from the age of 18"],["🇪🇺","los eurodiputados: el Parlamento Europeo","MEPs: the European Parliament"],["🎨","muchos partidos políticos, por ejemplo el PP","many political parties, for example the PP"]]},
   {h:["Diálogo: en el CEPA","Dialogue: at the adult school"], dlg:[
     ["Amina","Rafael, ¿quién elige al presidente del Gobierno? ¿Los ciudadanos?","Rafael, who chooses the Prime Minister? The citizens?"],
     ["Rafael","No directamente. En las elecciones generales votamos a los diputados y senadores. Después, el Congreso elige al presidente.","Not directly. In the general election we vote for deputies and senators. Then the Congress chooses the president."],
     ["Amina","¿Y quién fue el primer presidente en democracia?","And who was the first president in democracy?"],
     ["Rafael","Adolfo Suárez. Después hubo otros, como José María Aznar.","Adolfo Suárez. Later there were others, like José María Aznar."],
     ["Amina","¿Ha habido alguna presidenta?","Has there been a woman president?"],
     ["Rafael","No, hasta hoy ninguna mujer ha presidido el Gobierno.","No, to this day no woman has led the Government."],
     ["Amina","Yo no soy española. ¿Puedo votar?","I'm not Spanish. Can I vote?"],
     ["Rafael","Algunos extranjeros pueden votar en las elecciones municipales. Pregunta en tu ayuntamiento.","Some foreigners can vote in municipal elections. Ask at your town hall."]]},
   {h:["Así se dice","How to say it"], lines:[
     ["Las Cortes Generales representan al pueblo español.","The Cortes Generales represent the Spanish people."],
     ["El poder legislativo es de los diputados y senadores; el ejecutivo, del Gobierno.","Legislative power belongs to deputies and senators; executive power, to the Government."],
     ["El Gobierno es el órgano superior del poder ejecutivo.","The Government is the highest body of executive power."],
     ["Después del rey y del presidente del Gobierno, la tercera autoridad es el presidente del Congreso.","After the king and the Prime Minister, the third authority is the President of the Congress."],
     ["Si 500 000 ciudadanos la apoyan, se puede proponer una ley nueva al Congreso.","If 500,000 citizens support it, a new law can be proposed to Congress."],
     ["Una ley aprobada necesita normas que la desarrollen para aplicarse.","An approved law needs rules that develop it in order to be applied."],
     ["El Consejo de Estado da consejo al Gobierno: es un órgano consultivo.","The Council of State advises the Government: it is an advisory body."],
     ["La DGT y el Instituto de las Mujeres son organismos españoles: dependen de un ministerio.","The DGT and the Women's Institute are Spanish bodies: they depend on a ministry."]]}
  ],
  quiz:[
   {q:["Escucha y elige","Listen and choose"], say:"El Congreso tiene 350 diputados", o:[["El Congreso tiene 350 diputados.","The Congress has 350 deputies."],["El Congreso tiene 150 diputados.","The Congress has 150 deputies."],["El Congreso tiene 50 diputados.","The Congress has 50 deputies."]], w:["Los diputados y los senadores hacen las leyes.","Deputies and senators make the laws."]},
   {q:["Escucha y elige","Listen and choose"], say:"Puedo votar desde los 18 años", o:[["Puedo votar desde los 18 años.","I can vote from the age of 18."],["Puedo viajar desde los 18 años.","I can travel from the age of 18."],["Puedo votar desde las 8.","I can vote from 8 o'clock."]], w:["Votar es un derecho de los españoles mayores de edad.","Voting is a right of Spaniards who are of age."]},
   {q:["Las Cortes Generales tienen dos cámaras. ¿Cuáles?","The Cortes Generales have two chambers. Which ones?"], o:[["El Congreso y el Senado.","The Congress and the Senate."],["El Congreso y el Gobierno.","The Congress and the Government."],["El Senado y los ayuntamientos.","The Senate and the town halls."]], w:["Las Cortes son el Parlamento de España y representan al pueblo español.","The Cortes are the Parliament of Spain and represent the Spanish people."]},
   {q:["¿Qué hacen las Cortes Generales?","What do the Cortes Generales do?"], o:[["Hacen las leyes y aprueban los presupuestos.","They make the laws and approve the budget."],["Juzgan los delitos más graves de todo el país.","They judge the most serious crimes in the whole country."],["Dirigen la Policía Nacional y la Guardia Civil.","They direct the National Police and the Guardia Civil."]], w:["Las Cortes tienen el poder legislativo.","The Cortes have legislative power."]},
   {q:["Los ministros…","The ministers…"], o:[["forman el Gobierno con el presidente.","make up the Government with the president."],["son elegidos directamente por los ciudadanos.","are elected directly by the citizens."],["trabajan en el Senado y hacen las leyes.","work in the Senate and make the laws."]], w:["El Gobierno dirige la política interior y exterior de España.","The Government directs Spain's domestic and foreign policy."]},
   {q:["El Congreso elige al presidente del Gobierno. ¿Verdadero o falso?","The Congress chooses the Prime Minister. True or false?"], o:[["Verdadero","True"],["Falso","False"]], w:["Los ciudadanos votan a los diputados, y los diputados eligen al presidente.","Citizens vote for the deputies, and the deputies choose the president."]},
   {q:["En España ha habido dos presidentas del Gobierno. ¿Verdadero o falso?","In Spain there have been two women Prime Ministers. True or false?"], o:[["Falso","False"],["Verdadero","True"]], w:["Hasta hoy, ninguna mujer ha sido presidenta del Gobierno.","To this day, no woman has been Prime Minister."]},
   {q:["Adolfo Suárez fue…","Adolfo Suárez was…"], o:[["el primer presidente del Gobierno en democracia.","the first Prime Minister in democracy."],["el presidente que escribió solo la Constitución de 1978.","the president who wrote the 1978 Constitution on his own."],["el primer presidente de la Unión Europea, en Bruselas.","the first president of the European Union, in Brussels."]], w:["Más tarde fueron presidentes otros políticos, como José María Aznar.","Later other politicians were Prime Minister, like José María Aznar."]},
   {q:["¿Qué es el BOE?","What is the BOE?"], o:[["El Boletín Oficial del Estado: allí salen las leyes.","The Official State Gazette: laws appear there."],["Un banco del Estado.","A State bank."],["Un partido político.","A political party."]], w:["Una ley aprobada necesita también normas que la desarrollen.","An approved law also needs rules that develop it."]},
   {q:["El Senado es la cámara…","The Senate is the chamber…"], o:[["de representación territorial.","of territorial representation."],["de los jueces.","of the judges."],["de los alcaldes.","of the mayors."]], w:["La otra cámara es el Congreso de los Diputados.","The other chamber is the Congress of Deputies."]},
   {q:["¿En qué elecciones votamos a los eurodiputados?","In which elections do we vote for MEPs?"], o:[["En las elecciones al Parlamento Europeo.","In the European Parliament elections."],["En las elecciones municipales y autonómicas.","In the municipal and regional elections."],["En las elecciones generales, con el Congreso.","In the general elections, with the Congress."]], w:["En las elecciones generales votamos a los diputados y senadores.","In the general election we vote for deputies and senators."]},
   {q:["La Moncloa es…","Moncloa is…"], o:[["la casa del presidente del Gobierno.","the Prime Minister's home."],["la casa del rey y de la familia real, en Madrid.","the home of the king and the royal family, in Madrid."],["el edificio donde se reúnen los senadores.","the building where the senators meet."]], w:["El Gobierno tiene su sede en Madrid.","The Government has its seat in Madrid."]},
   {q:["En España es obligatorio votar. ¿Verdadero o falso?","In Spain voting is compulsory. True or false?"], o:[["Falso","False"],["Verdadero","True"]], w:["Votar es un derecho, no una obligación.","Voting is a right, not an obligation."]}
  ],
  practice:[["Haz en el manual las preguntas 1004, 1013, 1016, 1024-1026, 1029, 1039, 1041, 1043, 1052, 1054-1055, 1058, 1061, 1063-1064, 1071, 1073-1074, 1079, 1085, 1088, 1093-1094, 1099-1100, 1103, 1109, 1111-1113, 1115-1116, 1120.","Do the questions 1004, 1013, 1016, 1024-1026, 1029, 1039, 1041, 1043, 1052, 1054-1055, 1058, 1061, 1063-1064, 1071, 1073-1074, 1079, 1085, 1088, 1093-1094, 1099-1100, 1103, 1109, 1111-1113, 1115-1116, 1120 in the manual."],["En pareja: explica a tu compañero cómo se elige al presidente del Gobierno.","In pairs: explain to your partner how the Prime Minister is chosen."]]
},
{ id:"cc3", c:"esp", b:"CC", ic:"⚖️", t:["La justicia, el Defensor del Pueblo y la seguridad","Justice, the Ombudsman and security"],
  goal:["Conocer los tribunales, a quién pedir ayuda y qué hace cada policía.","Learn about the courts, who to ask for help and what each police force does."],
  banco:[1007,1008,1014,1021,1040,1048,1057,1065,1070,1075,1076,1077,1078,1080,1081,1083,1084,1086,1114],
  learn:[
   {h:["Tribunales y control","Courts and oversight"], pics:[["🏛️","el Tribunal Constitucional: interpreta la Constitución","the Constitutional Court: interprets the Constitution"],["👨‍⚖️","el Consejo General del Poder Judicial: gobierna a los jueces","the General Council of the Judiciary: governs the judges"],["🙋","el Defensor del Pueblo: recibe las quejas contra la Administración","the Ombudsman: receives complaints against the Administration"],["🧾","el Tribunal de Cuentas: revisa los ingresos y los gastos del Estado","the Court of Audit: checks the State's income and spending"]]},
   {h:["Policías y Fuerzas Armadas","Police and Armed Forces"], pics:[["🛂","la Policía Nacional: en toda España; controla los pasaportes","the National Police: all over Spain; checks passports"],["🛣️","la Guardia Civil: carreteras, costas, puertos y fronteras","the Civil Guard: roads, coasts, ports and borders"],["🚦","la Policía Local: el tráfico en pueblos y ciudades","the Local Police: traffic in towns and cities"],["✈️","las Fuerzas Armadas: Ejército de Tierra, Ejército del Aire y Armada","the Armed Forces: Army, Air Force and Navy"],["🕊️","misiones de paz de la ONU desde 1989","UN peace missions since 1989"]]},
   {h:["Diálogo: en el CEPA","Dialogue: at the adult school"], dlg:[
     ["Ibrahim","Lucía, ¿por qué hay tantas policías en España?","Lucía, why are there so many police forces in Spain?"],
     ["Lucía","Cada una tiene su trabajo. La Policía Nacional está en toda España.","Each one has its job. The National Police is all over Spain."],
     ["Ibrahim","¿Y las policías autonómicas?","And the regional police forces?"],
     ["Lucía","Algunas comunidades tienen la suya: los Mossos d'Esquadra en Cataluña, la Ertzaintza en el País Vasco y la Policía Foral en Navarra.","Some regions have their own: the Mossos d'Esquadra in Catalonia, the Ertzaintza in the Basque Country and the Foral Police in Navarre."],
     ["Ibrahim","Tengo un problema con una oficina pública y nadie me ayuda. ¿Qué hago?","I have a problem with a public office and nobody helps me. What do I do?"],
     ["Lucía","Puedes escribir al Defensor del Pueblo. Puede hacerlo cualquier persona, española o extranjera.","You can write to the Ombudsman. Anyone can do it, Spanish or foreign."],
     ["Ibrahim","¿Y de quién depende el Defensor del Pueblo?","And who does the Ombudsman depend on?"],
     ["Lucía","De las Cortes Generales, igual que el Tribunal de Cuentas.","On the Cortes Generales, the same as the Court of Audit."]]},
   {h:["Así se dice","How to say it"], lines:[
     ["Las Fuerzas Armadas defienden la integridad del territorio de España.","The Armed Forces defend the integrity of Spain's territory."],
     ["El Gobierno dirige la administración militar.","The Government directs the military administration."],
     ["Para una queja contra la Administración, escribe al Defensor del Pueblo.","For a complaint against the Administration, write to the Ombudsman."],
     ["En la carretera, el tráfico lo vigila la Guardia Civil; en la ciudad, la Policía Local.","On the road, traffic is watched by the Civil Guard; in town, by the Local Police."]]}
  ],
  quiz:[
   {q:["Escucha y elige","Listen and choose"], say:"La Guardia Civil vigila las carreteras", o:[["La Guardia Civil vigila las carreteras.","The Civil Guard watches the roads."],["La Guardia Civil vigila los colegios.","The Civil Guard watches the schools."],["La Policía Local vigila las carreteras.","The Local Police watches the roads."]], w:["También vigila las costas, los puertos y las fronteras.","It also watches the coasts, ports and borders."]},
   {q:["Escucha y elige","Listen and choose"], say:"Escribo al Defensor del Pueblo", o:[["Escribo al Defensor del Pueblo.","I'm writing to the Ombudsman."],["Escribo al director del pueblo.","I'm writing to the town director."],["Escribo al defensor del equipo.","I'm writing to the team's defender."]], w:["El Defensor del Pueblo atiende las quejas contra la Administración.","The Ombudsman deals with complaints against the Administration."]},
   {q:["En el aeropuerto, un policía mira tu pasaporte. ¿De qué cuerpo es?","At the airport, a police officer checks your passport. Which force is it?"], o:[["De la Policía Nacional.","The National Police."],["De la Policía Local.","The Local Police."],["De los bomberos.","The fire brigade."]], w:["La Policía Nacional está en toda España y controla los pasaportes.","The National Police is all over Spain and checks passports."]},
   {q:["La Ertzaintza es…","The Ertzaintza is…"], o:[["la policía autonómica del País Vasco.","the regional police of the Basque Country."],["la policía autonómica de Cataluña y Navarra.","the regional police of Catalonia and Navarre."],["un tribunal que juzga los delitos en el País Vasco.","a court that judges crimes in the Basque Country."]], w:["En Cataluña, la policía autonómica son los Mossos d'Esquadra.","In Catalonia, the regional police are the Mossos d'Esquadra."]},
   {q:["Los extranjeros también pueden presentar una queja al Defensor del Pueblo. ¿Verdadero o falso?","Foreigners can also make a complaint to the Ombudsman. True or false?"], o:[["Verdadero","True"],["Falso","False"]], w:["Puede hacerlo cualquier persona, española o extranjera.","Anyone can do it, Spanish or foreign."]},
   {q:["¿Qué hace el Tribunal Constitucional?","What does the Constitutional Court do?"], o:[["Interpreta la Constitución.","It interprets the Constitution."],["Juzga a los ciudadanos por delitos graves.","It judges citizens for serious crimes."],["Hace las leyes junto con el Congreso.","It makes the laws together with the Congress."]], w:["Es el tribunal que dice qué significa la Constitución.","It is the court that says what the Constitution means."]},
   {q:["¿Qué revisa el Tribunal de Cuentas?","What does the Court of Audit check?"], o:[["Los ingresos y los gastos del Estado.","The State's income and spending."],["Las cuentas bancarias de todos los ciudadanos.","The bank accounts of all citizens."],["Los precios de las tiendas y los supermercados.","The prices in shops and supermarkets."]], w:["Depende de las Cortes Generales.","It depends on the Cortes Generales."]},
   {q:["La Policía Local vigila las fronteras. ¿Verdadero o falso?","The Local Police watches the borders. True or false?"], o:[["Falso","False"],["Verdadero","True"]], w:["La Policía Local regula el tráfico de pueblos y ciudades. Las fronteras las vigila la Guardia Civil.","The Local Police regulates traffic in towns and cities. Borders are watched by the Civil Guard."]},
   {q:["¿Qué es el Ejército del Aire?","What is the Air Force?"], o:[["Una parte de las Fuerzas Armadas.","A part of the Armed Forces."],["Una policía que vigila los aeropuertos.","A police force that guards the airports."],["Una empresa pública de aviones de pasajeros.","A public company of passenger planes."]], w:["Las Fuerzas Armadas defienden el territorio de España.","The Armed Forces defend Spain's territory."]},
   {q:["¿Qué organización internacional tiene misiones de paz con soldados españoles?","Which international organisation has peace missions with Spanish soldiers?"], o:[["La ONU.","The UN."],["La FIFA.","FIFA."],["La OMS.","The WHO."]], w:["España participa desde 1989 en misiones de paz de la ONU.","Spain has taken part in UN peace missions since 1989."]},
   {q:["El Consejo General del Poder Judicial…","The General Council of the Judiciary…"], o:[["es el órgano de gobierno de los jueces.","is the governing body of the judges."],["es el tribunal más alto, por encima del Supremo.","is the highest court, above the Supreme Court."],["elige a los diputados del Congreso cada cuatro años.","elects the Congress deputies every four years."]], w:["Los jueces y magistrados tienen su propio órgano de gobierno.","Judges and magistrates have their own governing body."]}
  ],
  practice:[["Haz en el manual las preguntas 1007-1008, 1014, 1021, 1040, 1048, 1057, 1065, 1070, 1075-1078, 1080-1081, 1083-1084, 1086, 1114.","Do the questions 1007-1008, 1014, 1021, 1040, 1048, 1057, 1065, 1070, 1075-1078, 1080-1081, 1083-1084, 1086, 1114 in the manual."],["En pareja: una persona dice un problema y la otra dice a quién hay que pedir ayuda.","In pairs: one person says a problem and the other says who to ask for help."]]
},
{ id:"cc4", c:"esp", b:"CC", ic:"🏘️", t:["Comunidades, cabildos y ayuntamientos","Communities, island councils and town halls"],
  goal:["Saber cómo se organiza España por dentro y cómo hacer trámites y participar.","Know how Spain is organised inside and how to do procedures and take part."],
  banco:[1005,1012,1017,1019,1020,1022,1023,1027,1031,1035,1047,1051,1062,1067,1068,1087,1089,1090,1091,1092,1096,1097,1098,1101,1102,1104,1105,1106,1107,1108,1117,1118,1119],
  learn:[
   {h:["Comunidades, islas y provincias","Communities, islands and provinces"], pics:[["🗺️","17 comunidades autónomas","17 autonomous communities"],["📕","el Estatuto de Autonomía: la ley de cada comunidad","the Statute of Autonomy: the law of each community"],["🏳️","cada comunidad tiene su bandera","each community has its flag"],["🏥","la sanidad: la gestionan las comunidades","healthcare: the communities manage it"],["🏝️","Canarias: un cabildo en cada isla","the Canary Islands: a cabildo on each island"],["⛵","Baleares: consejos insulares","the Balearic Islands: island councils"],["🏢","50 provincias, con sus diputaciones","50 provinces, with their councils"]]},
   {h:["El ayuntamiento y los trámites","The town hall and procedures"], pics:[["🏛️","el ayuntamiento: el alcalde y los concejales","the town hall: the mayor and the councillors"],["💡","el ayuntamiento: agua, luz en las calles, deporte y cultura","the town hall: water, street lighting, sport and culture"],["🌐","la sede electrónica: trámites a cualquier hora","the e-office: procedures at any time"],["✍️","la firma electrónica: para hacer trámites por internet","the electronic signature: to do procedures online"],["☎️","060: información de la Administración del Estado","060: information from the State Administration"],["💰","la Agencia Tributaria: cobra los impuestos","the Tax Agency: collects taxes"],["🤝","el sindicato: defiende a los trabajadores","the trade union: defends workers"]]},
   {h:["Diálogo: en Las Palmas","Dialogue: in Las Palmas"], dlg:[
     ["Fátima","Nicolás, en Gran Canaria hay cabildo. ¿Qué es?","Nicolás, in Gran Canaria there is a cabildo. What is it?"],
     ["Nicolás","Es el gobierno de la isla. Los cabildos solo existen en Canarias.","It's the island's government. Cabildos only exist in the Canary Islands."],
     ["Fátima","¿Y quién gobierna Canarias?","And who governs the Canary Islands?"],
     ["Nicolás","El presidente y los consejeros. También hay una asamblea legislativa.","The president and the regional ministers. There is also a legislative assembly."],
     ["Fátima","¿Y el Estado? ¿Tiene a alguien aquí?","And the State? Does it have someone here?"],
     ["Nicolás","Sí, el delegado del Gobierno representa al Estado en la comunidad.","Yes, the Government delegate represents the State in the community."],
     ["Fátima","¿Qué hace el Estado y qué hace la comunidad?","What does the State do and what does the community do?"],
     ["Nicolás","El Estado lleva la nacionalidad, la extranjería y las relaciones internacionales. La comunidad lleva, por ejemplo, la sanidad y la enseñanza de su lengua cooficial.","The State handles nationality, immigration and international relations. The community handles, for example, healthcare and teaching its co-official language."],
     ["Fátima","Y en las elecciones municipales, ¿a quién votamos?","And in municipal elections, who do we vote for?"],
     ["Nicolás","A los alcaldes y concejales de cada municipio.","For the mayors and councillors of each municipality."]]},
   {h:["Así se dice","How to say it"], lines:[
     ["La Administración tiene tres niveles: central, autonómica y local.","The Administration has three levels: central, regional and local."],
     ["Los municipios y las provincias son la Administración local.","Municipalities and provinces are the local Administration."],
     ["En España viven alrededor de 50 millones de personas.","Around 50 million people live in Spain."],
     ["Andalucía es la comunidad autónoma con más habitantes.","Andalusia is the autonomous community with the most inhabitants."],
     ["Barcelona y Málaga están entre las ciudades más pobladas de España.","Barcelona and Malaga are among the most populated cities in Spain."],
     ["En la sede electrónica puedes pagar los impuestos.","At the e-office you can pay taxes."],
     ["Cualquier ciudadano puede hacer trámites por internet con la Administración.","Any citizen can do procedures online with the Administration."]]}
  ],
  quiz:[
   {q:["Escucha y elige","Listen and choose"], say:"En Canarias hay un cabildo en cada isla", o:[["En Canarias hay un cabildo en cada isla.","In the Canary Islands there is a cabildo on each island."],["En Canarias hay un castillo en cada isla.","In the Canary Islands there is a castle on each island."],["En Canarias hay un cabildo en cada calle.","In the Canary Islands there is a cabildo on each street."]], w:["Los cabildos solo existen en Canarias.","Cabildos only exist in the Canary Islands."]},
   {q:["Escucha y elige","Listen and choose"], say:"Pago los impuestos en la sede electrónica", o:[["Pago los impuestos en la sede electrónica.","I pay taxes at the e-office."],["Pago la luz en la sede electrónica.","I pay the electricity at the e-office."],["Pago los impuestos en la tienda.","I pay taxes at the shop."]], w:["La sede electrónica está abierta a cualquier hora.","The e-office is open at any time."]},
   {q:["España tiene 17…","Spain has 17…"], o:[["comunidades autónomas.","autonomous communities."],["provincias.","provinces."],["islas.","islands."]], w:["Y tiene 50 provincias.","And it has 50 provinces."]},
   {q:["Gran Canaria tiene un cabildo. ¿Qué es?","Gran Canaria has a cabildo. What is it?"], o:[["El gobierno de la isla.","The island's government."],["Una iglesia antigua de la capital.","An old church in the capital."],["El tribunal de justicia de la isla.","The island's court of justice."]], w:["En Baleares, en lugar de cabildos, hay consejos insulares.","In the Balearic Islands, instead of cabildos, there are island councils."]},
   {q:["El alcalde y los concejales trabajan en…","The mayor and the councillors work at…"], o:[["el ayuntamiento.","the town hall."],["el Senado.","the Senate."],["la Agencia Tributaria.","the Tax Agency."]], w:["Los votamos en las elecciones municipales.","We vote for them in municipal elections."]},
   {q:["La sanidad la gestionan las comunidades autónomas. ¿Verdadero o falso?","Healthcare is managed by the autonomous communities. True or false?"], o:[["Verdadero","True"],["Falso","False"]], w:["También la enseñanza de las lenguas cooficiales es de la comunidad.","Teaching the co-official languages is also the community's job."]},
   {q:["La extranjería es competencia de los ayuntamientos. ¿Verdadero o falso?","Immigration matters are the town halls' responsibility. True or false?"], o:[["Falso","False"],["Verdadero","True"]], w:["Nacionalidad, inmigración y extranjería son competencia solo del Estado.","Nationality, immigration and foreigners' affairs are the responsibility of the State only."]},
   {q:["¿Para qué sirve la firma electrónica?","What is the electronic signature for?"], o:[["Para hacer trámites por internet.","To do procedures online."],["Para pagar con tarjeta en las tiendas y supermercados.","To pay by card in shops and supermarkets."],["Para votar en las elecciones sin ir al colegio.","To vote in elections without going to the polling station."]], w:["Cualquier ciudadano puede hacer trámites en línea con la Administración.","Any citizen can do procedures online with the Administration."]},
   {q:["Llamas al 060. ¿Qué te dan?","You call 060. What do they give you?"], o:[["Información de la Administración del Estado.","Information from the State Administration."],["Una ambulancia para emergencias médicas graves.","An ambulance for serious medical emergencies."],["Ayuda para mujeres víctimas de violencia de género.","Help for women victims of gender violence."]], w:["El 060 es el teléfono de información de la Administración General del Estado.","060 is the information phone line of the General State Administration."]},
   {q:["La Agencia Tributaria…","The Tax Agency…"], o:[["cobra los impuestos.","collects taxes."],["defiende a los trabajadores.","defends workers."],["juzga los delitos.","judges crimes."]], w:["A los trabajadores los defienden los sindicatos.","Workers are defended by trade unions."]},
   {q:["¿Cuál es la ley más importante de Canarias?","What is the most important law of the Canary Islands?"], o:[["Su Estatuto de Autonomía.","Its Statute of Autonomy."],["El BOE.","The BOE."],["Una ordenanza del ayuntamiento.","A town hall bylaw."]], w:["Cada comunidad autónoma tiene su Estatuto de Autonomía.","Each autonomous community has its Statute of Autonomy."]},
   {q:["Andalucía es…","Andalusia is…"], o:[["la comunidad autónoma con más habitantes.","the autonomous community with the most inhabitants."],["la comunidad más pequeña.","the smallest community."],["una provincia de Canarias.","a province of the Canary Islands."]], w:["En toda España viven unos 50 millones de personas.","About 50 million people live in all of Spain."]}
  ],
  practice:[["Haz en el manual las preguntas 1005, 1012, 1017, 1019-1020, 1022-1023, 1027, 1031, 1035, 1047, 1051, 1062, 1067-1068, 1087, 1089-1092, 1096-1098, 1101-1102, 1104-1108, 1117-1119.","Do the questions 1005, 1012, 1017, 1019-1020, 1022-1023, 1027, 1031, 1035, 1047, 1051, 1062, 1067-1068, 1087, 1089-1092, 1096-1098, 1101-1102, 1104-1108, 1117-1119 in the manual."],["En pareja: di qué hace el Estado, qué hace la comunidad y qué hace el ayuntamiento.","In pairs: say what the State does, what the community does and what the town hall does."]]
},
{ id:"cc5", c:"esp", b:"CC", ic:"🕊️", t:["Derechos y libertades","Rights and freedoms"],
  goal:["Conocer los derechos y las libertades que reconoce la Constitución.","Learn about the rights and freedoms recognised by the Constitution."],
  banco:[2001,2003,2005,2006,2009,2010,2011,2012,2013,2015,2016,2021,2024,2025,2026,2027,2033,2036],
  learn:[
   {h:["Libertades","Freedoms"], pics:[["🛐","libertad religiosa: no hay religión oficial","religious freedom: there is no official religion"],["💭","libertad ideológica en toda España","freedom of thought all over Spain"],["🗞️","libertad de prensa, con respeto al honor","freedom of the press, with respect for people's honour"],["🧑‍🏫","libertad para enseñar, dentro de la Constitución","freedom to teach, within the Constitution"],["🚆","libertad para moverte y vivir donde quieras","freedom to move and live where you want"]]},
   {h:["Derechos","Rights"], pics:[["🚫","prohibidas la tortura y la pena de muerte","torture and the death penalty are banned"],["🏠","tu casa es inviolable","your home is inviolable"],["✉️","secreto de las comunicaciones","privacy of communications"],["🔒","protección de los datos personales","protection of personal data"],["🤝","derecho de asociación","right of association"],["✊","derecho de huelga","right to strike"],["📄","los convenios colectivos: la ley los garantiza","collective agreements: the law guarantees them"]]},
   {h:["Diálogo: en el CEPA","Dialogue: at the adult school"], dlg:[
     ["Samuel","Pilar, ¿en España tengo que ser de una religión?","Pilar, in Spain do I have to belong to a religion?"],
     ["Pilar","No. No hay religión oficial, y nadie te puede obligar a decir qué piensas o en qué crees.","No. There is no official religion, and nobody can force you to say what you think or what you believe."],
     ["Samuel","¿Y los derechos de la Constitución son solo para los españoles?","And are the rights in the Constitution only for Spaniards?"],
     ["Pilar","No, también son para los residentes extranjeros.","No, they are also for foreign residents."],
     ["Samuel","Si mañana hay huelga en mi trabajo, ¿puedo hacerla?","If there's a strike at my work tomorrow, can I join it?"],
     ["Pilar","Sí, los trabajadores tienen derecho a la huelga.","Yes, workers have the right to strike."],
     ["Samuel","¿Y me pueden prohibir salir de España por mis ideas?","And can they forbid me to leave Spain because of my ideas?"],
     ["Pilar","No. Puedes entrar y salir de España libremente; tus ideas no son un motivo para impedirlo.","No. You can enter and leave Spain freely; your ideas are not a reason to stop you."]]},
   {h:["Así se dice","How to say it"], lines:[
     ["Nadie te puede obligar a decir tu religión o tus ideas políticas.","Nobody can force you to say your religion or your political ideas."],
     ["Sin tu permiso, la policía solo entra en tu casa con autorización judicial o si se está cometiendo un delito.","Without your permission, the police only enter your home with a court order or if a crime is being committed."],
     ["Tus cartas y tus llamadas son secretas, salvo resolución judicial.","Your letters and calls are private, unless there is a court ruling."],
     ["La ley limita quién puede ver tus datos personales.","The law limits who can see your personal data."],
     ["La libertad ideológica es igual en todo el territorio.","Freedom of thought is the same throughout the country."]]}
  ],
  quiz:[
   {q:["Escucha y elige","Listen and choose"], say:"La Constitución prohíbe la pena de muerte", o:[["La Constitución prohíbe la pena de muerte.","The Constitution bans the death penalty."],["La Constitución permite la pena de muerte.","The Constitution allows the death penalty."],["La Constitución prohíbe la prensa.","The Constitution bans the press."]], w:["También prohíbe la tortura.","It also bans torture."]},
   {q:["Escucha y elige","Listen and choose"], say:"Tengo derecho a hacer huelga", o:[["Tengo derecho a hacer huelga.","I have the right to strike."],["Tengo que hacer huelga.","I have to strike."],["Tengo derecho a hacer horas.","I have the right to work hours."]], w:["Los trabajadores tienen derecho a la huelga para defender sus intereses.","Workers have the right to strike to defend their interests."]},
   {q:["En España, cada persona elige su religión, o ninguna. ¿Verdadero o falso?","In Spain, each person chooses their religion, or none. True or false?"], o:[["Verdadero","True"],["Falso","False"]], w:["En España no hay religión oficial.","In Spain there is no official religion."]},
   {q:["La policía puede leer tus mensajes cuando quiera. ¿Verdadero o falso?","The police can read your messages whenever they want. True or false?"], o:[["Falso","False"],["Verdadero","True"]], w:["Las comunicaciones son secretas, salvo resolución judicial.","Communications are private, unless there is a court ruling."]},
   {q:["¿Qué necesita la policía para entrar en tu casa sin tu permiso?","What do the police need to enter your home without your permission?"], o:[["Una autorización del juez.","A judge's authorisation."],["Nada.","Nothing."],["Una carta del ayuntamiento.","A letter from the town hall."]], w:["También puede entrar si se está cometiendo un delito.","They can also enter if a crime is being committed."]},
   {q:["¿Qué derecho usas si entras en una asociación de vecinos?","Which right do you use if you join a residents' association?"], o:[["El derecho de asociación.","The right of association."],["El derecho a la libertad de prensa.","The right to freedom of the press."],["El derecho de huelga de los trabajadores.","The workers' right to strike."]], w:["La Constitución reconoce el derecho a asociarse libremente.","The Constitution recognises the right to associate freely."]},
   {q:["Los derechos fundamentales son solo para los españoles. ¿Verdadero o falso?","Fundamental rights are only for Spaniards. True or false?"], o:[["Falso","False"],["Verdadero","True"]], w:["La Constitución también recoge los derechos de los residentes extranjeros.","The Constitution also includes the rights of foreign residents."]},
   {q:["Un periódico puede publicar noticias, pero…","A newspaper can publish news, but…"], o:[["tiene que respetar el honor de las personas.","it must respect people's honour."],["necesita permiso del rey.","it needs the king's permission."],["solo en castellano.","only in Castilian."]], w:["La libertad de prensa tiene un límite: el honor de las personas.","Freedom of the press has a limit: people's honour."]},
   {q:["Puedes vivir en la ciudad de España que quieras. ¿Verdadero o falso?","You can live in whichever Spanish city you want. True or false?"], o:[["Verdadero","True"],["Falso","False"]], w:["Y puedes moverte libremente por todo el país.","And you can move freely around the whole country."]},
   {q:["Una empresa y sus trabajadores firman un convenio colectivo. ¿Qué pasa?","A company and its workers sign a collective agreement. What happens?"], o:[["La ley garantiza que se cumpla.","The law guarantees that it is fulfilled."],["Solo vale si lo firma también el alcalde.","It's only valid if the mayor also signs it."],["No vale: cada trabajador firma su propio contrato.","It's not valid: each worker signs their own contract."]], w:["Los convenios colectivos están protegidos por la ley.","Collective agreements are protected by law."]},
   {q:["Tus ideas políticas pueden ser un motivo para no dejarte salir de España. ¿Verdadero o falso?","Your political ideas can be a reason not to let you leave Spain. True or false?"], o:[["Falso","False"],["Verdadero","True"]], w:["Puedes entrar y salir de España libremente.","You can enter and leave Spain freely."]}
  ],
  practice:[["Haz en el manual las preguntas 2001, 2003, 2005-2006, 2009-2013, 2015-2016, 2021, 2024-2027, 2033, 2036.","Do the questions 2001, 2003, 2005-2006, 2009-2013, 2015-2016, 2021, 2024-2027, 2033, 2036 in the manual."],["En pareja: di tres libertades y tres derechos que tienes en España.","In pairs: say three freedoms and three rights you have in Spain."]]
},
{ id:"cc6", c:"esp", b:"CC", ic:"🤲", t:["Deberes, igualdad y derechos sociales","Duties, equality and social rights"],
  goal:["Conocer la igualdad, tus deberes y los derechos a la educación, la sanidad y la vivienda.","Learn about equality, your duties and the rights to education, healthcare and housing."],
  banco:[2002,2004,2007,2008,2014,2017,2018,2019,2020,2022,2023,2028,2029,2030,2031,2032,2034,2035],
  learn:[
   {h:["Igualdad y servicios","Equality and services"], pics:[["⚖️","hombres y mujeres: los mismos derechos","men and women: the same rights"],["🚫","prohibida la discriminación","discrimination is banned"],["🏫","la enseñanza básica: obligatoria y gratuita","basic education: compulsory and free"],["✏️","la primaria: de 6 a 12 años","primary school: from 6 to 12"],["🎒","dos etapas obligatorias: primaria y secundaria","two compulsory stages: primary and secondary"],["🩺","la sanidad pública es gratuita","public healthcare is free"],["🏡","derecho a una vivienda digna","right to decent housing"]]},
   {h:["Deberes","Duties"], pics:[["🌳","el medio ambiente: disfrutarlo y cuidarlo","the environment: enjoy it and look after it"],["⚽","los poderes públicos cuidan la salud y el deporte","public authorities look after health and sport"],["🆘","deber de ayudar en una catástrofe","duty to help in a disaster"]]},
   {h:["Diálogo: en el CEPA","Dialogue: at the adult school"], dlg:[
     ["Omar","Rosa, mi hija tiene 6 años. ¿Tengo que pagar el colegio?","Rosa, my daughter is 6. Do I have to pay for school?"],
     ["Rosa","No. La enseñanza básica es obligatoria y gratuita, y es para todos, no solo para unos pocos.","No. Basic education is compulsory and free, and it's for everyone, not just a few."],
     ["Omar","¿Y si estoy en el paro? ¿Sigo en la Seguridad Social?","And if I'm unemployed? Am I still in Social Security?"],
     ["Rosa","Sí. Estar en el paro no te deja fuera de la Seguridad Social pública.","Yes. Being unemployed doesn't leave you out of public Social Security."],
     ["Omar","Un juez me ha llamado como testigo. ¿Tengo que ir?","A judge has called me as a witness. Do I have to go?"],
     ["Rosa","Sí, debemos colaborar con los jueces si nos lo piden. Y los jueces deciden solos, sin órdenes del Gobierno.","Yes, we must cooperate with judges if they ask us. And judges decide on their own, without orders from the Government."],
     ["Omar","Cuando tenga la nacionalidad, ¿cuándo voy a poder votar?","When I have nationality, when will I be able to vote?"],
     ["Rosa","Cuando seas español, ya puedes votar. No hay que esperar tres años.","When you are Spanish, you can vote. You don't have to wait three years."]]},
   {h:["Así se dice","How to say it"], lines:[
     ["Los partidos políticos tienen que funcionar de forma democrática.","Political parties must work democratically."],
     ["La ley regula la separación y el divorcio.","The law regulates separation and divorce."],
     ["La sanidad gratuita no es solo para las personas mayores.","Free healthcare is not only for older people."],
     ["Todos tenemos derecho a un medio ambiente adecuado y el deber de cuidarlo.","We all have the right to a suitable environment and the duty to look after it."]]}
  ],
  quiz:[
   {q:["Escucha y elige","Listen and choose"], say:"Los hombres y las mujeres tienen los mismos derechos", o:[["Los hombres y las mujeres tienen los mismos derechos.","Men and women have the same rights."],["Los hombres tienen más derechos que las mujeres.","Men have more rights than women."],["Los hombres y las mujeres tienen los mismos trabajos.","Men and women have the same jobs."]], w:["La ley prohíbe la discriminación.","The law bans discrimination."]},
   {q:["Escucha y elige","Listen and choose"], say:"La enseñanza básica es gratuita", o:[["La enseñanza básica es gratuita.","Basic education is free."],["La enseñanza básica es privada.","Basic education is private."],["La ensalada básica es gratuita.","The basic salad is free."]], w:["Además, es obligatoria.","It is also compulsory."]},
   {q:["¿Hasta qué edad dura la educación primaria?","Until what age does primary education last?"], o:[["Hasta los 12 años.","Until 12."],["Hasta los 18 años.","Until 18."],["Hasta los 9 años.","Until 9."]], w:["La primaria va de los 6 a los 12 años, y es gratuita y obligatoria.","Primary school goes from 6 to 12, and it is free and compulsory."]},
   {q:["Solo los mayores de 65 años tienen sanidad gratis. ¿Verdadero o falso?","Only people over 65 have free healthcare. True or false?"], o:[["Falso","False"],["Verdadero","True"]], w:["La atención sanitaria pública es gratuita.","Public healthcare is free."]},
   {q:["Si estás en el paro, sigues en la Seguridad Social pública. ¿Verdadero o falso?","If you are unemployed, you stay in public Social Security. True or false?"], o:[["Verdadero","True"],["Falso","False"]], w:["Todos los ciudadanos tienen acceso a la Seguridad Social pública.","All citizens have access to public Social Security."]},
   {q:["Un juez te pide ayuda en un caso. ¿Qué haces?","A judge asks you for help in a case. What do you do?"], o:[["Colaboro con el juez.","I cooperate with the judge."],["No contesto.","I don't answer."],["Pido permiso al Gobierno.","I ask the Government for permission."]], w:["Los ciudadanos deben colaborar con los jueces si se lo piden.","Citizens must cooperate with judges if they ask them."]},
   {q:["El Gobierno dice a los jueces cómo tienen que juzgar. ¿Verdadero o falso?","The Government tells judges how they must judge. True or false?"], o:[["Falso","False"],["Verdadero","True"]], w:["Los jueces no reciben órdenes del Gobierno.","Judges don't take orders from the Government."]},
   {q:["¿Qué tienes que hacer si hay una catástrofe en tu ciudad?","What do you have to do if there is a disaster in your town?"], o:[["Ayudar: es un deber.","Help: it is a duty."],["Nada: no es mi problema.","Nothing: it's not my problem."],["Irme de vacaciones.","Go on holiday."]], w:["Los españoles deben ayudar en los casos de catástrofe o calamidad pública.","Spaniards must help in cases of disaster or public emergency."]},
   {q:["El medio ambiente es…","The environment is…"], o:[["un derecho y también un deber: hay que cuidarlo.","a right and also a duty: we must look after it."],["solo del Estado.","only the State's."],["solo para los turistas.","only for tourists."]], w:["Todos podemos disfrutarlo y todos debemos conservarlo.","We can all enjoy it and we must all preserve it."]},
   {q:["La Constitución habla del derecho a una vivienda digna. ¿Verdadero o falso?","The Constitution speaks of the right to decent housing. True or false?"], o:[["Verdadero","True"],["Falso","False"]], w:["La Constitución reconoce el derecho de los españoles a una vivienda digna.","The Constitution recognises Spaniards' right to decent housing."]},
   {q:["¿Cómo tiene que funcionar un partido político?","How must a political party work?"], o:[["De forma democrática.","Democratically."],["En secreto.","In secret."],["Con un jefe para siempre.","With a leader for life."]], w:["Lo dice la Constitución.","The Constitution says so."]}
  ],
  practice:[["Haz en el manual las preguntas 2002, 2004, 2007-2008, 2014, 2017-2020, 2022-2023, 2028-2032, 2034-2035.","Do the questions 2002, 2004, 2007-2008, 2014, 2017-2020, 2022-2023, 2028-2032, 2034-2035 in the manual."],["En pareja: di dos deberes y dos derechos sociales. Tu compañero da un ejemplo de cada uno.","In pairs: say two duties and two social rights. Your partner gives an example of each one."]]
},
{ id:"cc7", c:"esp", b:"CC", ic:"🗺️", t:["El territorio: comunidades y capitales","The territory: communities and capitals"],
  goal:["Saber dónde están las comunidades autónomas, sus capitales y algunas provincias.","Know where the autonomous communities, their capitals and some provinces are."],
  banco:[3001,3002,3006,3007,3008,3009,3012,3013,3015,3018,3019,3024],
  learn:[
   {h:["España por dentro","Spain inside"], pics:[["🗺️","17 comunidades y 2 ciudades autónomas","17 communities and 2 autonomous cities"],["🌍","Ceuta y Melilla: en el norte de África","Ceuta and Melilla: in North Africa"],["🏝️","Canarias: dos capitales, Las Palmas de Gran Canaria y Santa Cruz de Tenerife","the Canary Islands: two capitals, Las Palmas de Gran Canaria and Santa Cruz de Tenerife"]]},
   {h:["Comunidades y capitales","Communities and capitals"], pics:[["💃","Andalucía: capital Sevilla","Andalusia: capital Seville"],["🐚","Galicia: capital Santiago de Compostela","Galicia: capital Santiago de Compostela"],["🌊","Comunidad Valenciana: capital Valencia","Valencian Community: capital Valencia"],["🐑","Extremadura: capital Mérida","Extremadura: capital Mérida"],["🌻","Castilla-La Mancha: Guadalajara y Cuenca","Castilla-La Mancha: Guadalajara and Cuenca"],["🏰","Castilla y León: por ejemplo, Burgos","Castilla y León: for example, Burgos"],["⛰️","Aragón: por ejemplo, Huesca","Aragon: for example, Huesca"],["🏛️","País Vasco: las instituciones, en Vitoria-Gasteiz","Basque Country: the institutions, in Vitoria-Gasteiz"]]},
   {h:["Diálogo: delante del mapa","Dialogue: in front of the map"], dlg:[
     ["Karim","Elena, ¿cuál es la capital de Canarias? ¿Las Palmas?","Elena, what's the capital of the Canary Islands? Las Palmas?"],
     ["Elena","Canarias tiene la capitalidad compartida: Las Palmas de Gran Canaria y Santa Cruz de Tenerife.","The Canary Islands share the capital: Las Palmas de Gran Canaria and Santa Cruz de Tenerife."],
     ["Karim","¿Y cuántas provincias hay en Canarias?","And how many provinces are there in the Canary Islands?"],
     ["Elena","Dos: Las Palmas y Santa Cruz de Tenerife.","Two: Las Palmas and Santa Cruz de Tenerife."],
     ["Karim","Mi primo vive en Mérida. ¿Eso es Andalucía?","My cousin lives in Mérida. Is that Andalusia?"],
     ["Elena","No, Mérida es la capital de Extremadura. La capital de Andalucía es Sevilla.","No, Mérida is the capital of Extremadura. The capital of Andalusia is Seville."],
     ["Karim","¿Y Castilla y León? ¿Cuál es su capital?","And Castilla y León? What is its capital?"],
     ["Elena","No tiene capital oficial. Sus instituciones están en Valladolid.","It has no official capital. Its institutions are in Valladolid."]]},
   {h:["Así se dice","How to say it"], lines:[
     ["España se divide en comunidades autónomas y ciudades autónomas.","Spain is divided into autonomous communities and autonomous cities."],
     ["Las comunidades autónomas se dividen en provincias.","The autonomous communities are divided into provinces."],
     ["Almería está en Andalucía.","Almería is in Andalusia."],
     ["Cáceres y Badajoz son las provincias de Extremadura.","Cáceres and Badajoz are the provinces of Extremadura."]]}
  ],
  quiz:[
   {q:["Escucha y elige","Listen and choose"], say:"La capital de Galicia es Santiago de Compostela", o:[["La capital de Galicia es Santiago de Compostela.","The capital of Galicia is Santiago de Compostela."],["La capital de Galicia es Salamanca.","The capital of Galicia is Salamanca."],["La capital de Murcia es Santiago de Compostela.","The capital of Murcia is Santiago de Compostela."]], w:["Galicia tiene una lengua cooficial: el gallego.","Galicia has a co-official language: Galician."]},
   {q:["Escucha y elige","Listen and choose"], say:"Mérida es la capital de Extremadura", o:[["Mérida es la capital de Extremadura.","Mérida is the capital of Extremadura."],["Mérida es la capital de España.","Mérida is the capital of Spain."],["Madrid es la capital de Extremadura.","Madrid is the capital of Extremadura."]], w:["Las provincias de Extremadura son Cáceres y Badajoz.","The provinces of Extremadura are Cáceres and Badajoz."]},
   {q:["Las Palmas de Gran Canaria y Santa Cruz de Tenerife…","Las Palmas de Gran Canaria and Santa Cruz de Tenerife…"], o:[["comparten la capitalidad de Canarias.","share the capital status of the Canary Islands."],["son dos comunidades autónomas diferentes.","are two different autonomous communities."],["tienen cada una su propio presidente autonómico.","each have their own regional president."]], w:["Canarias tiene dos provincias: Las Palmas y Santa Cruz de Tenerife.","The Canary Islands have two provinces: Las Palmas and Santa Cruz de Tenerife."]},
   {q:["Ceuta y Melilla son…","Ceuta and Melilla are…"], o:[["ciudades autónomas en el norte de África.","autonomous cities in North Africa."],["dos islas del mar Mediterráneo, cerca de Mallorca.","two islands in the Mediterranean Sea, near Majorca."],["dos provincias de Andalucía en la costa de Cádiz.","two provinces of Andalusia on the coast of Cádiz."]], w:["España tiene 17 comunidades y 2 ciudades autónomas.","Spain has 17 communities and 2 autonomous cities."]},
   {q:["Sevilla es…","Seville is…"], o:[["la capital de Andalucía.","the capital of Andalusia."],["la capital de Extremadura.","the capital of Extremadura."],["la capital de Castilla-La Mancha.","the capital of Castilla-La Mancha."]], w:["Almería también está en Andalucía.","Almería is also in Andalusia."]},
   {q:["Valencia es la capital de…","Valencia is the capital of…"], o:[["la Comunidad Valenciana.","the Valencian Community."],["Cataluña, en la costa mediterránea.","Catalonia, on the Mediterranean coast."],["la Región de Murcia, en el sureste.","the Region of Murcia, in the south-east."]], w:["Valencia es la capital de la comunidad que lleva su nombre.","Valencia is the capital of the community that bears its name."]},
   {q:["Cáceres y Badajoz están en Andalucía. ¿Verdadero o falso?","Cáceres and Badajoz are in Andalusia. True or false?"], o:[["Falso","False"],["Verdadero","True"]], w:["Están en Extremadura.","They are in Extremadura."]},
   {q:["Burgos es una provincia de Castilla y León. ¿Verdadero o falso?","Burgos is a province of Castilla y León. True or false?"], o:[["Verdadero","True"],["Falso","False"]], w:["Castilla y León no tiene capital oficial; sus instituciones están en Valladolid.","Castilla y León has no official capital; its institutions are in Valladolid."]},
   {q:["Huesca está en…","Huesca is in…"], o:[["Aragón.","Aragon."],["Galicia.","Galicia."],["Canarias.","the Canary Islands."]], w:["Huesca es una provincia de Aragón.","Huesca is a province of Aragon."]},
   {q:["Guadalajara y Cuenca son provincias de…","Guadalajara and Cuenca are provinces of…"], o:[["Castilla-La Mancha.","Castilla-La Mancha."],["la Comunidad de Madrid.","the Community of Madrid."],["Castilla y León, en el norte.","Castile and León, in the north."]], w:["La capital de Castilla-La Mancha es Toledo.","The capital of Castilla-La Mancha is Toledo."]},
   {q:["¿Dónde están las instituciones del País Vasco?","Where are the institutions of the Basque Country?"], o:[["En Vitoria-Gasteiz.","In Vitoria-Gasteiz."],["En Santander.","In Santander."],["En Oviedo.","In Oviedo."]], w:["Vitoria-Gasteiz es la sede de las instituciones vascas.","Vitoria-Gasteiz is the seat of the Basque institutions."]}
  ],
  practice:[["Haz en el manual las preguntas 3001-3002, 3006-3009, 3012-3013, 3015, 3018-3019, 3024.","Do the questions 3001-3002, 3006-3009, 3012-3013, 3015, 3018-3019, 3024 in the manual."],["En pareja: con el mapa del manual, una persona dice una comunidad y la otra dice su capital.","In pairs: with the map in the manual, one person says a community and the other says its capital."]]
},
{ id:"cc8", c:"esp", b:"CC", ic:"⛰️", t:["Geografía: montañas, ríos, islas y climas","Geography: mountains, rivers, islands and climates"],
  goal:["Conocer el relieve, los ríos, los parques nacionales y los climas de España.","Learn about Spain's landscape, rivers, national parks and climates."],
  banco:[3003,3004,3005,3010,3011,3014,3016,3017,3020,3021,3022,3023],
  learn:[
   {h:["Montañas y ríos","Mountains and rivers"], pics:[["⛰️","España: uno de los países más montañosos de Europa","Spain: one of the most mountainous countries in Europe"],["🌾","la Meseta: una gran llanura en el centro","the Meseta: a large plain in the centre"],["🏔️","el Aneto: en los Pirineos","the Aneto: in the Pyrenees"],["🌋","el Teide, en Tenerife: la montaña más alta de España","the Teide, in Tenerife: the highest mountain in Spain"],["🌊","al Mediterráneo: el Ebro (el principal) y el Júcar","to the Mediterranean: the Ebro (the main one) and the Júcar"],["🐟","al Atlántico: el Guadalquivir, el Tajo y el Duero","to the Atlantic: the Guadalquivir, the Tagus and the Douro"]]},
   {h:["Islas, parques y climas","Islands, parks and climates"], pics:[["🏖️","las islas Baleares: en el Mediterráneo","the Balearic Islands: in the Mediterranean"],["☀️","Canarias: clima subtropical","the Canary Islands: subtropical climate"],["❄️","Madrid: inviernos fríos y veranos muy calurosos","Madrid: cold winters and very hot summers"],["🏞️","Ordesa: parque nacional de Aragón","Ordesa: national park in Aragon"],["🌲","Aigüestortes: parque nacional de Cataluña","Aigüestortes: national park in Catalonia"],["🦅","Monfragüe: parque nacional de Extremadura","Monfragüe: national park in Extremadura"]]},
   {h:["Diálogo: planes de viaje","Dialogue: travel plans"], dlg:[
     ["Hassan","Marta, este verano quiero conocer la Península. ¿Hace mucho calor en Madrid?","Marta, this summer I want to visit the mainland. Is it very hot in Madrid?"],
     ["Marta","Sí. Madrid tiene inviernos fríos y veranos muy calurosos: es el clima continental.","Yes. Madrid has cold winters and very hot summers: it's the continental climate."],
     ["Hassan","¡Aquí en Canarias es diferente!","Here in the Canary Islands it's different!"],
     ["Marta","Claro, Canarias tiene clima subtropical: temperaturas suaves todo el año.","Of course, the Canary Islands have a subtropical climate: mild temperatures all year."],
     ["Hassan","Me gusta la montaña. ¿Adónde voy?","I like the mountains. Where should I go?"],
     ["Marta","A los Pirineos, donde está el Aneto. O al parque nacional de Ordesa, en Aragón.","To the Pyrenees, where the Aneto is. Or to Ordesa National Park, in Aragon."],
     ["Hassan","¿Y para ver un río grande?","And to see a big river?"],
     ["Marta","El Ebro es el principal río que va al Mediterráneo. El Guadalquivir va al Atlántico.","The Ebro is the main river that flows into the Mediterranean. The Guadalquivir flows into the Atlantic."]]},
   {h:["Así se dice","How to say it"], lines:[
     ["La Meseta está en el centro de la península ibérica.","The Meseta is in the centre of the Iberian Peninsula."],
     ["El Júcar también desemboca en el Mediterráneo.","The Júcar also flows into the Mediterranean."],
     ["Las islas Canarias están en el océano Atlántico.","The Canary Islands are in the Atlantic Ocean."],
     ["España es uno de los países más montañosos de Europa.","Spain is one of the most mountainous countries in Europe."]]}
  ],
  quiz:[
   {q:["Escucha y elige","Listen and choose"], say:"El Ebro desemboca en el Mediterráneo", o:[["El Ebro desemboca en el Mediterráneo.","The Ebro flows into the Mediterranean."],["El Ebro desemboca en el Atlántico.","The Ebro flows into the Atlantic."],["El Ebro nace en el Mediterráneo.","The Ebro rises in the Mediterranean."]], w:["Es el principal río que va al Mediterráneo.","It is the main river that goes to the Mediterranean."]},
   {q:["Escucha y elige","Listen and choose"], say:"Canarias tiene clima subtropical", o:[["Canarias tiene clima subtropical.","The Canary Islands have a subtropical climate."],["Canarias tiene clima continental.","The Canary Islands have a continental climate."],["Cantabria tiene clima subtropical.","Cantabria has a subtropical climate."]], w:["Temperaturas suaves todo el año.","Mild temperatures all year."]},
   {q:["El Aneto es…","The Aneto is…"], o:[["un monte de los Pirineos.","a mountain in the Pyrenees."],["un río largo que pasa por Andalucía.","a long river that flows through Andalusia."],["un volcán de la isla de Lanzarote.","a volcano on the island of Lanzarote."]], w:["La montaña más alta de España es el Teide, en Tenerife.","The highest mountain in Spain is the Teide, in Tenerife."]},
   {q:["La Meseta es…","The Meseta is…"], o:[["una gran llanura en el centro de la Península.","a large plain in the centre of the Peninsula."],["una cadena de montañas altas en el norte de España.","a range of high mountains in the north of Spain."],["una isla grande del Mediterráneo, al lado de Mallorca.","a large Mediterranean island, next to Majorca."]], w:["Ocupa el centro de la península ibérica.","It covers the centre of the Iberian Peninsula."]},
   {q:["El Guadalquivir desemboca en el Mediterráneo. ¿Verdadero o falso?","The Guadalquivir flows into the Mediterranean. True or false?"], o:[["Falso","False"],["Verdadero","True"]], w:["El Guadalquivir desemboca en el océano Atlántico.","The Guadalquivir flows into the Atlantic Ocean."]},
   {q:["Las islas Baleares están en el mar Mediterráneo. ¿Verdadero o falso?","The Balearic Islands are in the Mediterranean Sea. True or false?"], o:[["Verdadero","True"],["Falso","False"]], w:["Las Canarias, en cambio, están en el océano Atlántico.","The Canary Islands, however, are in the Atlantic Ocean."]},
   {q:["En Madrid, el clima tiene…","In Madrid, the climate has…"], o:[["inviernos fríos y veranos muy calurosos.","cold winters and very hot summers."],["temperaturas suaves todo el año.","mild temperatures all year."],["lluvia todos los días.","rain every day."]], w:["Es el clima continental, el del centro de la Península.","It is the continental climate, the one in the centre of the Peninsula."]},
   {q:["¿Qué parque nacional está en Extremadura?","Which national park is in Extremadura?"], o:[["Monfragüe.","Monfragüe."],["Ordesa.","Ordesa."],["Aigüestortes.","Aigüestortes."]], w:["Ordesa está en Aragón, y Aigüestortes, en Cataluña.","Ordesa is in Aragon, and Aigüestortes, in Catalonia."]},
   {q:["Comparada con otros países de Europa, España tiene…","Compared with other European countries, Spain has…"], o:[["muchas montañas.","a lot of mountains."],["muy pocas montañas.","very few mountains."],["solo llanuras.","only plains."]], w:["España es uno de los países más montañosos de Europa.","Spain is one of the most mountainous countries in Europe."]},
   {q:["El Júcar…","The Júcar…"], o:[["desemboca en el mar Mediterráneo.","flows into the Mediterranean Sea."],["desemboca en el océano Atlántico, en Portugal.","flows into the Atlantic Ocean, in Portugal."],["es la montaña más alta de la península Ibérica.","is the highest mountain in the Iberian Peninsula."]], w:["El principal río que va al Mediterráneo es el Ebro.","The main river that goes to the Mediterranean is the Ebro."]},
   {q:["La montaña más alta de España es…","The highest mountain in Spain is…"], o:[["el Teide, en Tenerife.","the Teide, in Tenerife."],["el Aneto, en los Pirineos.","the Aneto, in the Pyrenees."],["el Mulhacén, en Sierra Nevada.","the Mulhacén, in Sierra Nevada."]], w:["El Teide es un volcán.","The Teide is a volcano."]}
  ],
  practice:[["Haz en el manual las preguntas 3003-3005, 3010-3011, 3014, 3016-3017, 3020-3023.","Do the questions 3003-3005, 3010-3011, 3014, 3016-3017, 3020-3023 in the manual."],["En pareja: con el mapa de ríos del manual, di a qué mar va cada río.","In pairs: with the rivers map in the manual, say which sea each river flows into."]]
},
{ id:"cc9", c:"esp", b:"CC", ic:"🏰", t:["Historia, monumentos, fiestas y música","History, monuments, festivals and music"],
  goal:["Conocer momentos de la historia, monumentos, fiestas y música de España.","Learn about moments in history, monuments, festivals and music of Spain."],
  banco:[4005,4006,4007,4010,4011,4015,4016,4017,4018,4019,4022,4024,4026,4028,4029,4030,4031],
  learn:[
   {h:["Historia y monumentos","History and monuments"], pics:[["🤝","la España medieval: cristianos, judíos y musulmanes","medieval Spain: Christians, Jews and Muslims"],["🔭","Córdoba en Al-Ándalus: medicina y astronomía","Córdoba in Al-Andalus: medicine and astronomy"],["🕌","la Mezquita de Córdoba: Patrimonio de la Humanidad","the Mosque of Córdoba: World Heritage"],["🏰","la Alhambra, en Granada","the Alhambra, in Granada"],["👩‍⚖️","Clara Campoamor: defensora de los derechos de la mujer","Clara Campoamor: defender of women's rights"],["🖼️","el Guernica de Picasso: en el Museo Reina Sofía","Picasso's Guernica: at the Reina Sofía Museum"],["🏙️","el Museo Guggenheim, en Bilbao","the Guggenheim Museum, in Bilbao"]]},
   {h:["Música y fiestas","Music and festivals"], pics:[["🎸","el flamenco: la guitarra","flamenco: the guitar"],["🎼","Manuel de Falla: El amor brujo","Manuel de Falla: El amor brujo"],["💃","la jota: en casi toda España","the jota: in almost all of Spain"],["🔥","Noche de San Juan: hogueras","Saint John's Night: bonfires"],["🍇","31 de diciembre: las 12 uvas","31 December: the 12 grapes"],["🐂","los Sanfermines, en Pamplona: 7 de julio","San Fermín, in Pamplona: 7 July"],["📜","6 de diciembre: Día de la Constitución","6 December: Constitution Day"]]},
   {h:["Diálogo: las fiestas del año","Dialogue: the year's festivals"], dlg:[
     ["Malik","Carmen, ¿qué se celebra el 24 de diciembre?","Carmen, what is celebrated on 24 December?"],
     ["Carmen","La Nochebuena: se cena en familia. En Navidad también se cantan villancicos.","Christmas Eve: people have dinner with the family. At Christmas people also sing carols."],
     ["Malik","¿Y el 31?","And the 31st?"],
     ["Carmen","Es la Nochevieja: para recibir el año nuevo, tomamos 12 uvas.","It's New Year's Eve: to welcome the new year, we eat 12 grapes."],
     ["Malik","En junio vi hogueras en la playa.","In June I saw bonfires on the beach."],
     ["Carmen","Era la Noche de San Juan: lo típico es encender hogueras.","It was Saint John's Night: the typical thing is to light bonfires."],
     ["Malik","¿Y qué fiesta hay en Pamplona?","And what festival is there in Pamplona?"],
     ["Carmen","Los Sanfermines. El día de San Fermín es el 7 de julio.","San Fermín. Saint Fermín's day is 7 July."]]},
   {h:["Así se dice","How to say it"], lines:[
     ["La Alhambra y la Mezquita de Córdoba son Patrimonio de la Humanidad.","The Alhambra and the Mosque of Córdoba are World Heritage sites."],
     ["Paco de Lucía fue un famoso guitarrista de flamenco.","Paco de Lucía was a famous flamenco guitarist."],
     ["El 6 de diciembre es el Día de la Constitución.","6 December is Constitution Day."]]}
  ],
  quiz:[
   {q:["Escucha y elige","Listen and choose"], say:"Encendemos hogueras en la Noche de San Juan", o:[["Encendemos hogueras en la Noche de San Juan.","We light bonfires on Saint John's Night."],["Encendemos las luces en la Noche de San Juan.","We turn on the lights on Saint John's Night."],["Encendemos hogueras en Nochevieja.","We light bonfires on New Year's Eve."]], w:["Es una tradición de la Noche de San Juan.","It is a Saint John's Night tradition."]},
   {q:["Escucha y elige","Listen and choose"], say:"La Alhambra está en Granada", o:[["La Alhambra está en Granada.","The Alhambra is in Granada."],["La Alhambra está en Granadilla.","The Alhambra is in Granadilla."],["La Almudena está en Granada.","The Almudena is in Granada."]], w:["La Alhambra es Patrimonio de la Humanidad.","The Alhambra is a World Heritage site."]},
   {q:["¿Qué día es la Nochebuena?","What day is Christmas Eve?"], o:[["El 24 de diciembre.","24 December."],["El 6 de enero.","6 January."],["El 31 de diciembre.","31 December."]], w:["En Navidad se cantan villancicos.","At Christmas people sing carols."]},
   {q:["Es medianoche del 31 de diciembre. ¿Qué comes?","It's midnight on 31 December. What do you eat?"], o:[["Doce uvas, para recibir el año nuevo.","Twelve grapes, to welcome the new year."],["Doce castañas asadas, para recibir el año nuevo.","Twelve roasted chestnuts, to welcome the new year."],["Nada: es costumbre no comer hasta el día siguiente.","Nothing: it's the custom not to eat until the next day."]], w:["La noche del 31 de diciembre se llama Nochevieja.","The night of 31 December is called New Year's Eve."]},
   {q:["En la España medieval convivieron cristianos, judíos y musulmanes. ¿Verdadero o falso?","In medieval Spain, Christians, Jews and Muslims lived together. True or false?"], o:[["Verdadero","True"],["Falso","False"]], w:["En Al-Ándalus, Córdoba fue un centro de ciencia: medicina y astronomía.","In Al-Andalus, Córdoba was a centre of science: medicine and astronomy."]},
   {q:["¿Qué hizo Clara Campoamor?","What did Clara Campoamor do?"], o:[["Defendió los derechos de la mujer.","She defended women's rights."],["Fue la primera presidenta del Gobierno de España.","She was the first woman Prime Minister of Spain."],["Pintó cuadros que están en el Museo del Prado.","She painted pictures that are in the Prado Museum."]], w:["El Guernica es de Picasso.","Guernica is by Picasso."]},
   {q:["Quieres ver el Guernica de Picasso. ¿Adónde vas?","You want to see Picasso's Guernica. Where do you go?"], o:[["Al Museo Reina Sofía, en Madrid.","To the Reina Sofía Museum, in Madrid."],["Al Museo del Prado, también en Madrid.","To the Prado Museum, also in Madrid."],["Al Museo Guggenheim, en Bilbao.","To the Guggenheim Museum, in Bilbao."]], w:["El Museo Guggenheim está en Bilbao.","The Guggenheim Museum is in Bilbao."]},
   {q:["Paco de Lucía tocaba…","Paco de Lucía played…"], o:[["la guitarra flamenca.","the flamenco guitar."],["el violín.","the violin."],["el tambor.","the drum."]], w:["La guitarra es el instrumento más típico del flamenco.","The guitar is the most typical flamenco instrument."]},
   {q:["Manuel de Falla fue…","Manuel de Falla was…"], o:[["un músico: compuso El amor brujo.","a musician: he composed El amor brujo."],["un pintor: pintó Las meninas en el siglo XVII.","a painter: he painted Las meninas in the 17th century."],["un escritor: escribió La casa de Bernarda Alba.","a writer: he wrote La casa de Bernarda Alba."]], w:["El amor brujo es una de sus obras más conocidas.","El amor brujo is one of his best-known works."]},
   {q:["El 6 de diciembre celebramos el Día de la Constitución. ¿Verdadero o falso?","On 6 December we celebrate Constitution Day. True or false?"], o:[["Verdadero","True"],["Falso","False"]], w:["El 6 de diciembre de 1978 se aprobó la Constitución en referéndum.","On 6 December 1978 the Constitution was approved in a referendum."]},
   {q:["La jota es…","The jota is…"], o:[["un cante y un baile de casi toda España.","a song and dance found in almost all of Spain."],["una fiesta de Pamplona.","a festival in Pamplona."],["un museo.","a museum."]], w:["La fiesta de Pamplona son los Sanfermines.","Pamplona's festival is San Fermín."]},
   {q:["Los Sanfermines se celebran en…","San Fermín is celebrated in…"], o:[["Pamplona.","Pamplona."],["Sevilla.","Seville."],["Valencia.","Valencia."]], w:["El día de San Fermín es el 7 de julio.","Saint Fermín's day is 7 July."]}
  ],
  practice:[["Haz en el manual las preguntas 4005-4007, 4010-4011, 4015-4019, 4022, 4024, 4026, 4028-4031.","Do the questions 4005-4007, 4010-4011, 4015-4019, 4022, 4024, 4026, 4028-4031 in the manual."],["En pareja: cuenta una fiesta de España y una fiesta de tu país. ¿Qué se hace?","In pairs: talk about a festival in Spain and a festival in your country. What do people do?"]]
},
{ id:"cc10", c:"esp", b:"CC", ic:"📚", t:["Literatura, cine, ciencia, premios y deporte","Literature, cinema, science, awards and sport"],
  goal:["Conocer a escritores, artistas, científicas y deportistas, y los grandes premios de España.","Get to know writers, artists, scientists and athletes, and Spain's big awards."],
  banco:[4001,4002,4003,4004,4008,4009,4012,4013,4014,4020,4021,4023,4025,4027,4032,4033,4034,4035,4036],
  learn:[
   {h:["Libros y arte","Books and art"], pics:[["📖","el Quijote: don Quijote y Sancho Panza","Don Quixote: Don Quixote and Sancho Panza"],["🎭","Federico García Lorca: La casa de Bernarda Alba","Federico García Lorca: The House of Bernarda Alba"],["📕","Carmen Laforet: Nada, sobre la posguerra","Carmen Laforet: Nada, about the post-war years"],["📚","Irene Vallejo: El infinito en un junco","Irene Vallejo: El infinito en un junco"],["✒️","Mercè Rodoreda: escribió en catalán","Mercè Rodoreda: she wrote in Catalan"],["🏅","Vicente Aleixandre: Premio Nobel de Literatura","Vicente Aleixandre: Nobel Prize in Literature"],["🎬","Pilar Miró e Isabel Coixet: directoras de cine","Pilar Miró and Isabel Coixet: film directors"],["🎨","Maruja Mallo: pintó La verbena","Maruja Mallo: she painted La verbena"]]},
   {h:["Ciencia, música y deporte","Science, music and sport"], pics:[["🧬","Margarita Salas: científica","Margarita Salas: scientist"],["🔬","el CSIC: la mayor institución pública de investigación","the CSIC: the largest public research institution"],["🎤","Rosalía: una cantante muy famosa hoy","Rosalía: a very famous singer today"],["⚽","el fútbol: la Liga y la Copa del Rey","football: La Liga and the King's Cup"],["🎾","Carlos Alcaraz: tenista","Carlos Alcaraz: tennis player"],["🏊","Teresa Perales y Daniel Molina: campeones paraolímpicos","Teresa Perales and Daniel Molina: Paralympic champions"]]},
   {h:["Diálogo: viendo la tele","Dialogue: watching TV"], dlg:[
     ["Aziz","Inma, en la tele hablan de los Premios Goya. ¿Qué son?","Inma, on TV they're talking about the Goya Awards. What are they?"],
     ["Inma","Son los premios del cine: a los mejores profesionales del cine.","They are the film awards: for the best film professionals."],
     ["Aziz","¿Y el Premio Cervantes?","And the Cervantes Prize?"],
     ["Inma","Ese es para escritores.","That one is for writers."],
     ["Aziz","¿Y los Premios Princesa de Asturias?","And the Princess of Asturias Awards?"],
     ["Inma","Premian trabajos de ciencia, de cultura y de humanidades.","They reward work in science, culture and the humanities."],
     ["Aziz","Yo prefiero el deporte. ¿Qué es lo más popular aquí?","I prefer sport. What's the most popular here?"],
     ["Inma","El fútbol, sin duda. Pero también hay grandes tenistas, como Carlos Alcaraz.","Football, no doubt. But there are also great tennis players, like Carlos Alcaraz."]]},
   {h:["Así se dice","How to say it"], lines:[
     ["El Premio Cervantes se da a escritores.","The Cervantes Prize is given to writers."],
     ["Los Premios Goya son los premios del cine español.","The Goya Awards are the awards of Spanish cinema."],
     ["Margarita Salas es conocida por sus investigaciones.","Margarita Salas is known for her research."],
     ["Pilar Miró ayudó a modernizar el cine español.","Pilar Miró helped modernise Spanish cinema."]]}
  ],
  quiz:[
   {q:["Escucha y elige","Listen and choose"], say:"Sancho Panza acompaña a don Quijote", o:[["Sancho Panza acompaña a don Quijote.","Sancho Panza goes with Don Quixote."],["Sancho Panza abandona a don Quijote.","Sancho Panza abandons Don Quixote."],["Sancho Panza acompaña a don Pedro.","Sancho Panza goes with Don Pedro."]], w:["Son los dos personajes principales del Quijote.","They are the two main characters of Don Quixote."]},
   {q:["Escucha y elige","Listen and choose"], say:"Carlos Alcaraz juega al tenis", o:[["Carlos Alcaraz juega al tenis.","Carlos Alcaraz plays tennis."],["Carlos Alcaraz juega al fútbol.","Carlos Alcaraz plays football."],["Carlos Alcaraz juega al ajedrez.","Carlos Alcaraz plays chess."]], w:["El deporte más popular de España es el fútbol.","The most popular sport in Spain is football."]},
   {q:["Federico García Lorca escribió…","Federico García Lorca wrote…"], o:[["La casa de Bernarda Alba.","The House of Bernarda Alba."],["La plaça del Diamant, en catalán.","La plaça del Diamant, in Catalan."],["Nada, una novela de la posguerra.","Nada, a post-war novel."]], w:["Nada es una novela de Carmen Laforet.","Nada is a novel by Carmen Laforet."]},
   {q:["Carmen Laforet escribió Nada. ¿De qué trata?","Carmen Laforet wrote Nada. What is it about?"], o:[["De la posguerra española.","The Spanish post-war years."],["De la vida de un caballero, don Quijote.","About the life of a knight, Don Quixote."],["De la historia de los libros en el mundo antiguo.","About the history of books in the ancient world."]], w:["Es una novela muy conocida de la literatura española.","It is a very well-known novel of Spanish literature."]},
   {q:["Isabel Coixet y Pilar Miró son dos…","Isabel Coixet and Pilar Miró are two…"], o:[["directoras de cine.","film directors."],["científicas del CSIC.","CSIC scientists."],["cantantes de flamenco muy famosas.","very famous flamenco singers."]], w:["Pilar Miró ayudó a modernizar el cine español.","Pilar Miró helped modernise Spanish cinema."]},
   {q:["¿Qué hace el CSIC?","What does the CSIC do?"], o:[["Investigación científica.","Scientific research."],["Los diccionarios y la gramática del español.","The dictionaries and grammar of Spanish."],["Las películas que compiten en los Premios Goya.","The films that compete in the Goya Awards."]], w:["Es la mayor institución pública de investigación en España.","It is the largest public research institution in Spain."]},
   {q:["Vicente Aleixandre ganó el Premio Nobel de Literatura. ¿Verdadero o falso?","Vicente Aleixandre won the Nobel Prize in Literature. True or false?"], o:[["Verdadero","True"],["Falso","False"]], w:["Fue un gran poeta español.","He was a great Spanish poet."]},
   {q:["Los Premios Goya son para escritores. ¿Verdadero o falso?","The Goya Awards are for writers. True or false?"], o:[["Falso","False"],["Verdadero","True"]], w:["Los Goya son para el cine; el Premio Cervantes es para escritores.","The Goyas are for cinema; the Cervantes Prize is for writers."]},
   {q:["Mercè Rodoreda escribió sus novelas…","Mercè Rodoreda wrote her novels…"], o:[["en catalán.","in Catalan."],["en euskera.","in Basque."],["en gallego.","in Galician."]], w:["El catalán es una de las lenguas oficiales de España.","Catalan is one of the official languages of Spain."]},
   {q:["Maruja Mallo fue…","Maruja Mallo was…"], o:[["una pintora: hizo La verbena.","a painter: she made La verbena."],["una escritora: escribió La plaça del Diamant.","a writer: she wrote La plaça del Diamant."],["una directora de cine: ganó un Premio Goya.","a film director: she won a Goya Award."]], w:["La verbena es uno de sus cuadros.","La verbena is one of her paintings."]},
   {q:["La Liga es una competición de…","La Liga is a competition of…"], o:[["fútbol.","football."],["ciclismo.","cycling."],["golf.","golf."]], w:["La Copa del Rey también es de fútbol.","The King's Cup is also football."]},
   {q:["¿Qué deportistas españoles son campeones paraolímpicos?","Which Spanish athletes are Paralympic champions?"], o:[["Teresa Perales y Daniel Molina.","Teresa Perales and Daniel Molina."],["Isabel Coixet y Pilar Miró, directoras de cine.","Isabel Coixet and Pilar Miró, film directors."],["Clara Campoamor y Carmen Laforet.","Clara Campoamor and Carmen Laforet."]], w:["Rosalía es cantante, y Pilar Miró fue directora de cine.","Rosalía is a singer, and Pilar Miró was a film director."]}
  ],
  practice:[["Haz en el manual las preguntas 4001-4004, 4008-4009, 4012-4014, 4020-4021, 4023, 4025, 4027, 4032-4036.","Do the questions 4001-4004, 4008-4009, 4012-4014, 4020-4021, 4023, 4025, 4027, 4032-4036 in the manual."],["En pareja: elige a una persona de la lección y explica a tu compañero quién es.","In pairs: choose a person from the lesson and explain to your partner who they are."]]
},
{ id:"cc11", c:"esp", b:"CC", ic:"📄", t:["Documentos, trámites y servicios","Documents, procedures and services"],
  goal:["Saber qué documento pides, dónde se hace cada trámite y qué servicio usas.","Know which document you ask for, where each procedure is done and which service you use."],
  banco:[5001,5002,5003,5004,5005,5006,5007,5008,5010,5013,5015,5016,5017,5018,5021,5025,5028,5029,5031,5035,5039,5040,5049,5050,5052,5053,5054,5055,5058,5059,5060,5064,5066,5067,5068,5069,5070,5071,5072,5073,5078,5082],
  learn:[
   {h:["Documentos","Documents"], pics:[["🪪","la TIE: Tarjeta de Identidad de Extranjero, para residir legalmente","the TIE: Foreigner Identity Card, to reside legally"],["🏠","el certificado de empadronamiento: dice dónde vives","the registration certificate: it says where you live"],["🛂","el pasaporte: se hace en una comisaría de policía","the passport: it is done at a police station"],["🏥","la tarjeta sanitaria: se pide en el centro de salud","the health card: you ask for it at the health centre"],["🔢","el número de la Seguridad Social: con tu primer empleo","the Social Security number: with your first job"],["📄","el informe de vida laboral: tus años de cotización","the employment history report: your years of contributions"],["👨‍👩‍👧","el registro electrónico individual: sustituye al libro de familia","the individual electronic record: it replaces the family book"]]},
   {h:["Servicios y transporte","Services and transport"], pics:[["🚨","112: el teléfono para cualquier emergencia","112: the number for any emergency"],["💜","016: víctimas de violencia de género, gratuito, 24 horas","016: victims of gender violence, free, 24 hours"],["💊","la farmacia: medicinas con receta","the pharmacy: prescription medicines"],["✉️","correos: cartas y paquetes","the post office: letters and parcels"],["🚗","el carné de conducir: desde los 18 años, en la DGT","the driving licence: from age 18, at the DGT"],["🚕","el taxi: luz verde, libre","the taxi: green light, free"],["🚆","los trenes: larga distancia, media distancia y cercanías","trains: long distance, medium distance and commuter"]]},
   {h:["Diálogo: mi primer trabajo","Dialogue: my first job"], dlg:[
     ["Yusuf","Lucía, voy a trabajar por primera vez. ¿Qué número me dan?","Lucía, I'm going to work for the first time. What number do they give me?"],
     ["Lucía","El número de la Seguridad Social. Lo recibes con tu primer empleo.","The Social Security number. You get it with your first job."],
     ["Yusuf","¿Y para ir al médico de familia?","And to go to the family doctor?"],
     ["Lucía","Necesitas la tarjeta sanitaria. Se pide en el centro de salud.","You need the health card. You ask for it at the health centre."],
     ["Yusuf","El médico me da una receta. ¿Dónde compro la medicina?","The doctor gives me a prescription. Where do I buy the medicine?"],
     ["Lucía","En la farmacia.","At the pharmacy."],
     ["Yusuf","¿Y en una emergencia?","And in an emergency?"],
     ["Lucía","Llama al 112: es el número único para cualquier emergencia.","Call 112: it's the single number for any emergency."]]},
   {h:["Así se dice","How to say it"], lines:[
     ["Para residir legalmente en España, los extranjeros solicitan la TIE.","To reside legally in Spain, foreigners apply for the TIE."],
     ["El libro de familia se tramita en el Registro Civil.","The family book is processed at the Civil Registry."],
     ["En autopista, la velocidad máxima es de 120 km/h.","On the motorway, the speed limit is 120 km/h."]]}
  ],
  quiz:[
   {q:["Escucha y elige","Listen and choose"], say:"Llama al 112 si hay una emergencia", o:[["Llama al 112 si hay una emergencia.","Call 112 if there is an emergency."],["Llama al 012 si hay una emergencia.","Call 012 if there is an emergency."],["Llama al 112 si hay una reunión.","Call 112 if there is a meeting."]], w:["El 112 es el número único para cualquier emergencia.","112 is the single number for any emergency."]},
   {q:["Escucha y elige","Listen and choose"], say:"Voy al centro de salud a ver al médico de familia", o:[["Voy al centro de salud a ver al médico de familia.","I'm going to the health centre to see the family doctor."],["Voy al centro comercial a ver al médico de familia.","I'm going to the shopping centre to see the family doctor."],["Voy al centro de salud a ver a mi familia.","I'm going to the health centre to see my family."]], w:["En el centro de salud también está el pediatra.","The paediatrician is also at the health centre."]},
   {q:["Necesitas un papel que diga dónde vives. ¿Cuál pides?","You need a paper that says where you live. Which one do you ask for?"], o:[["El certificado de empadronamiento.","The registration certificate."],["El pasaporte.","The passport."],["La tarjeta sanitaria.","The health card."]], w:["El certificado de empadronamiento certifica tu lugar de residencia.","The registration certificate certifies your place of residence."]},
   {q:["Tienes 17 años. ¿Puedes conducir un coche en España?","You are 17. Can you drive a car in Spain?"], o:[["No: hay que tener 18 años.","No: you have to be 18."],["Sí, con un adulto al lado.","Yes, with an adult beside you."],["Sí, si el coche es pequeño.","Yes, if the car is small."]], w:["El carné de conducir se hace en la DGT: con un examen teórico y otro práctico.","The driving licence is done at the DGT: with a theory exam and a practical one."]},
   {q:["En un coche, el cinturón de seguridad solo es obligatorio delante. ¿Verdadero o falso?","In a car, the seat belt is only compulsory in the front. True or false?"], o:[["Falso","False"],["Verdadero","True"]], w:["Es obligatorio en todos los asientos.","It is compulsory in all seats."]},
   {q:["Vas por la autopista. ¿A qué velocidad máxima puedes ir?","You are on the motorway. What is the top speed you can go?"], o:[["A 120 km/h.","At 120 km/h."],["A 200 km/h.","At 200 km/h."],["A 60 km/h.","At 60 km/h."]], w:["Y el coche tiene que tener seguro: es obligatorio.","And the car must have insurance: it is compulsory."]},
   {q:["Un taxi lleva una luz verde encendida. ¿Qué significa?","A taxi has a green light on. What does it mean?"], o:[["Que está libre.","That it is free."],["Que está ocupado.","That it is taken."],["Que no funciona.","That it doesn't work."]], w:["En el transporte público, cedemos el asiento a las personas con movilidad reducida.","On public transport, we give up our seat to people with reduced mobility."]},
   {q:["El médico te da una receta. ¿Dónde compras la medicina?","The doctor gives you a prescription. Where do you buy the medicine?"], o:[["En la farmacia.","At the pharmacy."],["En correos.","At the post office."],["En el ayuntamiento.","At the town hall."]], w:["En correos se envían cartas y paquetes.","Letters and parcels are sent at the post office."]},
   {q:["El 016 atiende a las víctimas de violencia de género. ¿Verdadero o falso?","016 helps victims of gender violence. True or false?"], o:[["Verdadero","True"],["Falso","False"]], w:["Es gratuito y atiende las 24 horas del día.","It is free and answers 24 hours a day."]},
   {q:["Tu perro necesita…","Your dog needs…"], o:[["un microchip y sus vacunas.","a microchip and its vaccines."],["un pasaporte.","a passport."],["una tarjeta sanitaria.","a health card."]], w:["Los perros se registran en el ayuntamiento.","Dogs are registered at the town hall."]},
   {q:["El IVA es un impuesto…","VAT is a tax that is…"], o:[["indirecto.","indirect."],["voluntario.","voluntary."],["solo para turistas.","only for tourists."]], w:["El IRPF es un impuesto directo.","Income tax (IRPF) is a direct tax."]},
   {q:["En España, el primer apellido de un hijo…","In Spain, a child's first surname…"], o:[["puede ser el del padre o el de la madre.","can be the father's or the mother's."],["es siempre el del abuelo.","is always the grandfather's."],["no existe: solo hay un apellido.","doesn't exist: there is only one surname."]], w:["Los españoles tienen dos apellidos.","Spanish people have two surnames."]}
  ],
  practice:[["Haz en el manual las preguntas 5001-5008, 5010, 5013, 5015-5018, 5021, 5025, 5028-5029, 5031, 5035, 5039-5040, 5049-5050, 5052-5055, 5058-5060, 5064, 5066-5073, 5078, 5082.","Do the questions 5001-5008, 5010, 5013, 5015-5018, 5021, 5025, 5028-5029, 5031, 5035, 5039-5040, 5049-5050, 5052-5055, 5058-5060, 5064, 5066-5073, 5078, 5082 in the manual."],["En pareja: tu compañero acaba de llegar a Gran Canaria. Explícale dónde se hace cada trámite de la lección.","In pairs: your partner has just arrived in Gran Canaria. Explain where each procedure in the lesson is done."]]
},
{ id:"cc12", c:"esp", b:"CC", ic:"🏠", t:["Vida diaria: casa, comida, trabajo y estudios","Daily life: home, food, work and studies"],
  goal:["Conocer costumbres de la vida diaria en España: la casa, la comida, el trabajo y los estudios.","Learn about daily life customs in Spain: home, food, work and studies."],
  banco:[5009,5011,5012,5014,5019,5020,5022,5023,5024,5026,5027,5030,5032,5033,5034,5036,5037,5038,5041,5042,5043,5044,5045,5046,5047,5048,5051,5056,5057,5061,5062,5063,5065,5074,5075,5076,5077,5079,5080,5081,5083,5084],
  learn:[
   {h:["Casa y comida","Home and food"], pics:[["🏢","un piso en un edificio de viviendas: lo más habitual","a flat in an apartment building: the most common"],["🤫","la comunidad de vecinos: no molestar con ruido","the residents' association: don't disturb with noise"],["🍢","la tapa: se toma con la bebida en el bar","the tapa: you have it with your drink at the bar"],["🥔","la tortilla española: huevos y patatas","Spanish omelette: eggs and potatoes"],["🥘","la paella valenciana: arroz","Valencian paella: rice"],["🫒","el aceite de oliva: Andalucía","olive oil: Andalusia"],["🍏","la sidra: Asturias","cider: Asturias"],["🍽️","la cena: de 21:00 a 22:00 h","dinner: from 9 to 10 pm"]]},
   {h:["Trabajo y estudios","Work and studies"], pics:[["👷","trabajar: desde los 16 años","working: from age 16"],["📘","el Estatuto de los Trabajadores: la ley laboral más importante","the Workers' Statute: the most important labour law"],["🏫","el CEPA: el Graduado en ESO para mayores de 18 años","the CEPA: the secondary school certificate for over-18s"],["🎓","la Formación Profesional: grado medio o superior","vocational training: intermediate or higher level"],["🕘","Canarias: una hora menos que la Península","the Canary Islands: one hour less than the mainland"],["🏪","las tiendas: los domingos suelen estar cerradas","shops: they are usually closed on Sundays"]]},
   {h:["Diálogo: en el bar","Dialogue: at the bar"], dlg:[
     ["Samir","Pilar, ¿qué es esto que me ponen con el refresco?","Pilar, what's this they give me with my soft drink?"],
     ["Pilar","Es una tapa: un poco de comida para acompañar la bebida.","It's a tapa: a little food to go with the drink."],
     ["Samir","¿Y a qué hora se cena aquí?","And what time do people have dinner here?"],
     ["Pilar","En general, de nueve a diez de la noche.","In general, from nine to ten at night."],
     ["Samir","Tengo 30 años y quiero sacar el Graduado en ESO.","I'm 30 and I want to get the secondary school certificate."],
     ["Pilar","Puedes estudiarlo en un CEPA, un Centro de Educación de Personas Adultas.","You can study it at a CEPA, an Adult Education Centre."],
     ["Samir","¿Y después?","And after that?"],
     ["Pilar","Puedes hacer Formación Profesional, de grado medio o de grado superior.","You can do vocational training, intermediate or higher level."]]},
   {h:["Así se dice","How to say it"], lines:[
     ["En Canarias es una hora menos que en la Península.","In the Canary Islands it is one hour less than on the mainland."],
     ["El 12 de octubre es la Fiesta Nacional de España.","12 October is Spain's National Day."],
     ["Los colegios públicos son gratuitos.","State schools are free."],
     ["La mayoría de las tiendas cierran los domingos.","Most shops close on Sundays."]]}
  ],
  quiz:[
   {q:["Escucha y elige","Listen and choose"], say:"La tortilla lleva huevos y patatas", o:[["La tortilla lleva huevos y patatas.","The omelette has eggs and potatoes."],["La tortilla lleva huevos y pasta.","The omelette has eggs and pasta."],["La tortilla lleva queso y patatas.","The omelette has cheese and potatoes."]], w:["La tortilla española es un plato muy conocido.","Spanish omelette is a very well-known dish."]},
   {q:["Escucha y elige","Listen and choose"], say:"En Canarias son las nueve y en Madrid son las diez", o:[["En Canarias son las nueve y en Madrid son las diez.","In the Canary Islands it's nine and in Madrid it's ten."],["En Canarias son las diez y en Madrid son las nueve.","In the Canary Islands it's ten and in Madrid it's nine."],["En Canarias son las nueve y en Madrid son las once.","In the Canary Islands it's nine and in Madrid it's eleven."]], w:["En Canarias es una hora menos que en la Península.","In the Canary Islands it is one hour less than on the mainland."]},
   {q:["Estás en un bar y te ponen un poco de comida con la bebida. ¿Cómo se llama?","You're in a bar and they give you a little food with your drink. What is it called?"], o:[["Una tapa.","A tapa."],["Un postre.","A dessert."],["Una cena.","A dinner."]], w:["Otro plato muy conocido de España es el gazpacho.","Another very well-known Spanish dish is gazpacho."]},
   {q:["La paella valenciana se hace con…","Valencian paella is made with…"], o:[["arroz.","rice."],["pasta.","pasta."],["pan.","bread."]], w:["La sidra es típica de Asturias, y el cava, de Cataluña.","Cider is typical of Asturias, and cava of Catalonia."]},
   {q:["Andalucía es conocida por su aceite de oliva. ¿Verdadero o falso?","Andalusia is known for its olive oil. True or false?"], o:[["Verdadero","True"],["Falso","False"]], w:["Castilla-La Mancha también es conocida por su aceite de oliva.","Castilla-La Mancha is also known for its olive oil."]},
   {q:["Tu vecino pone música muy alta a medianoche. ¿Qué norma no cumple?","Your neighbour plays very loud music at midnight. Which rule is he breaking?"], o:[["No molestar con ruido.","Don't disturb with noise."],["No pisar el césped de los parques.","Don't walk on the grass in parks."],["No fumar en la puerta de los colegios.","No smoking at school gates."]], w:["Es una de las normas de una comunidad de vecinos.","It is one of the rules of a residents' association."]},
   {q:["Tienes 30 años y quieres el título de Graduado en ESO. ¿Dónde lo estudias?","You're 30 and you want the secondary school certificate. Where do you study for it?"], o:[["En un Centro de Educación de Personas Adultas (CEPA).","At an Adult Education Centre (CEPA)."],["En una escuela infantil.","At a nursery school."],["En un colegio de primaria.","At a primary school."]], w:["Después puedes hacer Formación Profesional de grado medio o superior.","Afterwards you can do intermediate or higher vocational training."]},
   {q:["Terminas un ciclo de grado medio de FP. ¿Qué título tienes?","You finish an intermediate vocational course. What qualification do you have?"], o:[["Técnico.","Technician."],["Doctor.","Doctor."],["Maestro.","Teacher."]], w:["El título de Doctor se obtiene con una tesis doctoral.","The title of Doctor is obtained with a doctoral thesis."]},
   {q:["Tu hija tiene 16 años y quiere trabajar. ¿Puede?","Your daughter is 16 and wants to work. Can she?"], o:[["Sí: la edad mínima para trabajar es 16 años.","Yes: the minimum age to work is 16."],["No: hasta los 21 años, no.","No: not until she is 21."],["No: hasta los 25 años, no.","No: not until she is 25."]], w:["La ley laboral más importante es el Estatuto de los Trabajadores.","The most important labour law is the Workers' Statute."]},
   {q:["¿Qué celebramos el 12 de octubre?","What do we celebrate on 12 October?"], o:[["La Fiesta Nacional de España.","Spain's National Day."],["El Día de la Constitución española.","Spanish Constitution Day."],["El Día de Canarias, con fiestas en todas las islas.","Canary Islands Day, with festivities on all the islands."]], w:["El Día de la Constitución es el 6 de diciembre.","Constitution Day is 6 December."]},
   {q:["Es domingo y quieres comprar en una tienda pequeña. ¿Qué pasa normalmente?","It's Sunday and you want to buy something in a small shop. What normally happens?"], o:[["Está cerrada: los domingos suelen cerrar.","It's closed: they usually close on Sundays."],["Abre toda la noche, porque es fin de semana.","It's open all night, because it's the weekend."],["Abre más horas que los otros días de la semana.","It's open longer than the other days of the week."]], w:["Los sábados, muchas tiendas solo abren por la mañana.","On Saturdays, many shops only open in the morning."]},
   {q:["¿Tienes que pagar para usar una biblioteca pública?","Do you have to pay to use a public library?"], o:[["No: es gratuita para todos.","No: it's free for everyone."],["Sí: hay que pagar una cuota cada mes.","Yes: you have to pay a monthly fee."],["Solo es gratis si eres estudiante.","It's only free if you're a student."]], w:["Los colegios públicos también son gratuitos.","State schools are free too."]}
  ],
  practice:[["Haz en el manual las preguntas 5009, 5011-5012, 5014, 5019-5020, 5022-5024, 5026-5027, 5030, 5032-5034, 5036-5038, 5041-5048, 5051, 5056-5057, 5061-5063, 5065, 5074-5077, 5079-5081, 5083-5084.","Do the questions 5009, 5011-5012, 5014, 5019-5020, 5022-5024, 5026-5027, 5030, 5032-5034, 5036-5038, 5041-5048, 5051, 5056-5057, 5061-5063, 5065, 5074-5077, 5079-5081, 5083-5084 in the manual."],["En pareja: compara un día normal en Gran Canaria y en tu país: horarios, comidas y trabajo.","In pairs: compare a normal day in Gran Canaria and in your country: timetables, meals and work."]]
},
/* === CCSE · SIMULACROS === */
{ id:"cs1", c:"esp", b:"CS", ic:"📝", t:["Simulacro 1","Mock exam 1"],
  goal:["Hacer un simulacro del examen CCSE: 25 preguntas en 45 minutos.","Do a CCSE mock exam: 25 questions in 45 minutes."],
  exam:{prueba:"ccse", min:CCSE_FMT.min, tareas:[
   {h:"Tarea 1 · Gobierno, legislación y participación ciudadana", ins:"Elige la opción correcta.", items:[
    {q:"En una democracia como la española, el poder viene…", o:["del pueblo español.","del rey y su familia.","de los partidos políticos."], w:"La Constitución dice que la soberanía nacional reside en el pueblo español."},
    {q:"Tu vecino dice que España es una república. ¿Qué es en realidad?", o:["Una monarquía parlamentaria.","Una república parlamentaria.","Una monarquía absoluta."], w:"España es una monarquía parlamentaria: el rey es el jefe del Estado."},
    {q:"Quieres pagar un impuesto desde casa, en la sede electrónica. ¿Qué te hace falta?", o:["Una firma electrónica.","Un certificado de empadronamiento.","Una cita previa en la oficina."], w:"Los trámites por internet se hacen con firma electrónica, a cualquier hora."},
    {q:"¿Qué presidente del Gobierno fue el primero de la democracia?", o:["Adolfo Suárez.","José María Aznar.","Juan Carlos I."], w:"Adolfo Suárez fue el primer presidente del Gobierno en democracia."},
    {q:"Los Mossos d'Esquadra son la policía de…", o:["Cataluña.","el País Vasco.","Navarra."], w:"Los Mossos d'Esquadra son la policía autonómica de Cataluña; la Ertzaintza, la del País Vasco."},
    {q:"En un aeropuerto, ¿quién mira los pasaportes en la frontera?", o:["La Policía Nacional.","La policía autonómica.","El personal de la aerolínea."], w:"La Policía Nacional hace el control de pasaportes en las fronteras."},
    {q:"¿Qué administración se encarga del alumbrado de las calles?", o:["El ayuntamiento.","La comunidad autónoma.","El Gobierno de España."], w:"El agua y el alumbrado de las ciudades son competencia del ayuntamiento."},
    {q:"Los ciudadanos pueden proponer una ley al Congreso si reúnen 500 000 firmas.", o:["Verdadero","Falso"], w:"Con el apoyo de 500 000 ciudadanos se puede proponer una ley al Congreso."},
    {q:"¿Qué organismo cobra los impuestos?", o:["La Agencia Tributaria.","El Banco de España.","El Consejo de Estado."], w:"La Agencia Tributaria recauda los impuestos."},
    {q:"En cada comunidad autónoma, el Gobierno de España tiene un representante. ¿Cómo se llama?", o:["El delegado del Gobierno.","El presidente autonómico.","El consejero de Presidencia."], w:"El delegado del Gobierno representa al Estado en cada comunidad autónoma."}]},
   {h:"Tarea 2 · Derechos y deberes fundamentales", ins:"Elige la opción correcta.", items:[
    {q:"Un periódico puede publicar lo que quiera aunque dañe el honor de una persona.", o:["Falso","Verdadero"], w:"La libertad de prensa está limitada por el respeto al honor de las personas."},
    {q:"Hay un terremoto en tu isla y se pide ayuda a la población. ¿Qué dice la Constitución?", o:["Ayudar es un deber.","Solo deben ayudar los bomberos.","Ayudar es voluntario, nunca un deber."], w:"Los españoles deben ayudar en los casos de catástrofe o calamidad pública."},
    {q:"¿Puede la policía escuchar tus llamadas sin permiso de un juez?", o:["No, sin un juez no puede.","Sí, si investiga un delito.","Sí, con permiso del alcalde."], w:"El secreto de las comunicaciones está garantizado, salvo resolución judicial."}]},
   {h:"Tarea 3 · Organización territorial de España. Geografía física y política", ins:"Elige la opción correcta.", items:[
    {q:"Viajas a Mérida. ¿En qué comunidad autónoma estás?", o:["En Extremadura.","En Castilla-La Mancha.","En la Región de Murcia."], w:"Mérida es la capital de Extremadura."},
    {q:"Si vas en barco de Valencia a Mallorca, cruzas el…", o:["mar Mediterráneo.","mar Cantábrico.","océano Atlántico."], w:"Las islas Baleares están en el mar Mediterráneo."}]},
   {h:"Tarea 4 · Cultura e historia de España", ins:"Elige la opción correcta.", items:[
    {q:"Quieres oír villancicos. ¿En qué época del año se cantan?", o:["En Navidad.","En Semana Santa.","En la Noche de San Juan."], w:"Los villancicos son las canciones típicas de Navidad."},
    {q:"¿Qué libro de éxito escribió Irene Vallejo?", o:["El infinito en un junco.","Nada.","La casa de Bernarda Alba."], w:"Irene Vallejo escribió El infinito en un junco; Nada es de Carmen Laforet."},
    {q:"En Córdoba, en tiempos de Al-Ándalus, se estudiaba…", o:["medicina.","navegación por el Atlántico.","pintura flamenca."], w:"Córdoba fue un centro científico de Al-Ándalus, con medicina y astronomía."}]},
   {h:"Tarea 5 · Sociedad española", ins:"Elige la opción correcta.", items:[
    {q:"Tu hijo tiene 8 años y vas a pedirle cita con el pediatra. ¿Adónde vas?", o:["Al centro de salud.","Al ayuntamiento.","A los servicios sociales."], w:"Al médico de familia y al pediatra se va en el centro de salud."},
    {q:"¿Qué número marcas si ves un accidente grave en la carretera?", o:["El 112.","El 016.","El 060."], w:"El 112 es el teléfono único para cualquier emergencia; el 016 es para la violencia de género y el 060, de información."},
    {q:"Has bebido una cerveza y vas a conducir. ¿Cuál es el límite de alcohol en sangre?", o:["0,5 gramos por litro.","1,5 gramos por litro.","3 gramos por litro."], w:"La tasa máxima de alcohol en sangre para conducir es de 0,5 g/l."},
    {q:"Te vas a casar en España. El matrimonio puede ser…", o:["sin importar el sexo de la pareja.","solo entre personas de distinto sexo.","solo entre personas de la misma nacionalidad."], w:"En España está permitido el matrimonio entre personas del mismo y de diferente sexo."},
    {q:"Tienes tres hijos. Tu familia es…", o:["numerosa.","normal: hacen falta 4 hijos.","normal: hacen falta 5 hijos."], w:"Con 3 hijos, una familia es numerosa."},
    {q:"El IRPF es un impuesto directo.", o:["Verdadero","Falso"], w:"El IRPF es un impuesto directo; el IVA, uno indirecto."},
    {q:"Quieres ver noticias a todas horas en la televisión pública. ¿Qué canal pones?", o:["Canal 24 horas.","Canal Sur.","Un canal privado de películas."], w:"El Canal 24 horas transmite noticias continuamente; Canal Sur es un canal autonómico."}]}]}},
{ id:"cs2", c:"esp", b:"CS", ic:"📝", t:["Simulacro 2","Mock exam 2"],
  goal:["Hacer un simulacro del examen CCSE: 25 preguntas en 45 minutos.","Do a CCSE mock exam: 25 questions in 45 minutes."],
  exam:{prueba:"ccse", min:CCSE_FMT.min, tareas:[
   {h:"Tarea 1 · Gobierno, legislación y participación ciudadana", ins:"Elige la opción correcta.", items:[
    {q:"¿En qué palacio vive el rey?", o:["En el Palacio de la Zarzuela.","En el Palacio Real de Aranjuez.","En el Palacio de Congresos."], w:"El rey vive en la Zarzuela; el presidente del Gobierno, en la Moncloa."},
    {q:"¿Cuántas cámaras tienen las Cortes Generales?", o:["Dos: Congreso y Senado.","Una sola: el Congreso.","Tres: Congreso, Senado y Gobierno."], w:"Las Cortes Generales son el Congreso de los Diputados y el Senado."},
    {q:"La bandera de España es…", o:["roja y amarilla.","roja, blanca y verde.","azul con estrellas."], w:"La bandera de España es roja y amarilla; la de la Unión Europea, azul con 12 estrellas."},
    {q:"¿Quién se ocupa de enseñar las lenguas cooficiales en los colegios?", o:["La comunidad autónoma.","El Ministerio de Educación.","El ayuntamiento."], w:"La enseñanza de las lenguas cooficiales es competencia de la comunidad autónoma."},
    {q:"El Ejército del Aire forma parte de…", o:["las Fuerzas Armadas.","la Policía Nacional.","los servicios de emergencia."], w:"Las Fuerzas Armadas defienden la integridad territorial de España."},
    {q:"Almería, Cuenca y Huesca son provincias. ¿Cuántas provincias tiene España?", o:["50.","52.","17."], w:"España tiene 50 provincias y 17 comunidades autónomas."},
    {q:"Quieres quejarte porque una oficina pública no te atiende bien. Puedes escribir…", o:["al Defensor del Pueblo.","al Tribunal Constitucional.","al Consejo de Estado."], w:"Cualquier persona, española o extranjera, puede presentar una queja al Defensor del Pueblo."},
    {q:"Las relaciones con otros países son competencia…", o:["del Estado.","de las diputaciones.","de los cabildos y consejos insulares."], w:"Las relaciones internacionales son competencia del Estado."},
    {q:"¿Qué hace el Consejo de Estado?", o:["Aconseja al Gobierno.","Elige al presidente del Gobierno.","Controla las cuentas del Estado."], w:"El Consejo de Estado es un órgano consultivo del Gobierno."},
    {q:"Una ley ya está aprobada. Para aplicarla, hacen falta…", o:["normas que la desarrollen.","la firma del alcalde.","la aprobación del Defensor del Pueblo."], w:"Una ley aprobada necesita normas que la desarrollen para poder aplicarse."}]},
   {h:"Tarea 2 · Derechos y deberes fundamentales", ins:"Elige la opción correcta.", items:[
    {q:"En España, la policía puede entrar en tu casa cuando quiera.", o:["Falso","Verdadero"], w:"Para entrar en una casa, la policía necesita una resolución judicial."},
    {q:"Tu jefe te pregunta qué religión tienes. ¿Tienes que contestar?", o:["No, nadie te obliga.","Sí, si trabajas en una empresa.","Sí, si eres extranjero."], w:"Nadie puede ser obligado a decir cuáles son sus ideas políticas o religiosas."},
    {q:"Los trabajadores de una fábrica quieren protestar dejando de trabajar un día. ¿Pueden?", o:["Sí: es un derecho.","No: está prohibido protestar así.","Solo con permiso de la empresa."], w:"Los trabajadores tienen derecho a hacer huelga."}]},
   {h:"Tarea 3 · Organización territorial de España. Geografía física y política", ins:"Elige la opción correcta.", items:[
    {q:"Burgos es una provincia de…", o:["Castilla y León.","Castilla-La Mancha.","Aragón."], w:"Burgos forma parte de la comunidad de Castilla y León."},
    {q:"Si vives en Gran Canaria, disfrutas de un clima…", o:["subtropical.","continental.","de montaña."], w:"Canarias tiene un clima subtropical."}]},
   {h:"Tarea 4 · Cultura e historia de España", ins:"Elige la opción correcta.", items:[
    {q:"¿Qué tradición es típica de la noche del 31 de diciembre?", o:["Tomar doce uvas.","Encender hogueras.","Cantar villancicos."], w:"En Nochevieja se toman 12 uvas; las hogueras son de la Noche de San Juan."},
    {q:"Margarita Salas fue una científica.", o:["Verdadero","Falso"], w:"Margarita Salas es reconocida por sus investigaciones."},
    {q:"El Museo Reina Sofía guarda un cuadro muy famoso de Picasso:", o:["el Guernica.","La verbena.","Las meninas."], w:"El Guernica de Picasso está en el Museo Reina Sofía, en Madrid; La verbena es de Maruja Mallo."}]},
   {h:"Tarea 5 · Sociedad española", ins:"Elige la opción correcta.", items:[
    {q:"¿Dónde se envía un paquete a otra ciudad?", o:["En una oficina de correos.","En una oficina de turismo.","En el ayuntamiento."], w:"Las cartas y los paquetes se envían en las oficinas de correos."},
    {q:"Tu coche tiene que pasar una revisión obligatoria. ¿Cómo se llama?", o:["La ITV.","La DGT.","El IVA."], w:"La ITV es la Inspección Técnica de Vehículos; la DGT es la Dirección General de Tráfico."},
    {q:"¿En qué mes empieza normalmente el curso escolar?", o:["En septiembre.","En enero.","En junio."], w:"El calendario escolar empieza en septiembre."},
    {q:"¿Qué hace la ONCE?", o:["Ayuda a las personas ciegas.","Defiende a los trabajadores.","Cuida a las personas mayores."], w:"La ONCE trabaja por la integración de las personas con discapacidad visual."},
    {q:"El sector que más pesa en la economía española es el de…", o:["los servicios.","la pesca.","la minería."], w:"El sector servicios es el de mayor peso, y España destaca en el turismo."},
    {q:"En un parque ves un cartel: «No pisar el césped». ¿Qué debes hacer?", o:["Ir por los caminos.","Sentarte en la hierba.","Jugar al fútbol en la hierba."], w:"«No pisar el césped» es una norma de los parques y zonas de recreo."},
    {q:"Quieres aprender inglés en un centro público y tienes 30 años. Puedes ir a…", o:["una Escuela Oficial de Idiomas.","un instituto de educación secundaria.","una escuela de educación infantil."], w:"Las Escuelas Oficiales de Idiomas son para personas de 16 años o más."}]}]}},
{ id:"cs3", c:"esp", b:"CS", ic:"📝", t:["Simulacro 3","Mock exam 3"],
  goal:["Hacer un simulacro del examen CCSE: 25 preguntas en 45 minutos.","Do a CCSE mock exam: 25 questions in 45 minutes."],
  exam:{prueba:"ccse", min:CCSE_FMT.min, tareas:[
   {h:"Tarea 1 · Gobierno, legislación y participación ciudadana", ins:"Elige la opción correcta.", items:[
    {q:"Quieres leer una ley nacional nueva. ¿Dónde sale publicada?", o:["En el BOE.","En la web del Congreso.","En el boletín de tu ayuntamiento."], w:"Las leyes nacionales se publican en el Boletín Oficial del Estado (BOE)."},
    {q:"¿Qué institución promueve la enseñanza del español en el mundo?", o:["El Instituto Cervantes.","La Real Academia Española.","El Ministerio de Cultura."], w:"El Instituto Cervantes promueve la enseñanza del español; la Real Academia Española regula sus normas."},
    {q:"¿Quién gestiona la sanidad pública en tu isla?", o:["La comunidad autónoma.","El ayuntamiento.","El cabildo de cada isla."], w:"La gestión de la sanidad es competencia de las comunidades autónomas."},
    {q:"En Mallorca, en lugar de diputación, hay…", o:["un consejo insular.","un cabildo.","una delegación del Gobierno."], w:"En las Islas Baleares hay consejos insulares; en Canarias, cabildos."},
    {q:"Tus vecinos votan en las elecciones municipales. ¿A quién eligen?", o:["A los concejales y al alcalde.","A los diputados.","Al presidente de la comunidad."], w:"En las elecciones municipales se vota a los alcaldes y concejales."},
    {q:"¿Qué hacen los sindicatos?", o:["Defienden a los trabajadores.","Representan a los dueños de las empresas.","Organizan las elecciones."], w:"Los sindicatos defienden los intereses de los trabajadores."},
    {q:"El rey Felipe VI empezó a reinar en…", o:["2014.","1978.","1975."], w:"Felipe VI es rey desde 2014; la Constitución es de 1978."},
    {q:"Ordenar el tráfico dentro de tu ciudad es trabajo de…", o:["la Policía Local.","la Policía Nacional.","el Ejército de Tierra."], w:"La Policía Local regula el tráfico en pueblos y ciudades."},
    {q:"¿Cuántas personas viven en España, más o menos?", o:["Unos 50 millones.","Unos 30 millones.","Unos 80 millones."], w:"La población de España es de unos 50 millones de personas."},
    {q:"Por su tamaño, España es en la Unión Europea el país…", o:["número 2.","número 5.","número 1."], w:"Por extensión, España es el segundo país de la Unión Europea."}]},
   {h:"Tarea 2 · Derechos y deberes fundamentales", ins:"Elige la opción correcta.", items:[
    {q:"La educación primaria en España…", o:["es gratuita y obligatoria.","es gratuita, pero no obligatoria.","es obligatoria, pero se paga."], w:"La educación primaria, de 6 a 12 años, es gratuita y obligatoria."},
    {q:"Un vecino nuevo te dice: «Aquí todos tienen que ser católicos». ¿Es verdad?", o:["No: no hay religión oficial.","Sí, lo dice la Constitución.","Solo los que nacen aquí."], w:"La Constitución no obliga a practicar ninguna religión y no hay religión oficial."},
    {q:"¿Puedes irte a vivir a otra ciudad de España sin pedir permiso?", o:["Sí: puedes elegir dónde vivir.","No: necesitas permiso del alcalde.","Solo si tienes trabajo allí."], w:"Los ciudadanos pueden elegir dónde vivir y desplazarse libremente por España."}]},
   {h:"Tarea 3 · Organización territorial de España. Geografía física y política", ins:"Elige la opción correcta.", items:[
    {q:"Santiago de Compostela es la capital de Galicia.", o:["Verdadero","Falso"], w:"Santiago de Compostela es la capital de la comunidad autónoma de Galicia."},
    {q:"El Guadalquivir termina en…", o:["el océano Atlántico.","el mar Mediterráneo.","el mar Cantábrico."], w:"El Guadalquivir desemboca en el océano Atlántico; el Ebro, en el Mediterráneo."}]},
   {h:"Tarea 4 · Cultura e historia de España", ins:"Elige la opción correcta.", items:[
    {q:"La Mezquita de Córdoba es…", o:["Patrimonio de la Humanidad.","un palacio real del siglo XIX.","un museo de arte contemporáneo."], w:"La Mezquita de Córdoba es Patrimonio de la Humanidad, como la Alhambra."},
    {q:"¿Qué premio se da a los escritores?", o:["El Premio Cervantes.","El Premio Goya.","La Copa del Rey."], w:"El Premio Cervantes se da a escritores; los Goya son para el cine."},
    {q:"La plaça del Diamant es una novela de…", o:["Mercè Rodoreda.","Carmen Laforet.","Irene Vallejo."], w:"Mercè Rodoreda escribió La plaça del Diamant en catalán."}]},
   {h:"Tarea 5 · Sociedad española", ins:"Elige la opción correcta.", items:[
    {q:"Pides la tarjeta sanitaria europea. ¿Cuánto tiempo te sirve?", o:["Dos años.","Cinco años.","Diez años."], w:"La tarjeta sanitaria europea vale para dos años."},
    {q:"¿Qué documento muestra cuántos años has cotizado?", o:["El informe de vida laboral.","El certificado de empadronamiento.","La nómina del último mes."], w:"El informe de vida laboral recoge los años de cotización a la Seguridad Social."},
    {q:"En el autobús, una señora con muletas va de pie. ¿Qué haces?", o:["Le cedo mi asiento.","Sigo sentado: llegué antes.","Le digo que espere otro autobús."], w:"En el transporte público se cede el asiento a las personas con movilidad reducida."},
    {q:"Esperas a tus hijos en la entrada del colegio. ¿Qué no puedes hacer allí?", o:["Fumar.","Hablar con otros padres.","Comer un bocadillo."], w:"Está prohibido fumar en la puerta de los colegios."},
    {q:"¿Quién paga parte de los gastos de un colegio concertado?", o:["La Administración.","Una empresa privada.","El ayuntamiento, siempre."], w:"Un colegio concertado es privado pero recibe dinero de la Administración."},
    {q:"A los 25 años, una persona sin bachillerato puede entrar en la universidad…", o:["con una prueba especial.","sin hacer ninguna prueba.","solo con un título de FP."], w:"Los adultos sin bachillerato pueden entrar en la universidad con una prueba especial desde los 25 años."},
    {q:"¿A qué países vende España la mayor parte de sus productos?", o:["A países de la Unión Europea.","A países de Asia y Oceanía.","A países de América del Norte."], w:"España exporta sobre todo a países de la Unión Europea."}]}]}}
];
