---
title: "Qué es un LLM: qué hace bien y qué NO"
description: "Un modelo de lenguaje no es una calculadora ni una enciclopedia infalible. Entender que predice patrones —y no verdades— cambia por completo dónde conviene usarlo en tu trabajo."
pubDate: 2026-12-30
tags: ["ia", "procesos", "llm"]
draft: false
audioUrl: "https://media.bincat.me/blog/what-is-an-llm/audio-es.mp3"
audioDuration: "16 min"
---

> **Serie: IA práctica para procesos (Parte 1 de 12)**
> Esta serie está escrita para personas que gestionan negocios, trabajan en oficina o estudian en la universidad y quieren usar inteligencia artificial con criterio real —no para coleccionar trucos de *prompts* ni generar imágenes para redes, sino para ordenar trabajo, evitar errores caros y construir procesos que sí aguanten el lunes por la mañana.

![Ilustración editorial de un escritorio donde documentos desordenados fluyen hacia tarjetas ordenadas mediante arcos punteados, mientras una calculadora clásica descansa aparte en la esquina derecha](/images/blog/what-is-an-llm/cover.webp)

Lunes a las nueve de la mañana, cierre de mes. Tienes en el correo dieciocho mensajes de proveedores con facturas adjuntas, aclaraciones sueltas en el cuerpo del texto (*«ojo, este mes subió el flete»*, *«te debo la nota de crédito del pedido anterior»*) y un archivo de gastos de caja chica con descripciones escritas con las patas.

Alguien en la oficina —o tú mismo, con el café todavía tibio— copia todo ese bloque de texto, lo pega en un chat de IA y escribe: *«Resume esto, dime cuánto debemos en total y revisa que no haya cobros duplicados, no cometas errores»*. En cuatro segundos aparece una respuesta impecable, con viñetas ordenadas, tono ejecutivo y una cifra exacta al centavo, sin despeinarse.

El problema es que esa suma puede estar mal por 270 pesos. Y no hay ninguna señal de alarma en la pantalla.

He visto este mismo tropiezo trabajando tanto en agencias mexicanas como en equipos de ingeniería en empresas FAANG en Estados Unidos: cuando te venden la inteligencia artificial como un «cerebro digital que todo lo sabe», ese error se siente como una traición o un fallo raro del programa. Cuando entiendes qué es realmente un **LLM**, te das cuenta de que el sistema hizo exactamente aquello para lo que fue diseñado.

## Qué es un LLM, al chile

Las siglas **LLM** vienen de *Large Language Model* (modelo grande de lenguaje). Es la tecnología que está detrás de herramientas como ChatGPT, Claude o Gemini.

En corto: **un LLM es un motor probabilístico de patrones de texto**. No es una base de datos de hechos verificados, no es un buscador con criterio propio y tampoco es una hoja de cálculo disfrazada de chat.

Si quieres una imagen mental que te sirva para toda esta serie, quédate con esta:

> **Un LLM es como una persona muy inteligente, veloz, que ha leído millones de libros e intenta predecir lo que sigue de cualquier cosa que le escribas o digas; pero no tiene calculadora ni se acuerda de ti en la siguiente conversación.**

Para entender por qué importa esa distinción, basta mirar qué pasa por dentro cuando escribes una pregunta. El modelo divide tu texto en pequeñas piezas llamadas **tokens** (palabras, sílabas o signos de puntuación) y, a partir de patrones aprendidos durante su entrenamiento, calcula qué pieza tiene más probabilidad de venir después. Luego repite el proceso, pieza por pieza, a toda velocidad.

No «piensa» el resultado de una suma como tú en una libreta ni consulta un registro oficial en el fondo de su cabeza. Estima qué respuesta encaja mejor con el patrón de todo lo que le diste y de todo lo que leyó alguna vez.

*(Un paréntesis práctico sobre tokens: mucha gente duda si conviene escribirle en inglés en vez de español porque el español suele dividirse en un poco más de tokens. En la práctica, para tu trabajo diario no hace ninguna diferencia real. Yo trabajo con IA en español todo el tiempo —y hasta armo instrucciones donde le pido comentarios listos para copiar en ambos idiomas—; vale mucho más pensar y leer con claridad en el idioma donde te sientes cómodo que pelearte con el inglés por ahorrar unos cuantos tokens).*

![Infografía editorial que muestra cómo un LLM toma una frase incompleta, estima probabilidades para la siguiente pieza de texto y no tiene calculadora](/images/blog/what-is-an-llm/predict-es.svg)

A primera vista suena limitado, casi decepcionante. ¿Cómo algo que «solo predice la siguiente pieza de texto» puede resumir un contrato de veinte páginas, ordenar quejas de clientes, hacer mi tarea o escribir fórmulas de Excel? Porque en el lenguaje humano hay muchísima estructura escondida. Aprender a continuar texto con suficiente escala obliga al modelo a capturar formatos, relaciones, intenciones y estilos.

Pero esa misma mecánica trae una factura inevitable.

## Por qué inventa cosas con total seguridad

