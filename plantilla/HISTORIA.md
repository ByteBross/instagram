# La historia de la cuenta

Los reels de @by.xperiencestudio cuentan una misma historia que continúa semana a semana.
Cada episodio es un problema real de un negocio y su solución, visto desde el profesional o desde el cliente.

## Reglas

- Los personajes son ficticios. Sus precios, mensajes y reseñas son ejemplos del cuento, nunca clientes, testimonios o cifras reales de Xperience Studio.
- Cada episodio se entiende solo, pero no contradice a los anteriores.
- Los episodios de una misma semana cuentan la misma situación desde puntos de vista distintos.
- Sin logotipo y sin línea de tiempo. La marca solo al final: `@by.xperiencestudio`.
- La venta, si aparece, va en el pie, no en la historia.

## Personajes

Parámetros para `char()` de `chars.js`. Desde el 30 nov 2026 también están en `cast` (`cast.paco('id', {...})`): úsalo siempre para que cada personaje salga igual.

| Personaje | Quién es | Parámetros |
|---|---|---|
| **Lucía** | Clienta. Práctica, quiere respuestas rápidas y claras. | `skin:'#f0c4a0', shirt:'#e2481b', hair:'#3a2a1e', style:'bob'` |
| **Paco** | Fontanero. Trabaja muy bien, contesta rápido, le daba corte pedir reseñas. | `skin:'#f2d0b0', shirt:'#17130a', pants:'#4d4740', style:'none', cap:'#e2481b'` |
| **Carmen** | Peluquera, dueña de «Peluquería Carmen». Iba desbordada con los mensajes. | `skin:'#f0c4a0', shirt:'#e2481b', hair:'#3a2a1e', style:'bun'` |
| **Marta** | Clienta, vecina de Lucía. Mira las reseñas antes de llamar a nadie. | `skin:'#c98f66', shirt:'#5e7a6a', hair:'#7a3b1e', style:'curly'` |
| **Antonio** | Cliente mayor, gafas y bigote. Escribe en caliente cuando algo sale mal. | `skin:'#eac3a0', shirt:'#4d5863', pants:'#6b655c', hair:'#b5aea3', style:'short', glasses:true, mustache:'#948c80'` |
| Fontanero 1 | Secundario. Contesta dos días tarde. | `skin:'#e9b98f', shirt:'#6f7d8c', style:'none', cap:'#4d5863'` |
| Fontanero 2 | Secundario. Nunca da precio («depende, llámame»). | `skin:'#c98f66', shirt:'#b89b6a', style:'none', cap:'#8c7446'` |
| Clientes de Carmen | Secundarios, sin nombre. | pelo `short` o `curly`, camiseta `#6f7d8c`, con `cape:'#ffffff'` en el sillón |
| Laura | Secundaria (solo carrusel). Novia a la que Carmen manda un presupuesto. | `skin:'#f2d0b0', shirt:'#e9b9a3', hair:'#b07a3e', style:'bob'` |
| Clientas de la agenda de Carmen | Secundarias, solo nombres en agendas y chats: Pilar, Rosa, Inés, Marisa, Ana, Elena, Sonia. Rosa es la que recibe el recordatorio y la que cancela la víspera. | — |
| Vecina | Secundaria sin nombre (ep. 11). Busca «fontanero» en el móvil y no encuentra a Paco porque lo tenía guardado solo como «Paco». | `skin:'#f2d0b0', shirt:'#9aa88f', hair:'#d9b48a', style:'bob'` |
| Rafa, Pili, Juan | Secundarios, solo nombres en notificaciones (ep. 11): clientes nuevos que llegan a Paco recomendados. | — |

Escenarios ya dibujados: casa de Lucía (tubería, cuadro, cubo), peluquería de Carmen (espejo, estantería, sillón, mostrador con el móvil y reloj de pared: `salon()` en `escenas.js`, con cliente sentado o sillón vacío) y cocina (azulejos, armarios, fregadero y grifo que gotea: `kitchen()` en `escenas.js`). Desde el 14 dic también hay agenda de papel (`agenda()`) y cajas de regalo (`gift()`). Desde el 21 dic: lavacabezas atascado con agua que rebosa (`washbasin()`), lista de contactos del móvil con búsqueda (`contacts()`) y tarjeta de contacto para reenviar (`vcard()`, con `fwd` para «Reenviado» y `cls:'lg'` para la versión grande). Piezas comunes en `escenas.js`: tarjeta de reseña sin logotipos, notificación, chat, calendario, etiquetas y la animación base (`tick`).

## Episodios publicados

