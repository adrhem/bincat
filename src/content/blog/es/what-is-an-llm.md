---
title: "Qué es un LLM: qué hace bien y qué NO hace"
description: "Un modelo de lenguaje no es una calculadora ni una enciclopedia infalible. Entender que predice patrones —y no verdades— cambia por completo dónde conviene usarlo en tu trabajo."
pubDate: 2026-12-30
tags: ["ia", "procesos", "llm"]
draft: false
---

> **Serie: IA práctica para procesos (Parte 1 de 12)**
> Esta serie está escrita para personas que gestionan negocios, trabajan en oficina o estudian en la universidad y quieren usar inteligencia artificial con criterio real —no para coleccionar trucos de *prompts* ni generar imágenes para redes, sino para ordenar trabajo, evitar errores caros y construir procesos que sí aguanten el lunes por la mañana.

![Ilustración editorial de un escritorio donde documentos desordenados fluyen hacia tarjetas ordenadas mediante arcos punteados, mientras una calculadora clásica descansa aparte en la esquina derecha](/images/blog/what-is-an-llm/cover.webp)

Lunes a las nueve de la mañana, cierre de mes. Tienes en el correo dieciocho mensajes de proveedores con facturas adjuntas, aclaraciones sueltas en el cuerpo del texto (*«ojo, este mes subió el flete»*, *«te debo la nota de crédito del pedido anterior»*) y un archivo de gastos de caja chica con descripciones escritas a las prisas.

Alguien en la oficina —o tú mismo, con el café todavía tibio— copia todo ese bloque de texto, lo pega en un chat de IA y escribe: *«Resume esto, dime cuánto debemos en total y revisa que no haya cobros duplicados»*. En cuatro segundos aparece una respuesta impecable, con viñetas ordenadas, tono ejecutivo y una cifra exacta al centavo.

El problema es que esa suma puede estar mal por 270 pesos. Y no hay ninguna señal de alarma en la pantalla.

Cuando alguien te vende la inteligencia artificial como un «cerebro digital que todo lo sabe», ese error se siente como una traición o un fallo raro del programa. Cuando entiendes qué es realmente un **LLM**, te das cuenta de que el sistema hizo exactamente aquello para lo que fue diseñado.

## Qué es un LLM, sin humo ni jerga de más

Las siglas **LLM** vienen de *Large Language Model* (modelo grande de lenguaje). Es la tecnología que está detrás de herramientas como ChatGPT, Claude o Gemini.

La definición corta, sin adorno: **un LLM es un motor probabilístico de patrones de texto**. No es una base de datos de hechos verificados, no es un buscador con criterio propio y tampoco es una hoja de cálculo disfrazada de chat.

Si quieres una imagen mental que te sirva para toda esta serie, quédate con esta:

> **Un LLM es como un analista rapidísimo que ha leído millones de documentos y predice la continuación más probable de cualquier texto, pero no tiene calculadora ni memoria permanente.**

Para entender por qué importa esa distinción, basta mirar qué pasa por dentro cuando escribes una pregunta. El modelo divide tu texto en pequeñas piezas llamadas **tokens** (palabras, sílabas o signos de puntuación) y, a partir de patrones aprendidos durante su entrenamiento, calcula qué pieza tiene más probabilidad de venir después. Luego repite el proceso, pieza por pieza, a toda velocidad.

No «piensa» el resultado de una suma como tú en una libreta ni consulta un registro oficial en el fondo de su cabeza. Estima qué respuesta encaja mejor con el patrón de todo lo que le diste y de todo lo que leyó alguna vez.

![Diagrama que muestra cómo un LLM estima la siguiente pieza de texto por probabilidad en vez de calcular, y cómo eso separa las tareas donde brilla de aquellas donde engaña](/images/blog/what-is-an-llm/diagram-es.svg)

A primera vista suena limitado, casi decepcionante. ¿Cómo algo que «solo predice la siguiente pieza de texto» puede resumir un contrato de veinte páginas, ordenar quejas de clientes o escribir fórmulas de Excel? Porque en el lenguaje humano hay muchísima estructura escondida. Aprender a continuar texto con suficiente escala obliga al modelo a capturar formatos, relaciones, intenciones y estilos.

Pero esa misma mecánica trae una factura inevitable.

## Por qué inventa cosas con total seguridad