En la industria se les llama **alucinaciones**, aunque la palabra confunde un poco: suena a que el sistema «se volvió loco» por un momento o a que te está mintiendo a propósito.

No te miente. Para mentir habría que saber primero cuál es la verdad y elegir ocultarla. Un LLM no funciona así: genera la continuación más verosímil que encaje con tu petición.

Piensa en dos escenas muy comunes:

1. **En la oficina o en una PyME:** pegas catorce líneas de gastos y le preguntas el total con IVA incluido. Si el chat no está usando una herramienta externa de cálculo por detrás, el modelo predice un número que *se parece* al total correcto —mismo orden de magnitud, dos decimales, signo de pesos, redacción segurísima— pero puede fallar un par de dígitos sin inmutarse.
2. **En la universidad:** son las 11:40 de la noche, te faltan tres referencias bibliográficas en formato APA para tu trabajo y le pides al chat «dame tres artículos académicos reales sobre rotación de personal en PyMEs mexicanas». El modelo te entrega autores con nombres perfectamente creíbles, títulos que suenan a revista indexada, años plausibles y números de volumen… de artículos que jamás existieron.

No es un defecto accidental que alguien olvidó arreglar; es la consecuencia directa de optimizar para fluidez y verosimilitud. Si la instrucción le pide un dato exacto que no está en el texto que le entregaste —o un cálculo largo hecho «de memoria»—, el modelo no siente vergüenza por no saber: rellena el hueco con lo más probable.

*(Un matiz honesto antes de que alguien levante la mano: algunas plataformas modernas ya conectan el modelo con buscadores web o con pequeños programas de cálculo cuando detectan una operación. Eso mejora bastante los resultados, pero no cambia lo esencial: ahí quien hizo bien la suma no fue el modelo de lenguaje, sino la herramienta exacta que le pusieron al lado. Veremos cómo funciona esa mancuerna en las siguientes entregas).*

## Qué hace muy bien (y dónde te mete en problemas)

En cuanto dejas de pedirle certezas absolutas y lo pones a hacer lo que sí sabe —leer y ordenar texto hecho un desmadre—, cambia la película por completo.

Un ejemplo real que hice hace poco: estaba investigando a mi público objetivo para una app de facturación. Usé Gemini para explorar Google Trends, luego busqué manualmente «factura» en TikTok, pegué esos resultados desordenados en el mismo chat y le pedí una aproximación de tendencias y qué conclusiones podía sacar. Ahí el modelo brilló porque no le pedí una cifra determinista ni un estudio estadístico exacto: le entregué ruido humano y le pedí una brújula rápida.

### Donde un LLM sí brilla

- **Resumir información larga y desordenada:** pasar un hilo eterno de veinticinco correos con un proveedor o una junta de una hora a una lista corta de acuerdos, responsables y pendientes.
- **Clasificar texto humano:** agarrar cien comentarios de clientes, tickets de soporte o conceptos raros del estado de cuenta bancario (`AMZN MKTP`, `SERV NUBE MX`, `PAGO PAQ`) y acomodarlos en tus categorías para que tú solo revises los casos dudosos.
- **Sacar datos de texto libre hacia una tabla:** leer correos o mensajes de WhatsApp donde cada cliente manda sus datos como Dios le dio a entender y dejarlos en columnas parejas (*nombre, pedido, fecha, observación*).
- **Destrabar borradores y fórmulas:** redactar la primera versión de un correo incómodo, armar un checklist inicial o **escribirte la fórmula de Excel** para que sea Excel —y no el chat— quien haga las cuentas.

Fíjate qué tienen en común las cuatro: la entrada viene desordenada, hay muchas formas válidas de entregar un buen resultado y **tú puedes validar la salida en segundos con una leída rápida**.

### Donde NO conviene soltarle las riendas

- **Cuentas exactas y conciliaciones:** sumar decenas de importes, prorratear descuentos, calcular nóminas, comisiones o impuestos directo en la respuesta del chat.
- **Validaciones críticas sin fuente:** revisar si un artículo de ley sigue vigente, confirmar una fecha límite oficial o auditar que dos reportes cuadren al centavo.
- **Datos recientes o citas precisas «de memoria»:** precios actuales, cifras del trimestre pasado, normativa local o bibliografía académica que no le hayas adjuntado tú mismo.
- **Suponer que recuerda tus procesos:** un LLM no «conoce tu empresa» ni se acuerda de la excepción que platicaron el mes pasado en otro chat. Si no está sobre la mesa en esta conversación, para el modelo no existe.

## La regla rápida para decidir en diez segundos

No hace falta memorizar reglas técnicas. Antes de pegar algo en el chat, hazte dos preguntas:

1. **¿La entrada es caótica y hay varias respuestas buenas posibles?** Si sí, un LLM probablemente te va a quitar un peso de encima.
2. **¿Hay una sola respuesta exacta y equivocarse por un dígito o un dato rompe el proceso?** Si sí, **no le dejes la última palabra al modelo**. Úsalo, si acaso, para ordenar los datos o proponer la fórmula, pero deja el cálculo exacto a una herramienta hecha para no improvisar.