| Nº | Fecha | Título | Punto de vista | Qué pasa | Enseñanza |
|---|---|---|---|---|---|
| 1 | 24 nov 2026 | Lucía necesita un fontanero | Clienta | Lucía tiene una fuga y escribe a tres fontaneros. El primero contesta dos días después, el segundo no da precio y Paco responde en 10 minutos con precio (60 €) y cita. Llama a Paco. | No gana el más barato: gana quien contesta rápido, claro y con el siguiente paso. |
| 2 | 25 nov 2026 | Paco se va sin pedir la reseña | Profesional | Paco arregla la fuga de Lucía y se va sin pedir la reseña porque le da corte. Luego la pide en caliente, manda el enlace por WhatsApp y contesta a todas. Acaba con más estrellas y más llamadas. | Cómo pedir reseñas de Google sin que dé corte. |
| 3 | 27 nov 2026 | Carmen no da abasto | Profesional | Carmen corta el pelo mientras el móvil no para; cuando contesta, el cliente ya se ha ido a otra peluquería. Activa 4 ajustes de WhatsApp Business (bienvenida, ausencia, respuestas rápidas, catálogo) y el móvil responde solo. | WhatsApp Business puede contestar por ti. |
| 4 | 30 nov 2026 | Paco recibe su primera reseña de 1 estrella | Profesional | Paco tiene 23 reseñas de 5 estrellas y le llega una de 1 de Antonio («Vino, cobró y al día siguiente seguía goteando»). Su impulso es contestar en caliente («¡Eso es mentira!»): error. Respira y contesta en 4 pasos. Su respuesta: «Gracias por contarlo, Antonio. Siento que siga goteando. El sábado estaba en otra urgencia. Te llamo hoy y lo dejamos bien.» | Cómo contestar una reseña mala: gracias, reconoce sin discutir, explica en una frase, solución por privado. La respuesta la leen los que vienen detrás. |
| 5 | 2 dic 2026 | Marta mira las reseñas antes de llamar | Clienta | Marta, vecina de Lucía, tiene una fuga en la cocina. Mira las reseñas: el Fontanero 1 no contesta a ninguna; el Fontanero 2 contesta «Eso es mentira. A ver si pagas»; Paco contesta bien a la de Antonio. Marta llama a Paco: «si algo sale mal, este da la cara». | Una reseña mala no te hunde; una mala respuesta, sí. |
| 6 | 4 dic 2026 | Antonio escribió la reseña en caliente | Cliente enfadado | Paco le arregló el grifo a Antonio el viernes; el sábado volvió a gotear, Antonio llamó, nadie contestó (Paco estaba en otra urgencia) y escribió la reseña. Solo necesitaba que alguien le preguntara «¿todo bien?». Ahora Paco escribe al día siguiente de cada trabajo: «Hola, soy Paco. ¿Qué tal sigue el grifo? Si notas algo, me dices y me paso.» | Mensaje de seguimiento al día siguiente: los problemas le llegan a él y no a las reseñas. |
| 7 | 15 dic 2026 | La silla vacía | Profesional | En pleno diciembre, Lucía no se presenta a su cita de las 11:00 en la peluquería de Carmen y no avisa; esa misma mañana Carmen había dicho que no a tres clientas por no tener hueco. Pierde dos veces. Desde entonces, cada tarde: 1) mira la agenda de mañana, 2) manda un recordatorio con la respuesta rápida «/recordatorio» («Hola, [nombre] 👋 Te recuerdo tu cita mañana a las [hora]. ¿Me confirmas con un SÍ? Si no puedes venir, avísame y se lo doy a otra persona.»), 3) si alguien no puede, da el hueco a otra clienta (Marisa cancela, entra Inés). | Recordatorio la tarde antes con confirmación: 5 minutos al día y la silla llena. |
| 8 | 16 dic 2026 | Lucía dejó plantada a Carmen | Clienta | La misma cita desde el lado de Lucía: entre la cena de empresa, los regalos y el festival del cole se le olvidó. Le dio tanta vergüenza que no se atrevió ni a escribir y pensó «ya no vuelvo». Carmen le escribe ese mismo día, sin reproches: «Hola, Lucía. Hoy te esperaba a las 11. ¿Todo bien? Si quieres, te busco otro hueco 😊». Lucía pide cita para el martes y vuelve. | Si alguien te falla, no le riñas: escríbele. Recuperas la cita y la clienta. |
| 9 | 18 dic 2026 | La lista de espera | Clienta sin hueco | Marta quiere cortarse el pelo antes de Nochebuena y Carmen tiene la semana llena. Antes habría contestado «lo siento, no tengo hueco» y Marta se habría ido a otra peluquería. Ahora la apunta en su lista de espera (etiqueta «Lista de espera» de WhatsApp Business). La víspera, Rosa contesta al recordatorio que no puede ir; Carmen escribe a la lista («¡Se me ha liberado un hueco mañana a las 11! ¿Lo quieres?») y Marta contesta la primera. | Un «no hay hueco» no es un no: es un «te aviso». |
| 10 | 28 dic 2026 | Le salen 4 Pacos | Quien necesita un profesional (Carmen como clienta) | El martes 22, a dos días de Nochebuena, a Carmen se le atasca el lavacabezas con la agenda llena (10:00 Antonio, 11:00 Ana, 12:00 Elena, 13:00 Sonia). Antonio, desde el sillón: «Llama a Paco, el fontanero. ¡Es muy bueno!». Busca «Paco» en el móvil y le salen cuatro (Paco, Paco Bar, Paco Cuñado, Paco Fontanero). Paco, hace un mes, le había pedido que lo guardara como «Paco Fontanero» y le mandó su tarjeta para reenviar. Antonio se la reenvía («Toma, el de Paco»); Carmen pulsa y escribe a las 12:40; Paco contesta a las 12:50: «Me paso a las 15:00 y lo dejamos listo». | Si quieres que te recomienden, ponlo fácil: «Guárdame como [nombre] [oficio], que si no, luego no me encuentras». |
| 11 | 30 dic 2026 | «Me ha dado tu número un vecino» | Profesional | Paco oye esa frase casi todas las semanas (Rafa, Pili, Juan). Piensa en los que quisieron recomendarle y no le encontraron (la vecina busca «fontanero»: sin resultados). Ahora, al terminar cada trabajo, hace 3 cosas: 1) pide que le guarden como «Paco Fontanero», 2) manda su tarjeta para reenviar (quién es, qué arregla y su enlace de WhatsApp), 3) da las gracias a quien le recomienda («¡Gracias por pasarle mi contacto a tu vecina, Lucía!»). | Que te recomienden no es suerte: es ponerlo fácil. Tarjeta: «[Tu nombre] · [tu oficio] / [qué haces] / Escríbeme por WhatsApp: [tu enlace]» (wa.me/34 + número). |
| 12 | 1 ene 2027 | De 1 estrella a recomendarle | Cliente que recomienda (Antonio) | Hace un mes Antonio le puso 1 estrella a Paco; esta semana le ha conseguido una clienta (Carmen). Entre medias, Paco le llamó, volvió y lo dejó bien, y al día siguiente le preguntó «¿Qué tal sigue el grifo?» (Antonio: «¡Todo perfecto! Gracias por volver»). Cuando Carmen necesitó fontanero, Antonio no lo dudó y le reenvió la tarjeta en un toque. Esa tarde Paco le escribió: «Gracias por acordarte de mí, Antonio. ¡Feliz Navidad!». | A veces, el cliente que se quejó acaba siendo el que más te recomienda. Mensaje: «¡Gracias por acordarte de mí, [nombre]! Ya he hablado con [persona]. Aquí me tienes para lo que necesites». |