En la industria se les llama **alucinaciones**, aunque la palabra confunde un poco: suena a que el sistema «se volvió loco» por un momento o a que te está mintiendo a propósito.

No te miente. Para mentir habría que saber primero cuál es la verdad y elegir ocultarla. Un LLM no funciona así: genera la continuación más verosímil que encaje con tu petición.

Piensa en dos escenas muy comunes:

1. **En la oficina o en una PyME:** pegas catorce líneas de gastos y le preguntas el total con IVA incluido. Si el chat no está usando una herramienta externa de cálculo por detrás, el modelo predice un número que *se parece* al total correcto —mismo orden de magnitud, dos decimales, signo de pesos, redacción segurísima— pero puede bailar un par de dígitos sin inmutarse.
2. **En la universidad:** son las 11:40 de la noche, te faltan tres referencias bibliográficas en formato APA para tu trabajo y le pides al chat «dame tres artículos académicos reales sobre rotación de personal en PyMEs mexicanas». El modelo te entrega autores con nombres perfectamente creíbles, títulos que suenan a revista indexada, años plausibles y números de volumen… de artículos que jamás existieron.

No es un defecto accidental que alguien olvidó arreglar; es la consecuencia directa de optimizar para fluidez y verosimilitud. Si la instrucción le pide un dato exacto que no está en el texto que le entregaste —o un cálculo largo hecho «de memoria»—, el modelo no siente vergüenza por no saber: rellena el hueco con lo más probable.

*(Un matiz honesto antes de que alguien levante la mano: algunas plataformas modernas ya conectan el modelo con buscadores web o con pequeños programas de cálculo cuando detectan una operación. Eso mejora bastante los resultados, pero no cambia lo esencial: ahí quien hizo bien la suma no fue el modelo de lenguaje, sino la herramienta exacta que le pusieron al lado. Veremos cómo funciona esa mancuerna en las siguientes entregas).*

## Qué hace extraordinariamente bien (y dónde te mete en problemas)

Una vez que dejas de pedirle certezas absolutas y empiezas a usarlo como lector y ordenador de información caótica, el panorama cambia por completo.

### Donde un LLM sí brilla

- **Resumir información larga y desordenada:** pasar un hilo interminable de veinticinco correos con un proveedor o una junta grabada de una hora a una lista corta de acuerdos, responsables y dudas abiertas.
- **Clasificar texto humano:** tomar cien comentarios de clientes, tickets de soporte o conceptos raros del estado de cuenta bancario (`AMZN MKTP`, `SERV NUBE MX`, `PAGO PAQ`) y agruparlos en las categorías de tu negocio para que tú solo revises los casos dudosos.
- **Extraer datos de texto libre hacia una tabla:** leer correos mal redactados donde cada cliente manda sus datos en un orden distinto y acomodarlos en columnas parejas (*nombre, pedido, fecha, observación*).
- **Proponer borradores y traducciones de formato:** redactar la primera versión de un correo incómodo, armar un checklist inicial o **escribirte la fórmula de Excel** para que sea Excel —y no el chat— quien haga las cuentas.

Fíjate qué tienen en común las cuatro tareas: la entrada es desordenada, existen muchas formas válidas de entregar un buen resultado y **tú puedes revisar la salida en segundos con una lectura rápida**.

### Donde NO conviene confiar en él por sí solo

- **Cuentas exactas y conciliaciones:** sumar decenas de importes, prorratear descuentos, calcular nóminas, comisiones o impuestos directamente en la respuesta del chat.
- **Validaciones críticas sin fuente:** verificar si un artículo de ley sigue vigente, confirmar una fecha límite oficial o auditar que dos reportes cuadren al centavo.
- **Hechos recientes o citas precisas «de memoria»:** precios actuales, estadísticas del trimestre pasado, normativa local o bibliografía académica que no le hayas adjuntado tú mismo.
- **Recordar tus procesos si no se los entregas:** un LLM no «conoce tu empresa» ni se acuerda de lo que acordaron el mes pasado por el simple hecho de haberlo platicado en otro chat. Si no está sobre la mesa en esa sesión, para el modelo no existe.

## La regla práctica para decidir en diez segundos

No necesitas memorizar listas técnicas. Antes de pegar algo en un chat de IA, hazte dos preguntas rápidas:

1. **¿La entrada es caótica y hay varias respuestas buenas posibles?** Si sí, un LLM probablemente te ahorre mucho trabajo.
2. **¿Existe una sola respuesta exacta y equivocarse por un dígito o un dato rompe el proceso?** Si sí, **no le dejes la última palabra al modelo**. Úsalo, si acaso, para preparar los datos o construir la fórmula, pero deja la ejecución exacta a una herramienta diseñada para no improvisar.

El error clásico en el trabajo «godínez» y en negocios pequeños no es usar IA; es usarla al revés: redactar manualmente correos repetitivos mientras se le pide al chat que sume los gastos del mes.

## Tu tabla rápida para esta semana

Guarda esta referencia para tu operación de los próximos días. Es un filtro sencillo entre tareas donde un LLM te quita peso de encima y tareas donde te fabrica un problema silencioso:

| # | Tareas donde un LLM SÍ brilla | Tareas donde te mete en problemas si confías a ciegas |
| :-: | :--- | :--- |
| **1** | Resumir un hilo largo de correos o una minuta desordenada en acuerdos y pendientes. | Sumar 40 recibos o facturas pegados en texto y pasar el total directo a pagos. |
| **2** | Clasificar gastos, quejas o solicitudes de clientes en 5–8 categorías claras. | Calcular impuestos, retenciones, descuentos escalonados o finiquitos sin fórmula verificada. |
| **3** | Convertir mensajes de WhatsApp o correos informales en una tabla ordenada para copiar a Excel. | Pedirle citas bibliográficas, leyes o artículos normativos «de memoria» sin darle el documento. |
| **4** | Pedirle que te explique o redacte una fórmula de Excel (`BUSCARX`, `SUMAR.SI.CONJUNTO`) que luego tú pruebas en tu hoja. | Auditar si dos archivos de inventario o conciliación bancaria cuadran al centavo. |
| **5** | Armar el primer borrador de un correo difícil, un reporte semanal o el esquema de una entrega universitaria. | Dar por hecho que recuerda tus precios, políticas o excepciones internas de chats anteriores. |

La próxima vez que abras un chat de IA en la semana, mira primero la columna derecha antes de presionar Enter. Solo con eso evitas la mayoría de los sustos.

---

### Qué sigue

Si un LLM es probabilístico y no sirve para garantizar exactitud ni repetibilidad, ¿qué herramienta sí está hecha exactamente para eso? Una que ya usas todos los días, aunque rara vez la llamemos por su nombre técnico: el **algoritmo determinista**.

En la **Parte 2** veremos por qué separar lo probabilístico de lo determinista es la brújula principal de toda esta serie —y cómo combinarlos para que la IA haga el trabajo sucio sin romper tus números.

---

## Transparencia y recursos

- **Versión en video:** *Próximamente en YouTube* *(se añadirá el enlace aquí en cuanto esté publicado, producido a partir de este artículo)*.
- **Diagrama explicativo:** [`diagram-es.svg`](/images/blog/what-is-an-llm/diagram-es.svg), creado manualmente en SVG para este artículo.

<details>
<summary>Ver herramientas y prompts usados en imágenes y video</summary>

- **Imagen de portada** (`Nano Banana / image-generator`):
  > Minimalist editorial illustration in modern magazine style (similar to Stripe Press and The New Yorker editorial art), wide 16:9 composition, strictly no text, no letters, and no numbers anywhere in the image. On a clean warm off-white desk seen from a gentle elevated angle, a chaotic stack of loose paper invoices, scattered sticky notes, and folders on the left flows into an orderly sequence of neatly sorted index cards and structured document sheets in the center, linked by subtle emerald-teal dotted arcs (#2eae82 and #2f8574) suggesting pattern prediction. Resting slightly apart on the far right corner, clearly separate from the document flow, sits a classic charcoal-gray mechanical desk calculator with a small ceramic coffee cup beside it. Clean geometric shapes, soft matte paper grain texture, muted slate (#23252b), warm cream (#f7f5f0), emerald teal (#2eae82), and subtle terracotta accents. No glowing neon, no sci-fi brains, no robots, no typography or illegible text.
- **Video de YouTube:** *Pendiente de producción (se documentará herramienta y prompt exacto aquí en cuanto se publique)*.

</details>