El error clásico en la oficina «godínez» y en negocios pequeños no es usar IA; es usarla al revés: redactar a mano los mismos correos de siempre mientras se le pide al chat que sume los gastos del mes.

## Tu filtro rápido para esta semana

Guarda esta lámina para tu operación de los próximos días. Es el resumen visual entre tareas donde un LLM te saca del apuro y tareas donde te fabrica un problema silencioso:

![Infografía comparativa de cinco tareas semanales donde un LLM sí brilla frente a cinco donde confiar a ciegas genera errores](/images/blog/what-is-an-llm/yes-no-es.svg)

**Te dejo un reto corto esta semana:** la próxima vez que abras un chat de IA, échale un ojo primero al lado rojo antes de dar Enter. Y si quieres contarme cómo te fue —en qué tarea sí te quitó chamba de encima o cuál ha sido la alucinación más descarada que te ha aventado una IA en el trabajo—, déjalo en los comentarios de [YouTube (@bincatme)](https://www.youtube.com/@bincatme) o escríbeme por [LinkedIn](https://www.linkedin.com/in/adrhem/). Leer casos reales me sirve muchísimo para afinar las siguientes entregas.

---

### Qué sigue

Si un LLM es probabilístico y no sirve para garantizar exactitud ni repetibilidad, ¿qué herramienta sí está hecha justo para eso? Una que ya usas todos los días, aunque nadie en la oficina la llame por su nombre técnico: el **algoritmo determinista**.

En la **Parte 2** veremos por qué separar lo probabilístico de lo determinista es la brújula de toda esta serie —y cómo juntarlos para que la IA haga la talacha desordenada sin romper tus números.

---

## Transparencia y recursos

- **Versión en audio (podcast):** disponible arriba en este artículo (16 min) y próximamente en [YouTube Podcasts (@bincatme)](https://www.youtube.com/@bincatme) *(generado con Google NotebookLM a partir de este texto)*.
- **Diagramas explicativos:** [`predict-es.svg`](/images/blog/what-is-an-llm/predict-es.svg) y [`yes-no-es.svg`](/images/blog/what-is-an-llm/yes-no-es.svg), generados en SVG editorial para este artículo.

<details>
<summary>Ver herramientas y prompts usados en imágenes, diagramas y audio</summary>

- **Imagen de portada** (`Nano Banana / image-generator`):
  > Minimalist editorial illustration in modern magazine style (similar to Stripe Press and The New Yorker editorial art), wide 16:9 composition, strictly no text, no letters, and no numbers anywhere in the image. On a clean warm off-white desk seen from a gentle elevated angle, a chaotic stack of loose paper invoices, scattered sticky notes, and folders on the left flows into an orderly sequence of neatly sorted index cards and structured document sheets in the center, linked by subtle emerald-teal dotted arcs (#2eae82 and #2f8574) suggesting pattern prediction. Resting slightly apart on the far right corner, clearly separate from the document flow, sits a classic charcoal-gray mechanical desk calculator with a small ceramic coffee cup beside it. Clean geometric shapes, soft matte paper grain texture, muted slate (#23252b), warm cream (#f7f5f0), emerald teal (#2eae82), and subtle terracotta accents. No glowing neon, no sci-fi brains, no robots, no typography or illegible text.
- **Diagramas editoriales SVG** (`Antigravity / Gemini` — iteración final tras separar el diagrama original y cambiar el estilo):
  > Simplifica el diagrama mental para que tenga menos texto y separa los conceptos en dos SVG editoriales bilingües (ES/EN) con estilo viñeta / Pictoline geométrico (fondo papel crema `#f7f5f0`, trazos gruesos `#1b1c20`, sombras sólidas desplazadas, paleta esmeralda `#2eae82`, terracota `#e05a3a` y mostaza `#f4c452`, nada de tarjetas genéricas de software):
  > 1. `predict-es.svg` / `predict-en.svg`: solo la entrada incompleta → estimación de probabilidades de la siguiente pieza de texto → remate visual de «sin calculadora» con ilustración vectorial de calculadora tachada.
  > 2. `yes-no-es.svg` / `yes-no-en.svg`: filtro semanal comparativo en dos columnas («SÍ brilla aquí» vs. «NO confíes a ciegas») con 5 tareas cortas, mini-íconos vectoriales y franja inferior con la regla rápida de 10 segundos.
- **Audio / Podcast** (`Google NotebookLM — Audio Overview`):
  > Conversación directa y práctica en español latinoamericano (sin sonar corporativos ni exagerar con "la revolución de la IA") dirigida a dueños de PyMEs, gente de oficina y estudiantes universitarios. Aterricen rápido la analogía central (alguien muy veloz que leyó millones de libros pero no tiene calculadora ni se acuerda de ti en el siguiente chat), expliquen por qué las alucinaciones no son "mentiras" sino predicción verosímil, mencionen brevemente el paréntesis de que no hace falta escribirle en inglés por los tokens y el ejemplo real de la app de facturación con Google Trends y TikTok, y cierren con la regla de 10 segundos y el reto de revisar el filtro rojo/verde esta semana. Manténganlo ágil, cercano y alrededor de 6–8 minutos.

</details>