Estado actual: Paco tiene 23 reseñas de 5 estrellas y una de 1 (Antonio) contestada bien; manda un mensaje de seguimiento al día siguiente de cada trabajo y, desde el ep. 11, pide que le guarden como «Paco Fontanero», manda su tarjeta para reenviar y da las gracias a quien le recomienda. Antonio ya es cliente contento: Paco volvió y le dejó bien el grifo, y Antonio le ha recomendado a Carmen (ep. 10 y 12). No se ha contado si Antonio cambió su reseña. Carmen, además de peluquera, es clienta de Paco desde el 22 dic (lavacabezas atascado) y Antonio es cliente de su peluquería. Marta es clienta de Paco y, desde el ep. 9, también de Carmen. Carmen tiene el WhatsApp automatizado, manda recordatorios cada tarde y tiene lista de espera. Lucía es clienta satisfecha de Paco y clienta de Carmen (faltó a una cita en diciembre y volvió); le pasó el contacto de Paco a una vecina.

## Ideas para continuar

- El episodio 3 desde el lado del cliente: alguien escribe a Carmen a las 23:41 y recibe respuesta al momento.
- Enero: la cuesta de enero en la peluquería (huecos libres) y cómo llenarlos avisando a la lista de espera o a clientes que hace tiempo que no vienen.
- Marta compra un bono regalo para Lucía (enlaza con el carrusel de bonos del 15 dic).
- Lucía busca peluquería y encuentra (o no) a Carmen en Google Maps.
- Antonio vuelve a llamar a Paco (¿cambia la reseña él solo?). Ojo: la recomendación de Antonio ya se contó (ep. 10–12).
- Recomendación cruzada entre negocios del barrio: Carmen recomienda a Paco a sus clientas y Paco a Carmen (¿un cartel o QR en el mostrador?).
- Marta busca peluquería y no encuentra a Carmen en Google Maps (o la encuentra con horario mal puesto).
- Carmen manda presupuestos de novia y no le contestan (ya salió en carrusel; podría ser episodio).
- Carmen quiere que le reserven cita sin tener que contestar ella (agenda online con enlace; ojo: ya se usaron recordatorios y lista de espera).

