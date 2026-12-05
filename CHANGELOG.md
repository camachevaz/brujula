# Changelog

Todos los cambios relevantes de Brújula. El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el versionado [SemVer](https://semver.org/lang/es/).

Para publicar una versión: sube todo el contenido de la carpeta y comprueba en **Más** que aparezca el número de versión nuevo. Si no aparece, cierra la app y vuelve a abrirla.

## [3.4.1] · 2026-12-05

### Cambiado
- Los laboratorios entran al **plan** de cada materia (dos por materia) y se palomean solos al abrirlos. En el periodo 1 casi no se usaron.

## [3.4.0] · 2026-12-05

Periodo 2 completo para las vacaciones: **Matemáticas** y **Grammar** se suman a la Física de la 3.3.0. Exámenes del trimestre: del 23 de febrero al 4 de marzo.

### Agregado: Matemáticas
- **Temas del trimestre:**
  - *Raíz cuadrada*: método por periodos (exacta y con 1 o 2 decimales), aproximación por promedios y problemas (cercar un terreno, filas de un mosaico, sala cuadrada de igual área).
  - *Ángulos y transportador*: clasificación y lectura del transportador con sus dos escalas (se dibuja en cada ejercicio).
  - *Triángulos*: por lados y por ángulos, si existe o no (desigualdad), el ángulo que falta y ángulos con x (12x = 180).
  - *Área y perímetro*: triángulo, rectángulo, cuadrado, trapecio, pentágono con apotema y círculo (π = 3.1416), con figura; y el dato que falta.
- **Base nueva:** *Cuadrados perfectos* (tabla, cuadrado de un decimal, exacta o aproximada).
- **Refuerzo del examen 1** (en *Del periodo anterior*): *Monomios y exponentes negativos*, con exponentes negativos en los datos (x⁻¹² ÷ x⁻²) y monomios con coeficiente. La suma y resta en notación científica ahora también usa exponentes negativos.
- **Paso a paso del método de la raíz**: periodos, primera cifra, bajar, duplicar, buscar la cifra, restar.
- Núcleo: tipo de ejercicio `mono` (coeficiente con signo + exponente de cada letra).
- 28 errores nuevos (raíz como mitad, una cifra del método, falta el perímetro, otra escala del transportador, 360° en vez de 180°, área contra perímetro, faltó ÷ 2, diámetro contra radio, coeficientes sumados, etc.) y combinaciones de coeficiente + exponente.
- Detective: 11 casos nuevos, entre ellos los errores reales del cuaderno (√5776 y √46225, cerca de 961 m²).
- Laboratorio: *Arma el cuadrado*, *Transportador* y *Constructor de triángulos* (arcos de compás, existencia, clasificación y suma de 180°).
- 19 explicaciones nuevas, diagnóstico de 12, simulacro de 15 y plan de vacaciones en 5 sesiones.

### Agregado: Grammar
- **Temas del trimestre:** *Subject and object pronouns*, *Reflexive pronouns*, *Countable and uncountable* (los 5 grupos del cuaderno, recipientes, porciones y medidas, plurales como two loaves of bread) y *Some, any, a few, a little* (con a, no, much, many y la tabla de There is / There are).
- 9 tipos de ejercicio y 14 errores nuevos (sujeto contra objeto, himselves / theirselves, -self contra -selves, me en vez de myself, recipiente equivocado, plural en el lugar equivocado, some / any, no, a few / a little, much / many).
- Detective: 8 casos nuevos. Laboratorio: *Tabla de pronombres* y *La lista del súper*.
- 11 explicaciones nuevas, diagnóstico de 10, simulacro de 15 y plan de vacaciones en 5 sesiones.

### Corregido (por lo que mostró el respaldo)
- Grammar: la pista del verbo ya no se ve como parte de la oración. Ahora es una etiqueta (“verbo: speak”) y, si se escribe todo menos el verbo, avisa **Falta el verbo**.
- Grammar: *writting*, *cleanning*, *ridding* se reconocen como ortografía de -ing (y lo mismo para -ed y -s), no como ortografía en general.

### Cambiado
- Los temas del periodo 1 de Matemáticas y Grammar pasan a *Del periodo anterior*.
- Caché del service worker: `brujula-v3.4.0`.

## [3.3.0] · 2026-12-05

Física, periodo 2: **segunda ley de Newton** y **caída libre**, a partir del cuaderno (5 nov al 4 dic). Parcial con fecha por confirmar.

### Agregado
- **Temas del parcial:**
  - *Segunda ley de Newton*: calcular F, m y a; masa en libras (1 lb = 0.454 kg); problemas en dos pasos (primero a = (vf − vi) ÷ t con km/h, mi/h y minutos, luego F = m · a); masa y peso (w = m · g).
  - *Caída libre*: v = g · t, t = v ÷ g, h = g · t² ÷ 2, v = √(2gh) y t = √(2h ÷ g), con km/h y pies; problemas en dos pasos como los del cuaderno.
- **Bases nuevas:**
  - *Leyes de Newton, masa y peso*: primera ley (inercia), qué dice la segunda, masa contra peso, magnitudes escalares y vectoriales, distancia contra desplazamiento.
  - *Redondear al final*: redondear (no recortar) y solo al final.
- **Despejes:** se agregan F = m · a y las fórmulas de caída libre.
- **Modo paso a paso** (núcleo, tipo `steps`): el problema se resuelve por partes (datos, conversiones, fórmula, sustitución, resultado). Cada paso se revisa al momento; tras dos intentos muestra la respuesta y sigue. Cuenta como correcto si todos los pasos salieron a la primera. Acceso desde el tema, desde Práctica y desde el plan.
- **Errores combinados:** reconoce cuando la respuesta sale de dos errores a la vez (por ejemplo, unidades sin convertir y olvidar vi) y explica los dos.
- 13 errores nuevos: fuerza dividida, despeje de F = m · a, libras, velocidad en lugar de aceleración, masa contra peso, cuadrado de t, faltó ÷ 2, faltó la raíz, faltó el 2, despeje de caída libre, recortar en lugar de redondear, conceptos de Newton y escalar/vectorial.
- Si recorta decimales en medio de la cuenta (2.997 → 2.99) pero el resultado queda cerca, se acepta con una nota para redondear al final.
- 18 explicaciones nuevas en los cuatro enfoques y videos por subtema (búsquedas).
- Detective: 10 casos nuevos; pesan más que los del periodo anterior.
- Laboratorio: *Empuja el carrito* (fuerza, masa y aceleración) y *Suelta la piedra* (posición, velocidad y altura cada medio segundo).
- Diagnóstico de 10, simulacro de 15 y plan en 4 sesiones.

### Cambiado
- Factor unitario y Aceleración pasan a **bases** (los problemas de dos pasos las usan).
- Velocidad, distancia y tiempo, y Ondas y sonido, pasan a la sección plegable **Del periodo anterior** (siguen disponibles para repasar).
- Fecha del examen: si no hay fecha, se muestra una nota (“fecha por confirmar”).
- El plan solo marca como hecho lo realizado desde que empezó el periodo (`periodStart`).
- En **Más**, el simulacro muestra su número real de ejercicios.
- Caché del service worker: `brujula-v3.3.0`.

## [3.2.1] · 2026-11-09

### Corregido
- Detective de Grammar: un caso podía decir “Mike did her homework”. Ahora usa complementos sin pronombre de género.
- Caché del service worker: `brujula-v3.2.1`.

## [3.2.0] · 2026-11-09

Nueva asignatura: **Grammar** (inglés), a partir de los apuntes del cuaderno. Examen: jueves 12 de noviembre.

### Agregado
- **Módulo de Grammar** (`modules/grammar/`):
  - Temas del examen: *Present simple* (con palabras de frecuencia), *Present continuous*, *Non-action verbs*, *Future: going to*, *Past simple*, *Past continuous* y *¿Qué tiempo uso?*. Bases: *Sujetos y verbo to be*, *Ortografía -s/-es/-ies*, *Ortografía -ing* y *Pasado: -ed e irregulares*.
  - Lo que los apuntes dejaron incompleto (negativo y preguntas del past simple, lugar de las palabras de frecuencia, preguntas del past continuous) se completó con la gramática estándar del nivel.
  - 38 explicaciones en los cuatro enfoques, en español con ejemplos en inglés y las tablas de dos columnas de los apuntes. Colores para sujeto, auxiliar y verbo.
  - 26 tipos de ejercicio generados (huecos para escribir y opción múltiple). Aceptan contracciones y formas completas (doesn't = does not), mayúsculas y punto final.
  - Reconoce 24 tipos de error: falta o sobra la -s, do/does, verbo con -s o en pasado después de does/did, contracción mal escrita (doe'snt), am/is/are y was/were, falta to be o -ing, do con -ing, non-action verbs con -ing, going to + verbo con -s, pasado irregular con -ed, ortografía de -s, -ing y -ed, acción larga y corta con when, lugar de la palabra de frecuencia, tiempo equivocado y plan contra predicción.
  - Detective de Grammar con 14 casos.
  - Laboratorio: *Arma la oración* (sujeto, tiempo, forma y verbo, con colores) y *Línea del tiempo* (Past · Now · Future).
  - Diagnóstico de 10 ejercicios, simulacro de 13 y plan de lunes a miércoles.
- Núcleo: nuevo tipo de ejercicio `txt`: oraciones con huecos para escribir. Enter pasa al siguiente hueco vacío. El registro guarda la oración completa con lo que escribió.

### Cambiado
- Caché del service worker: `brujula-v3.2.0`.

## [3.1.1] · 2026-11-04

### Corregido
- **Sonidos de fondo con altibajos.** Cada ruido era un fragmento corto (6 a 12 s) que se repetía en bucle: en cada unión el volumen bajaba casi 2 dB y la repetición se oía como un vaivén. Ahora el ruido se genera en tiempo real (AudioWorklet), sin fragmentos que se repitan: el volumen del ruido blanco varía menos de 0.2 dB. En navegadores sin AudioWorklet se usa un fragmento de 24 s (40 s las olas) con una unión que no baja el volumen.
- Caché del service worker: `brujula-v3.1.1`.

## [3.1.0] · 2026-11-04

### Agregado
- **Enfoque** (botón con audífonos arriba a la derecha, o Más → Enfoque y sonidos):
  - **Bloques de estudio** de 15, 25 o 40 minutos con descanso (5, 5 o 10). Una barra abajo muestra el tiempo restante, con pausa. Al terminar el bloque y el descanso suena un aviso suave. Si se recarga la app, el bloque sigue donde iba.
  - **Pantalla sin distracciones** (opcional, activada de inicio): durante el bloque se ocultan el menú, avisos, rachas, estadísticas y la fecha del examen. El botón ☰ de la barra muestra el menú cuando hace falta.
  - **Sonido de fondo**: ruido blanco, rosa y café, lluvia y olas. Se generan en la app (no descargan nada y funcionan sin internet), siguen sonando al cambiar de pantalla y tienen control de volumen. Se pueden usar con o sin bloque.
- **Panel del tutor → Enfoque**: bloques completos e interrumpidos y minutos por día; con datos suficientes compara los aciertos dentro y fuera de los bloques. El informe lo resume y agrega una recomendación si la diferencia es grande.
- Cada ejercicio hecho durante un bloque queda marcado. La exportación CSV agrega la columna **enfoque** y un archivo `brujula-enfoque-AAAA-MM-DD.csv` con las sesiones. El respaldo JSON incluye las sesiones y la importación las combina.
- Archivo nuevo: `js/core/sound.js`.

### Corregido
- En celular, la barra de navegación aparecía arriba tapando el encabezado (y la etiqueta de la asignatura). Ahora queda abajo, como estaba pensada.

### Cambiado
- Caché del service worker: `brujula-v3.1.0`.

## [3.0.1] · 2026-11-03

### Cambiado
- Física: el plan termina el **miércoles**. Se quitó el día del examen (jueves) porque las clases empiezan temprano y no hay tiempo de estudiar antes; así el plan no se siente como una tarea pendiente. El Detective y el Repaso de mis errores siguen disponibles en Práctica.
- Caché del service worker: `brujula-v3.0.1`.

## Herramientas · 2026-11-03
La app no cambia (sigue siendo 3.0.0); solo `tools/repo.ps1`.
- **Publicar en main** (opción 8 / `repo.bat publicar`): lleva la rama actual a `main`, integra antes lo que `main` tenga y no fuerza; ofrece dejar la carpeta en `main`.
- **Sesión de GitHub** (opción 7 / `repo.bat sesion`): cambiar entre cuentas ya iniciadas, iniciar sesión con otra o cerrar sesión. El autor de los cambios sigue a la cuenta activa.
- **Estado** muestra la cuenta de GitHub y el autor. *Conectar a otro repositorio* pasa a la opción 9.

## [3.0.0] · 2026-11-02

Versión modular: un núcleo común y una carpeta por asignatura. Primera asignatura nueva: **Física**.

### Agregado
- **Asignaturas como módulos** (`modules/<asignatura>/`), cargadas desde `modules/modules.json`. Para agregar una asignatura no hay que tocar `index.html` ni la app (instrucciones en el README).
- **Mis asignaturas** (Más → Mis asignaturas): cada dispositivo elige qué asignaturas ve. La primera vez, la app pide elegir. A quien ya tenía avance, Inicio le muestra "Nueva asignatura disponible" con botones **Agregar** y **Ahora no**.
- Selector de asignatura en Inicio, en el panel del tutor y en el informe, más una etiqueta con la asignatura actual en el encabezado.
- Aviso con la fecha del examen de cada asignatura y los días que faltan.
- Sección **“También en tu libro”** para temas que no entran al examen pero están en el libro.
- **Módulo de Física** (examen: jueves 5 de noviembre):
  - Temas del examen: *Factor unitario*, *Velocidad, distancia y tiempo* y *Aceleración*. Bases: *Regla de tres y equivalencias* (incluye horas y minutos) y *Despejar fórmulas*. Extra: *Ondas y sonido*.
  - 27 explicaciones en los cuatro enfoques, 26 videos específicos por subtema y enlaces de búsqueda por canal.
  - 15 tipos de ejercicio generados. Las soluciones siguen el formato de su cuaderno: Datos · Fórmula · Conversiones · Sustitución · Resultado.
  - Reconoce 17 tipos de error, la mayoría tomados de su cuaderno: multiplicar en vez de dividir al convertir, equivocar la equivalencia, factor volteado, convertir solo una unidad, despeje equivocado (t = v·d), unidades mezcladas (minutos con m/s), falta la conversión final, horas y minutos (2 h 26 min ≠ 2.26 h), punto decimal recorrido, redondeo prematuro, vf − vi al revés, olvidar vi, signo al frenar, confundir datos (m/s² como velocidad) y frecuencia contra periodo.
  - Detective de física con 13 casos basados en sus errores reales.
  - Laboratorio: *Triángulo d · v · t*, *Pista: uniforme contra acelerado* y *Factor unitario: ¿se tachan?*.
  - Diagnóstico de 10 ejercicios, simulacro de 12 (4 de factor unitario, 4 de velocidad y 4 de aceleración) y plan de martes a jueves (desde 3.0.1, martes y miércoles).
- Los ejercicios numéricos muestran la unidad junto a la casilla de respuesta.
- La exportación CSV incluye la columna **asignatura**.
- Herramientas para Windows: `probar.bat` (servidor local) y `repo.bat` + `tools/repo.ps1` (sincronizar la carpeta con GitHub usando git y GitHub CLI: conectar, traer, subir, ramas y versiones).

### Cambiado
- `js/gen.js`, `js/content.js`, `js/content-f2.js`, `js/detective.js` y `js/lab.js` pasaron a `modules/matematicas/` y se registran en el núcleo.
- Nuevos archivos de núcleo: `js/core/kit.js`, `js/core/registry.js` y `js/core/loader.js`.
- El panel del tutor, el informe, el plan, el diagnóstico, el simulacro, el Repaso de mis errores, el Detective y el Laboratorio funcionan por asignatura.
- El diagnóstico se guarda por asignatura (`diagBy`). El de matemáticas se sigue guardando también en `diag` por compatibilidad con la v2.
- El service worker precarga todas las asignaturas listadas en `modules.json`. Caché: `brujula-v3.0.0`.
- La app ya no abre con doble clic en `index.html`; se necesita un servidor (ver README).

### Migración
- No se borra nada. Los intentos, simulacros y diagnóstico anteriores se asignan a **Matemáticas** al cargar. Un dispositivo con avance previo queda con Matemáticas activa y ve el aviso para agregar Física.

## [2.0.1] · 2026-11-01

### Corregido
- **Detective de errores: la pregunta era ambigua.** Cuando un paso está mal, los pasos siguientes arrastran el error y también se ven mal, así que varias opciones parecían correctas, pero la app solo aceptaba una. Ahora:
  - La pregunta es **“¿En qué paso empieza el error?”**, con una nota que aclara que los pasos de después pueden arrastrarlo.
  - Si eligen un paso que solo arrastra el error, la app responde “Casi” y da **otra oportunidad**. Si eligen un paso correcto, dice que está bien y también da otra oportunidad.
  - Al terminar, cada paso queda etiquetado: **aquí empieza**, **arrastra el error** o correcto (en verde).
  - El puntaje separa lo encontrado **a la primera** de lo encontrado **con pista**. La barra de progreso usa naranja para “con pista”.
- Panel del tutor: la sección de Detective muestra los aciertos a la primera y los que fueron con pista.

## [2.0.0] · 2026-10-31

Fase 2. Hay más formas de explicar cada tema y la app mide cuáles le funcionan a la alumna.

### Agregado
- **8 explicaciones nuevas.** Con ellas, los seis temas tienen los cuatro enfoques: historia, visual, paso a paso y patrón.
  - Sumar y restar con negativos: *Restar es sumar el contrario* (paso a paso) y *¿Qué pasa si sigo restando?* (patrón).
  - El punto decimal: *Kilómetros, metros y milímetros* (historia).
  - Qué es un exponente: *La tabla que se duplica* (patrón).
  - Regla de los signos: *Pinta los signos dobles* (visual).
  - Notación científica: *¿En qué casilla cae la primera cifra?* (visual) y *El mismo 8.1, distintos tamaños* (patrón).
- **Pruébalo.** Al final de cada explicación hay 3 ejercicios ligados a ella, con retroalimentación inmediata. Se registra el acierto que obtiene justo después de leer cada explicación.
- **Detective de errores** (`#/detective`). Muestra ejercicios ya resueltos con un paso equivocado, y la alumna debe encontrar cuál es. Hay 17 tipos de error escondido, basados en sus errores reales, y aparecen con más frecuencia los que ella comete más.
- **Repaso de mis errores** (`#/practica/errores`). Arma una ronda de 8 ejercicios con los tipos que más le han costado en sus últimos 60 intentos.
- **Videos específicos por subtema.** Son 26 enlaces directos a YouTube, agrupados por subtema (por ejemplo: Con paréntesis, Exponente negativo, División, Suma y resta). Los enlaces de búsqueda por canal se conservan en el grupo "Más canales".
- **Panel del tutor**
  - Gráfica de evolución por día con el porcentaje de aciertos de cada tema del examen y la meta de 8. Tiene tooltip y vista de tabla.
  - Tendencia de cada error, que compara la primera mitad de los ejercicios con la segunda (bajando / subiendo).
  - Efectividad por tipo de explicación: compara lo que ella dice (valoración) con su acierto en "Pruébalo".
  - Detalle por explicación con su valoración, el resultado de Pruébalo y cuántas veces la abrió.
  - Sección de Detective: qué errores reconoce cuando los ve resueltos.
  - Botón al informe imprimible.
- **Informe para adecuar material** (`#/informe`). Resume cómo aprende mejor, qué domina, qué le cuesta, sus errores frecuentes con su tendencia, recomendaciones automáticas por tipo de error y de enfoque, y las notas del tutor. Se puede imprimir o guardar como PDF.
- **Plan hasta el martes**: el domingo incluye el Detective de errores y el lunes el Repaso de mis errores.
- Sección **Entrenamientos especiales** en Práctica y tarjeta del informe en Más.
- Archivos nuevos: `js/content-f2.js` y `js/detective.js`.

### Cambiado
- El indicador de dominio (puntos verdes) ya no cuenta los ejercicios del Detective, porque miden si reconoce errores, no si resuelve.
- Las estadísticas del panel separan los ejercicios que ella resuelve de los del Detective.
- Las valoraciones de videos usan un identificador estable basado en la URL. Las valoraciones anteriores se conservan.
- Caché del service worker: `brujula-v2.0.0`.

### Corregido
- La etiqueta de la meta en la gráfica ya no se encima con las etiquetas de las líneas.
- El tooltip de la gráfica ya no se sale de la pantalla en celular.
- La tabla de posiciones de *¿En qué casilla cae…?* cabe completa en pantallas de 360 px.

## [1.0.2] · 2026-10-31

### Agregado
- Pantalla "Algo salió mal": cuando falla algo, muestra el error, la versión y el navegador en lugar de dejar la pantalla en blanco.
- Número de versión visible en **Más**.

### Cambiado
- Los archivos se cargan con `?v=` para que el navegador no use copias viejas.
- Caché del service worker: `brujula-v1.0.2`.

### Corregido
- Las tablas del panel del tutor ya no se salen de la pantalla en celular.

### Conocido
- Hubo un reporte de pantalla en blanco al abrir el Diagnóstico desde el plan que no se ha podido reproducir. La pantalla de error de esta versión permite diagnosticarlo.

## [1.0.0] · 2026-10-30

Fase 1. Primera versión, enfocada en el examen del martes 3 de noviembre.

### Agregado
- PWA en HTML/CSS/JS sin dependencias. Funciona sin conexión, se puede instalar y tiene modo claro y oscuro.
- Seis temas: tres del examen (regla de los signos, leyes de los exponentes y notación científica) y tres fundacionales (sumar y restar con negativos, el punto decimal y las potencias de 10, y qué es un exponente).
- 25 explicaciones de cuatro tipos, con valoración "Sí / Más o menos / No" y videos de varios canales.
- Práctica con 22 tipos de ejercicio generados al azar. Detecta 29 tipos de error específicos y enlaza cada uno a la explicación que lo resuelve. La práctica se adapta según los errores.
- Diagnóstico corto (12 ejercicios) que propone una ruta de estudio.
- Simulacro de examen (15 ejercicios, calificación sobre 10, revisión al final).
- Laboratorio con seis interactivos: recta numérica, fichas, mover el punto, escalera de potencias de 10, expansor de potencias y −3² contra (−3)².
- Plan de tres días que se marca solo.
- Panel del tutor: acierto por tema, errores repetidos, valoraciones por tipo de explicación, comparación por su cuenta / con tutor, simulacros y notas.
- Datos solo en el dispositivo, con respaldo JSON, importación que combina sin duplicar, exportación CSV, solicitud de almacenamiento persistente y una guía de prácticas para no perder datos.

[2.0.0]: #200--2026-10-31
[1.0.2]: #102--2026-10-31
[1.0.0]: #100--2026-10-30
