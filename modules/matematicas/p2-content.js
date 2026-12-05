/* Brújula · Matemáticas: periodo 2: temas, explicaciones, plan de vacaciones */
(function () {
  'use strict';
  const s = (e) => '<sup>' + e + '</sup>';
  const fr = (n, d) => '<span class="ifrac"><span>' + n + '</span><span>' + d + '</span></span>';
  const yt = (q) => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
  const ka = (q) => 'https://es.khanacademy.org/search?page_search_query=' + encodeURIComponent(q);
  const S = (st, title, ch, url) => ({ st, title, ch, url });
  const P2 = window.MatP2;

  // El periodo 1 pasa a “Del periodo anterior”
  ['enteros', 'posicional', 'exponente', 'signos', 'exponentes', 'nc'].forEach((id) => { const t = Content.byId(id); if (t) t.kind = 'repaso'; });

  const grid = (n) => { let g = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) g += `<rect x="${10 + j * 14}" y="${10 + i * 14}" width="13" height="13" class="sq-c"/>`; return `<svg class="fig sm" viewBox="0 0 ${20 + n * 14} ${20 + n * 14}" role="img" aria-label="cuadrado de ${n} por ${n}">${g}</svg>`; };

  const TOPICS = [
    /* ================= TEMAS DEL TRIMESTRE ================= */
    {
      id: 'raiz', kind: 'tema', title: 'Raíz cuadrada',
      summary: 'El método de la raíz cuadrada (exacta y con decimales), la aproximación por promedios y problemas.',
      prereq: ['cuadrados'], subs: ['r_manual', 'r_aprox', 'r_prob'], guided: ['r_guiado'], lab: ['cuadrado'],
      lenses: [
        {
          id: 'raiz-metodo', kind: 'paso', title: 'El método, paso a paso',
          html: `<p>Ejemplo: <b>√5776</b></p>
<ol><li><b>Periodos</b> de dos cifras, de <b>derecha a izquierda</b>: <span class="mono">57 | 76</span>. (Si el número tiene cifras impares, el primer periodo queda de una: 46225 → <span class="mono">4 | 62 | 25</span>.)</li>
<li><b>Primera cifra:</b> el mayor número cuyo cuadrado cabe en 57 → <b>7</b> (7² = 49; 8² = 64 ya no cabe). Resta: 57 − 49 = 8.</li>
<li><b>Baja</b> el siguiente periodo junto al residuo: <b>876</b>.</li>
<li><b>Duplica</b> la raíz que llevas: 7 × 2 = <b>14</b>.</li>
<li><b>Busca la cifra n</b> que cabe en <span class="mono">(14n) × n ≤ 876</span>. Prueba: 146 × 6 = 876 ✓ (147 × 7 = 1029 ya no cabe). La cifra es <b>6</b>. Resta: 876 − 876 = 0.</li></ol>
<p><b>√5776 = 76</b>. Comprueba siempre: 76 × 76 = 5776.</p>
<p><b>Con decimales</b> (√38 a centésimos): pon el punto en la raíz cuando se acaban los periodos y sigue bajando <b>00</b>: √38 ≈ 6.16.</p>
<p class="small muted">Error frecuente: en el paso 5 elegir una cifra que no es la mayor que cabe. Prueba siempre también la siguiente.</p>
<p><a href="#/guiado/raiz" class="btn ghost sm">Hacerlo paso a paso</a></p>`
        },
        {
          id: 'raiz-visual', kind: 'visual', title: 'La raíz es el lado del cuadrado',
          html: `<div class="two"><div>${grid(6)}</div><div><p>Con <b>36</b> cuadritos se arma un cuadrado de <b>6 × 6</b>. Por eso √36 = 6: la raíz es <b>lo que mide el lado</b>.</p>
<p>Con 40 cuadritos no se arma un cuadrado completo: sobran 4 después del 6 × 6, y faltan para el 7 × 7. Por eso √40 está <b>entre 6 y 7</b> (≈ 6.32).</p></div></div>
<p><a href="#/lab/cuadrado" class="btn ghost sm">Armar cuadrados</a></p>`
        },
        {
          id: 'raiz-problemas', kind: 'historia', title: 'Problemas: lado, filas y cercas',
          html: `<ul><li><b>Terreno cuadrado de 961 m².</b> ¿Cuánto alambre para cercarlo? Lado = √961 = 31 m. Pero la cerca es el <b>contorno</b>: 31 × 4 = <b>124 m</b>.</li>
<li><b>Mosaico cuadrado de 46,225 azulejos.</b> ¿Cuántas filas? Filas = columnas → √46225 = <b>215</b>.</li>
<li><b>Sala de 16 m × 9 m</b>; otra sala cuadrada con la misma área. Área = 144 m² → lado = √144 = <b>12 m</b>.</li></ul>
<p>Pregunta siempre al final: <b>¿me pidieron el lado, o algo que se calcula con el lado?</b></p>`
        },
        {
          id: 'raiz-aprox', kind: 'patron', title: 'Aproximar por promedios',
          html: `<p>Para √21 sin el método largo:</p>
<table class="tbl"><tr><th>Paso</th><th>Cuenta</th></tr><tr><td>Cuadrado más cercano</td><td>25 → empiezo con 5</td></tr><tr><td>Divido</td><td>21 ÷ 5 = 4.2</td></tr><tr><td>Promedio</td><td>(5 + 4.2) ÷ 2 = <b>4.6</b></td></tr><tr><td>Divido otra vez</td><td>21 ÷ 4.6 = 4.565</td></tr><tr><td>Promedio</td><td>(4.6 + 4.565) ÷ 2 = <b>4.58</b></td></tr></table>
<details class="sol"><summary>¿Por qué funciona?</summary><p>Si 5 fuera la raíz, 21 ÷ 5 daría otra vez 5. Como da 4.2, la raíz está <b>entre 4.2 y 5</b>; el promedio cae en medio y se acerca. Cada ronda se acerca más: 4.58 × 4.58 = 20.98.</p></details>`
        }
      ],
      videos: [
        S('Método', 'Raíz cuadrada por el método tradicional', 'Matemáticas profe Alex', yt('Matemáticas profe Alex raíz cuadrada método tradicional')),
        S('Método', 'Raíz cuadrada con decimales', 'Daniel Carreón', yt('Daniel Carreón raíz cuadrada con decimales a mano')),
        S('Problemas', 'Problemas de raíz cuadrada', 'YouTube', yt('problemas de raíz cuadrada secundaria terreno cuadrado')),
        S('Aproximación', 'Aproximar raíces cuadradas', 'Khan Academy Español', ka('aproximar raíces cuadradas'))
      ]
    },
    {
      id: 'angulos', kind: 'tema', title: 'Ángulos y transportador',
      summary: 'Clasificar ángulos y medirlos con el transportador sin confundir las escalas.',
      prereq: [], subs: ['ang_clas', 'ang_trans'], lab: ['transportador'],
      lenses: [
        {
          id: 'ang-tipos', kind: 'visual', title: 'Los tipos de ángulo',
          html: `<div class="angrow">${[40, 90, 130, 180].map((a, i) => `<div>${P2.angleSVG(a, true)}<p class="small"><b>${['Agudo', 'Recto', 'Obtuso', 'Llano'][i]}</b><br>${['menos de 90°', '90°', 'entre 90° y 180°', '180°'][i]}</p></div>`).join('')}</div>
<p>Truco: compáralo con la esquina de una hoja (90°). Si cabe dentro de la esquina, es <b>agudo</b>; si se sale, <b>obtuso</b>.</p>`
        },
        {
          id: 'ang-transportador', kind: 'paso', title: 'Medir con el transportador',
          html: `${P2.protractorSVG(50, false)}
<ol><li>Pon el <b>centro</b> del transportador en el vértice del ángulo.</li><li>Alinea la línea del 0 con <b>uno de los lados</b>.</li>
<li>Usa la escala que empieza en <b>0 sobre ese lado</b>: si el lado va a la derecha, la de 0 a la derecha; si va a la izquierda, la otra.</li>
<li>Lee dónde cruza el otro lado.</li></ol>
<p><b>Comprueba a ojo:</b> el ángulo de arriba se ve agudo, así que mide 50°, no 130°. Si tu lectura no coincide con lo que ves, leíste la otra escala.</p>
<p><a href="#/lab/transportador" class="btn ghost sm">Practicar con el transportador</a></p>`
        },
        {
          id: 'ang-historia', kind: 'historia', title: 'Ángulos en la cancha',
          html: `<ul><li>La esquina de la cancha de fútbol: <b>90°</b> (recto).</li><li>Un tiro de esquina que entra cerrado al área: ángulo <b>agudo</b>.</li><li>Las manecillas del reloj a las 4:00 forman 120°: <b>obtuso</b>. A las 6:00, 180°: <b>llano</b>.</li></ul>
<p>Cada hora del reloj son 30° (360 ÷ 12). Así puedes estimar ángulos sin transportador.</p>`
        }
      ],
      videos: [
        S('Transportador', 'Cómo medir ángulos con transportador', 'YouTube', yt('cómo usar el transportador para medir ángulos secundaria')),
        S('Clasificación', 'Clasificación de ángulos', 'Khan Academy Español', ka('tipos de ángulos agudo recto obtuso'))
      ]
    },
    {
      id: 'triangulos', kind: 'tema', title: 'Triángulos',
      summary: 'Clasificarlos, saber si existen, construirlos con regla y compás, y la suma de 180°.',
      prereq: ['angulos'], subs: ['tri_clas', 'tri_exist', 'tri_suma', 'tri_x'], lab: ['constructor', 'transportador'],
      lenses: [
        {
          id: 'tri-tipos', kind: 'patron', title: 'Por lados y por ángulos',
          html: `<table class="tbl"><tr><th>Por sus lados</th><th></th></tr><tr><td><b>Equilátero</b></td><td>3 lados iguales (y 3 ángulos de 60°)</td></tr><tr><td><b>Isósceles</b></td><td>2 lados iguales</td></tr><tr><td><b>Escaleno</b></td><td>3 lados diferentes</td></tr>
<tr><th>Por sus ángulos</th><th></th></tr><tr><td><b>Acutángulo</b></td><td>3 ángulos agudos</td></tr><tr><td><b>Rectángulo</b></td><td>un ángulo de 90°</td></tr><tr><td><b>Obtusángulo</b></td><td>un ángulo de más de 90°</td></tr></table>
<p>Un triángulo tiene <b>dos nombres</b>: uno por lados y otro por ángulos. Por ejemplo, rectángulo isósceles (90°, 45°, 45°).</p>`
        },
        {
          id: 'tri-existe', kind: 'historia', title: '¿Alcanzan los popotes?',
          html: `<p>Toma tres popotes de 10, 4 y 5 cm. Pon el de 10 acostado y para los otros dos en sus puntas: 4 + 5 = 9, <b>no alcanzan a tocarse</b>. No hay triángulo.</p>
<p>Con 10, 6 y 5: 6 + 5 = 11, sí alcanzan → <b>existe</b>.</p>
<p class="mono">Existe si: lado mayor &lt; suma de los otros dos</p>
<p>Si el lado mayor es <b>igual</b> a la suma (10, 6 y 4), los popotes quedan acostados sobre el mayor: tampoco hay triángulo.</p>
<p><a href="#/lab/constructor" class="btn ghost sm">Probar en el constructor</a></p>`
        },
        {
          id: 'tri-construir', kind: 'paso', title: 'Construir con regla y compás',
          html: `<p>Para construir un triángulo con lados de 7, 5 y 4 cm:</p>
<ol><li>Traza con la regla el <b>lado mayor</b> (7 cm). Marca sus extremos A y B.</li>
<li>Abre el compás a <b>5 cm</b>, apoya en A y traza un arco hacia arriba.</li>
<li>Abre el compás a <b>4 cm</b>, apoya en B y traza otro arco.</li>
<li>Donde se <b>cruzan</b> los arcos está el tercer vértice C. Une A con C y B con C.</li></ol>
<p>Si los arcos no se cruzan, el triángulo no existe. Con <b>dos lados y un ángulo</b>: traza un lado, mide el ángulo con el transportador en un extremo y sobre esa línea mide el otro lado.</p>`
        },
        {
          id: 'tri-180', kind: 'visual', title: 'Los ángulos suman 180°',
          html: `<svg class="fig" viewBox="0 0 260 120" role="img" aria-label="ángulos de un triángulo"><path d="M20 100 L240 100 L90 20 Z" class="fig-s"/><text x="45" y="94" class="fig-t">a</text><text x="210" y="94" class="fig-t">b</text><text x="92" y="42" class="fig-t">c</text></svg>
<p>Si recortas las tres esquinas de un triángulo de papel y las juntas, forman una <b>línea recta</b>: 180°. Pasa con cualquier triángulo.</p>
<div class="ex"><p>Si dos ángulos miden 47° y 78°: el tercero = 180 − 47 − 78 = <b>55°</b>.</p><p>Si miden 2x, 3x y 7x: 12x = 180 → x = <b>15</b>, y los ángulos son 30°, 45° y 105°.</p></div>`
        }
      ],
      videos: [
        S('Construcción', 'Construcción de triángulos con regla y compás', 'YouTube', yt('construcción de triángulos con regla y compás tres lados secundaria')),
        S('Existencia', 'Desigualdad del triángulo', 'Khan Academy Español', ka('desigualdad del triángulo')),
        S('Ángulos', 'Suma de ángulos interiores de un triángulo', 'Matemáticas profe Alex', yt('Matemáticas profe Alex suma de ángulos internos de un triángulo'))
      ]
    },
    {
      id: 'area', kind: 'tema', title: 'Área y perímetro',
      summary: 'Triángulo, rectángulo, cuadrado, trapecio, pentágono y círculo, y despejar el dato que falta.',
      prereq: ['cuadrados'], subs: ['ap_area', 'ap_per', 'ap_inv'], lab: [],
      lenses: [
        {
          id: 'ap-diferencia', kind: 'historia', title: 'La cerca y el pasto',
          html: `<p>Una cancha rectangular de 100 m × 60 m:</p>
<ul><li>Para ponerle <b>cerca</b> alrededor necesitas el <b>perímetro</b>: 100 + 60 + 100 + 60 = <b>320 m</b>. Es una longitud: se mide en m.</li>
<li>Para ponerle <b>pasto</b> necesitas el <b>área</b>: 100 × 60 = <b>6,000 m²</b>. Es una superficie: se mide en m².</li></ul>
<p>Pista en el enunciado: “cercar, contorno, orilla, marco” → perímetro. “Cubrir, pintar, superficie, alfombra” → área.</p>`
        },
        {
          id: 'ap-formulas', kind: 'paso', title: 'Las fórmulas del cuaderno',
          html: `<table class="tbl"><tr><th>Figura</th><th>Área</th><th>Perímetro</th></tr>
<tr><td>Triángulo</td><td class="mono">${fr('b × h', '2')}</td><td>suma de sus 3 lados</td></tr>
<tr><td>Rectángulo</td><td class="mono">b × h</td><td class="mono">2 × (b + h)</td></tr>
<tr><td>Cuadrado</td><td class="mono">l × l</td><td class="mono">4 × l</td></tr>
<tr><td>Pentágono</td><td class="mono">${fr('P × a', '2')}</td><td class="mono">5 × l</td></tr>
<tr><td>Trapecio</td><td class="mono">${fr('(B + b) × h', '2')}</td><td>suma de sus 4 lados</td></tr>
<tr><td>Círculo</td><td class="mono">π × r²</td><td class="mono">2 × π × r</td></tr></table>
<p>En el <b>pentágono</b>, P es el perímetro y a la apotema (del centro a la mitad de un lado). Primero calcula P = 5 × lado.</p>
<p>Formato del cuaderno: <b>Fórmula → Sustitución → Resultado</b> con su unidad (cm o cm²).</p>`
        },
        {
          id: 'ap-circulo', kind: 'visual', title: 'Radio, diámetro y π',
          html: `<div class="two"><div>${P2.figSVG('circ', { r: 'r' })}</div><div><p>El <b>radio</b> va del centro a la orilla. El <b>diámetro</b> cruza todo el círculo: es el doble del radio.</p><p>Si te dan el diámetro, divídelo entre 2 antes de usar las fórmulas.</p></div></div>
<div class="ex"><p>Círculo con d = 10 cm → r = 5 cm</p><p>Área = 3.1416 × 5 × 5 = <b>78.54 cm²</b></p><p>Perímetro = 2 × 3.1416 × 5 = <b>31.42 cm</b></p></div>`
        },
        {
          id: 'ap-patron', kind: 'patron', title: 'El triángulo es medio rectángulo',
          html: `<svg class="fig" viewBox="0 0 220 110" role="img" aria-label="rectángulo partido en dos triángulos"><rect x="30" y="15" width="160" height="80" class="fig-s"/><line x1="30" y1="95" x2="190" y2="15" class="fig-l"/></svg>
<p>Una diagonal parte el rectángulo en <b>dos triángulos iguales</b>. Por eso el área del triángulo es la del rectángulo dividida entre 2: <span class="mono">b × h ÷ 2</span>.</p>
<p>El mismo ÷ 2 aparece en el trapecio y en el pentágono. Si tu resultado sale <b>al doble</b>, revisa ese ÷ 2.</p>`
        }
      ],
      videos: [
        S('Fórmulas', 'Área y perímetro de figuras planas', 'Matemáticas profe Alex', yt('Matemáticas profe Alex área y perímetro figuras planas')),
        S('Pentágono', 'Área de un pentágono con apotema', 'YouTube', yt('área del pentágono regular con apotema ejercicio')),
        S('Círculo', 'Área y perímetro del círculo', 'Khan Academy Español', ka('área y circunferencia del círculo'))
      ]
    },
    /* ================= BASES ================= */
    {
      id: 'cuadrados', kind: 'fund', title: 'Cuadrados perfectos',
      summary: 'Los cuadrados del 1 al 25, el cuadrado de un decimal y saber si una raíz es exacta o aproximada.',
      prereq: [], subs: ['sq_perf', 'r_exacta'], lab: ['cuadrado'],
      lenses: [
        {
          id: 'raiz-cuadrados', kind: 'patron', title: 'La tabla de cuadrados',
          html: `<table class="tbl c"><tr>${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => `<td>${n}${s(2)} = ${n * n}</td>`).join('</tr><tr>')}</tr></table>
<table class="tbl c"><tr>${[11, 12, 13, 14, 15, 16, 17, 18, 19, 20].map((n) => `<td>${n}${s(2)} = ${n * n}</td>`).join('</tr><tr>')}</tr></table>
<p>Fíjate: un cuadrado perfecto solo termina en <b>0, 1, 4, 5, 6 o 9</b>. Si un número termina en 2, 3, 7 u 8, su raíz <b>no es exacta</b>.</p>
<p>Decimales: 0.5² = 0.25 · 0.3² = 0.09 (los lugares decimales se duplican).</p>`
        },
        {
          id: 'raiz-que', kind: 'historia', title: 'Elevar y sacar raíz',
          html: `<p>Elevar al cuadrado y sacar raíz cuadrada son operaciones <b>contrarias</b>, como ponerse y quitarse los tenis:</p>
<p class="mono">7² = 49   ←→   √49 = 7</p>
<p>√64 no es 32 (la mitad): es <b>8</b>, porque 8 × 8 = 64. Siempre comprueba multiplicando el resultado por sí mismo.</p>`
        }
      ],
      videos: [S('Cuadrados', 'Cuadrados perfectos', 'YouTube', yt('cuadrados perfectos y raíz cuadrada exacta secundaria'))]
    },
    /* ================= REFUERZO DEL EXAMEN 1 ================= */
    {
      id: 'monomios', kind: 'repaso', title: 'Monomios y exponentes negativos',
      summary: 'Lo que faltó en el primer examen: exponentes negativos en las operaciones y monomios con número.',
      prereq: ['exponentes', 'signos'], subs: ['exp_neg', 'monomio'], lab: [],
      lenses: [
        {
          id: 'mono-pasos', kind: 'paso', title: 'Primero los números, después las letras',
          html: `<p>Un monomio tiene un <b>número</b> (coeficiente) y <b>letras</b> con exponente. Se trabaja en dos pasos:</p>
<table class="tbl"><tr><th>Operación</th><th>Números</th><th>Exponentes</th></tr><tr><td>Multiplicar</td><td>se multiplican</td><td>se suman</td></tr><tr><td>Dividir</td><td>se dividen</td><td>arriba menos abajo</td></tr><tr><td>Elevar</td><td>se elevan</td><td>se multiplican</td></tr></table>
<div class="ex"><p class="mono">(3x${s(2)})(−2x${s('−5')}) → 3 × (−2) = −6 · 2 + (−5) = −3 → <b>−6x${s('−3')}</b></p><p class="mono">${fr('12a' + s(5) + 'b' + s(2), '4a' + s('−2') + 'b')} → 12 ÷ 4 = 3 · a: 5 − (−2) = 7 · b: 2 − 1 = 1 → <b>3a${s(7)}b</b></p><p class="mono">(−2x${s(3)})${s(2)} → (−2)² = 4 · 3 × 2 = 6 → <b>4x${s(6)}</b></p></div>`
        },
        {
          id: 'mono-neg', kind: 'patron', title: 'Restar un exponente negativo',
          html: `<table class="tbl c"><tr><th>División</th><th>Arriba − abajo</th><th>Resultado</th></tr>
<tr><td class="mono">x${s(5)} ÷ x${s(2)}</td><td>5 − 2</td><td>x${s(3)}</td></tr><tr><td class="mono">x${s(5)} ÷ x${s('−2')}</td><td>5 − (−2) = 5 + 2</td><td>x${s(7)}</td></tr>
<tr><td class="mono">x${s('−12')} ÷ x${s('−2')}</td><td>−12 − (−2) = −12 + 2</td><td>x${s('−10')}</td></tr><tr><td class="mono">x${s('−3')} ÷ x${s(4)}</td><td>−3 − 4</td><td>x${s('−7')}</td></tr></table>
<p><b>Restar un negativo es sumar.</b> Es la misma regla de los signos del primer tema: −(−2) = +2.</p>`
        }
      ],
      videos: [S('Monomios', 'Multiplicación y división de monomios', 'Matemáticas profe Alex', yt('Matemáticas profe Alex multiplicación de monomios exponentes negativos'))]
    }
  ];
  Brujula.addTopics('mat', TOPICS);

  const PLAN = [
    { day: 'Sesión 1', items: [{ t: 'Diagnóstico corto', href: '#/diagnostico', key: 'diag' }, { t: 'Cuadrados perfectos', href: '#/tema/cuadrados', key: 'lens:cuadrados' }, { t: 'Raíz cuadrada: explicaciones', href: '#/tema/raiz', key: 'lens:raiz' }, { t: 'Laboratorio: Arma el cuadrado', href: '#/lab/cuadrado', key: 'lab:cuadrado' }] },
    { day: 'Sesión 2', items: [{ t: 'El método de la raíz, paso a paso', href: '#/guiado/raiz', key: 'guia:raiz' }, { t: 'Practicar raíz cuadrada', href: '#/practica/raiz', key: 'prac:raiz' }] },
    { day: 'Sesión 3', items: [{ t: 'Ángulos y transportador', href: '#/tema/angulos', key: 'lens:angulos' }, { t: 'Laboratorio: Transportador', href: '#/lab/transportador', key: 'lab:transportador' }, { t: 'Practicar ángulos', href: '#/practica/angulos', key: 'prac:angulos' }, { t: 'Triángulos: explicaciones', href: '#/tema/triangulos', key: 'lens:triangulos' }, { t: 'Laboratorio: Constructor de triángulos', href: '#/lab/constructor', key: 'lab:constructor' }, { t: 'Practicar triángulos', href: '#/practica/triangulos', key: 'prac:triangulos' }] },
    { day: 'Sesión 4', items: [{ t: 'Área y perímetro: explicaciones', href: '#/tema/area', key: 'lens:area' }, { t: 'Practicar área y perímetro', href: '#/practica/area', key: 'prac:area' }, { t: 'Detective de errores', href: '#/detective', key: 'det' }] },
    { day: 'Sesión 5', items: [{ t: 'Refuerzo: monomios y exponentes negativos', href: '#/practica/monomios', key: 'prac:monomios' }, { t: 'Repaso de mis errores', href: '#/practica/errores', key: 'rep' }, { t: 'Simulacro de examen', href: '#/simulacro', key: 'sim' }] }
  ];

  Object.assign(Content.LENS_SUBS, {
    'raiz-metodo': ['r_manual'], 'raiz-visual': ['r_manual', 'r_exacta'], 'raiz-problemas': ['r_prob'], 'raiz-aprox': ['r_aprox'],
    'ang-tipos': ['ang_clas'], 'ang-transportador': ['ang_trans'], 'ang-historia': ['ang_clas'],
    'tri-tipos': ['tri_clas'], 'tri-existe': ['tri_exist'], 'tri-construir': ['tri_exist', 'tri_clas'], 'tri-180': ['tri_suma', 'tri_x'],
    'ap-diferencia': ['ap_per', 'ap_area'], 'ap-formulas': ['ap_area'], 'ap-circulo': ['ap_area', 'ap_per'], 'ap-patron': ['ap_area'],
    'raiz-cuadrados': ['sq_perf', 'r_exacta'], 'raiz-que': ['sq_perf'], 'mono-pasos': ['monomio'], 'mono-neg': ['exp_neg']
  });
  Object.assign(Content.ERR_RECS, {
    R_HALF: 'Raíz cuadrada: comprobar siempre multiplicando el resultado por sí mismo; contrastar √64 con 64 ÷ 2.',
    R_METODO: 'Método de la raíz: en cada paso escribir la prueba con la cifra elegida y con la siguiente; usar el modo paso a paso.',
    R_COMPRUEBA: 'Cerrar cada raíz con la comprobación (raíz × raíz) antes de pasar al siguiente ejercicio.',
    R_PERIODO: 'Marcar los periodos con rayitas empezando por las unidades, antes de cualquier cuenta.',
    R_FALTA4: 'En problemas, subrayar lo que se pregunta y escribir “lado” y “lo que me piden” como dos renglones distintos.',
    R_AREA4: 'Separar lado → área (× sí mismo) y área → lado (raíz), con un cuadrado dibujado.',
    R_BETWEEN: 'Tener a la vista la tabla de cuadrados del 1 al 20.',
    R_PROM: 'Aproximación: escribir los dos números (aproximación y cociente) antes de promediar.',
    R_DEC_SQ: 'Cuadrado de decimales: contar lugares decimales de los factores y sumarlos.',
    T_ANG: 'Usar la esquina de una hoja como referencia de 90° para clasificar.',
    T_ESCALA: 'Transportador: antes de leer, decidir si el ángulo es agudo u obtuso a ojo; elegir la escala con 0 sobre el lado inicial.',
    T_LADOS: 'Marcar con rayitas los lados iguales antes de clasificar.',
    T_ANGS: 'Buscar primero si hay un ángulo de 90° o mayor; si no, es acutángulo.',
    T_DESIG: 'Comparar el lado mayor con la suma de los otros dos (con popotes o tiras de papel).',
    T_360: 'Repetir la experiencia de recortar las esquinas del triángulo para fijar los 180°.',
    T_RESTA: 'Escribir la ecuación completa: a + b + ? = 180.',
    T_X: 'Ángulos con x: sumar los coeficientes, igualar a 180 y dividir; comprobar sumando los tres ángulos.',
    A_AP: 'Identificar en el enunciado si piden contorno (perímetro) o superficie (área) y escribir la unidad (cm o cm²).',
    A_HALF: 'Tener la tabla de fórmulas a la vista y marcar las que llevan ÷ 2.',
    A_PER2: 'Perímetro: nombrar cada lado mientras se suma (son 4 en un rectángulo).',
    A_PENT_P: 'Pentágono: calcular primero el perímetro en un renglón aparte.',
    A_DIAM: 'Círculo: escribir r = d ÷ 2 como primer dato.',
    A_CIRC: 'Distinguir π × r² (área) de 2 × π × r (perímetro) con un ejemplo resuelto en la libreta.',
    A_TRAP: 'Trapecio: sumar las bases entre paréntesis antes de multiplicar.',
    A_INV: 'Despejar con la operación contraria y comprobar sustituyendo.',
    MONO_COEF: 'Monomios: separar en dos renglones “números” y “letras”.',
    MONO_POW: 'Potencia de un monomio: elevar el número explícitamente, escribiéndolo como multiplicación repetida.'
  });

  Brujula.subject('mat', {
    summary: 'Raíz cuadrada, ángulos, triángulos, área y perímetro.',
    exam: { date: '2027-02-23', label: 'Exámenes del trimestre (del 23 de febrero al 4 de marzo)' },
    examTopics: ['raiz', 'angulos', 'triangulos', 'area'],
    periodStart: '2026-11-26', planTitle: 'Plan de vacaciones', plan: PLAN,
    diag: ['sq_perf', 'r_exacta', 'r_manual', 'r_prob', 'ang_clas', 'ang_trans', 'tri_exist', 'tri_suma', 'ap_area', 'ap_per', 'exp_neg', 'monomio'],
    sim: { raiz: ['r_manual', 'r_manual', 'r_aprox', 'r_prob', 'r_prob'], angulos: ['ang_clas', 'ang_trans'], triangulos: ['tri_clas', 'tri_exist', 'tri_suma', 'tri_x'], area: ['ap_area', 'ap_area', 'ap_per', 'ap_inv'] }
  });
})();