## Temas ya usados en posts y carruseles (no repetir)

- Semana 9 nov: precio el mismo día, sin intermediarios, pago 50/50, «hacemos la web de tu negocio».
- Semana 16 nov: frases de web que convencen, Google Maps en 6 pasos, test de 30 segundos de tu web, ¿basta con Instagram?, ¿cuánto cuesta una web?
- Semana 23 nov: ¿hago la web yo o la encargo?, diccionario web sin palabras raras, checklist antes de encargar tu web (ilustrado con Carmen), pedir reseñas, WhatsApp Business, contestar rápido.
- Semana 30 nov: contestar una reseña mala (4 pasos), por qué importa cómo contestas (vista del cliente), mensaje de seguimiento al día siguiente del trabajo, festivos de diciembre: avisar del horario en 5 sitios (Google, WhatsApp, Instagram, web, puerta), presupuesto sin respuesta: 3 mensajes (días 2, 5 y 10). Carruseles ilustrados con Carmen y Laura.
- Semana 7 dic: no se publicó nada.
- Semana 21 dic (publicada del 28 dic al 1 ene): recomendaciones y boca a boca: «guárdame como [nombre] [oficio]», tarjeta para reenviar con enlace wa.me, dar las gracias a quien te recomienda (reels 10–12); las 6 fotos que tu ficha de Google necesita (carrusel con Carmen, Paco y Lucía); «¿me haces un descuentillo?»: 3 respuestas sin bajar el precio y decir el precio sin pedir perdón (carrusel con Paco, Carmen, Lucía y Marta).
- Semana 14 dic: recordatorio de cita la tarde antes, qué escribir tras un plantón, lista de espera (reels 7–9); bonos regalo de Navidad en 4 pasos (carrusel con Carmen), felicitar la Navidad a clientes sin parecer un anuncio: 3 reglas y 3 mensajes (carrusel con Paco, Carmen, Lucía, Marta y Laura).

## Qué ha funcionado

- El post con más alcance de noviembre entre los educativos fue «Google Maps en 6 pasos»: concreto, gratis, paso a paso y para negocio local.
- Los carruseles de solo texto sobre webs llegan a muy poca gente (19–35 cuentas).
- Semana 23 nov: los 3 reels de historia con muñecos llegaron a 148–202 cuentas (media 172) con 10–11,5 s de visionado medio; el reel de solo texto de esa semana, a 16 cuentas (9,6 s). Los carruseles sobre webs, 15–27 cuentas. El mejor: Carmen y WhatsApp Business (202 cuentas, 12 interacciones, 1 compartido).
- Los reels no consiguen guardados (0 en todos): por eso desde el 30 nov cada pieza lleva un mensaje o plantilla para copiar y guardar.
- Semana 30 nov (publicada del 1 al 4 dic): los 3 reels de historia llegaron a 153–357 cuentas (media 238) con 11,9–15 s de visionado; los 2 carruseles, a 31–34 cuentas. El mejor, el de Marta mirando las reseñas (punto de vista de la clienta): 357 cuentas, 12 interacciones y los primeros 2 guardados en un reel.
- Semana 7 dic sin publicaciones: las visualizaciones cayeron de 1.081 a 44 (−96 %) y las cuentas que interactúan, de 26 a 1. Hay que publicar todas las semanas.
- Semana 14 dic (publicada del 15 al 18 dic): visualizaciones 1.766 (frente a 52 la semana sin publicar) y 50 interacciones. El reel de Marta y la lista de espera (punto de vista de la clienta, gancho «antes de Nochebuena») llegó a 1.061 cuentas, 33 interacciones, 14,3 s de visionado y la tasa de salto más baja (35,6 %). Los otros dos reels, 153 y 133 cuentas (9–10 s). Los carruseles de bonos y felicitación, 28 y 23 cuentas. Solo 1 guardado y 0 compartidos en toda la semana; 0 seguidores nuevos. Segunda vez que gana el punto de vista del cliente (antes, ep. 5).
- Mejor hora en Metricool (dic): las 10:00 todos los días entre semana; la segunda, las 18:00 (martes a jueves) o las 11:00–12:00.
