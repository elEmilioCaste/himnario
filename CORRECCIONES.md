# Correcciones ortográficas al himnario

Se corrigieron **358 líneas** en **145 himnos** y **13 coritos**. Abajo está cada cambio: cómo dice en el PDF y cómo quedó en la app.

Si querés que alguno vuelva a como estaba, decime el número del himno y la línea. La versión exacta del PDF queda guardada en `himnario-app/datos/himnario_tal_cual_el_pdf.json`.

## Qué tipo de cosas se corrigieron

- **Tildes que faltaban** (lo más común): *salvo → salvó*, *llevo → llevó*, *mi → mí* (cuando va después de "por", "a", "para"...), *si → sí* (cuando es afirmación), *el → él* (cuando es "él", la persona), *tu → tú*, *que/cuan → qué/cuán* en exclamaciones, *cantico → cántico*, etc.
- **"Más" que significa "pero"** se cambió a **"mas"** (sin tilde). Ej.: *Más su amor no fue apagado → Mas su amor...*
- **Letras cambiadas o de más**: *reboza → rebosa*, *Has que → Haz que*, *cuidad → ciudad*, *nuca → nunca*, *fas → faz*, *Esperamo0s → Esperamos*, *Dell → Del*, etc.
- **Errores de tipeo evidentes** que cambiaban el sentido: *paz a voz → paz a vos*, *Firmes y delante → Firmes y adelante*, *lleno de vapor → lleno de pavor*, *pueden parecer → pueden perecer*, *Remará → Reinará*, *Sin castor → Sin pastor*, *viva te → viva fe*, *El perdón alzad → El pendón alzad*, etc.

**Lo que NO se tocó:** las divisiones (estrofas I, II, III..., CORO), el orden de las líneas, las mayúsculas (el PDF a veces pone mayúscula a mitad de frase, se dejó igual) y las palabras que podrían ser intencionales.

## Mayúsculas de respeto

En toda la app se escribieron con mayúscula inicial las palabras que se refieren a Dios: Él, Señor, Dios, Cristo, Espíritu Santo, Padre, Hijo, Salvador, Redentor, Cordero, Rey, Pastor, Maestro, Consolador, Creador (252 líneas; el detalle está en `himnario-app/datos/mayusculas_de_respeto.json`). Cuando se refiere a una persona y no a Dios (p. ej. «el rey Herodes», «el pastor» de la iglesia) se dejó en minúscula. Estos cambios no están en la lista de abajo.

## Frases dudosas que dejé igual (revisalas vos)

Estas líneas están así en el PDF. Parecen errores, pero no estoy seguro de cuál es la palabra correcta, así que no las cambié:

| Himno | Dice | Nota |
|---|---|---|
| 5 | Juan Muy Bien nos lo declara | Mayúsculas raras, se dejó igual. |
| 10 | Revelación de Juan a Cristo le he dado | ¿«le ha dado»? |
| 15 | Nada nos agrade, vamos con valor | ¿«Nada nos arredre»? |
| 32 | ¿Saber quieres por qué vivo yo solado, | ¿«sellado»? |
| 43 | Soldados sus espadas empurrar | ¿«empuñar»? |
| 46 | Nos da su mando poderoso y fuerte | ¿«su mano»? |
| 58 | Estrofa III | Tiene solo 3 líneas (le falta la 4.ª, probablemente «Sigue a Cristo el Señor»). |
| 75 | Estrofa I | Tiene solo 3 líneas. |
| 100 | Estrofa IV | Tiene solo 3 líneas (falta «Más lo entenderemos todo más allá»; el himno 99 es casi igual). |
| 109 | Cansado y triste vine a él Salvador | ¿«vine al Salvador»? |
| 115 | Quiere librarnos si ha | La línea parece incompleta. |
| 116 | Hermanos perseveremos y remos sin cesar | ¿«y oremos»? |
| 123 | Yo espero yo ofender jamás a Rey | ¿«No espero yo ofender jamás a mi Rey»? (así dice el resto del himno) |
| 124 | Todos los hacen mal | ¿«Todos los que hacen mal»? |
| 125 | Con su pie con Dio y el otro con Satán | ¿«Con un pie con Dios»? |
| 133 | ¡Hoy en el día de salud! | ¿«Hoy es el día»? |
| 135 | Mi pecador está siempre delante de mi mente | ¿«Mi pecado»? |
| 135 | Do poder alcanzar salvación. | ¿«De poder»? |
| 137 | Sólo en tu refugio tendré | En otras líneas dice «Sólo en ti refugio tendré». |
| 148 | Que el mal el hombre tema que dejar | ¿«tenga que dejar»? |
| 148 | Esta experiencia la puedo yo centrar. | ¿«contar»? |
| 148 | El rey Heredes a Cristo persiguió | ¿«Herodes»? |
| 150 | Me Jesús dará su protección | ¿«Mi Jesús»? |
| 176 | Si tan sólo tan tienes fe | Sobra un «tan». |
| 177 | Título: Gracia Cristo Bendito | En el coro dice «Gracias Cristo bendito». |
| 178 | Y acudes a la mente carmesí | ¿«a la fuente carmesí»? |
| 184 | Damos el gran Consolador | ¿«Danos»? |
| 187 | Llévame Cristo en visiones al cielo | ¿«Llevome» (me llevó)? El verso sigue en pasado: «Y me mostró...». |
| 193 | Si hoy eres su voz amante | ¿«Si hoy oyes su voz amante»? |
| 202 | Es Jesús la casa celeste de tu | La línea parece incompleta («...de tu habitación»). |
| 203 | Muy claros y un sol de oro cubre su | La línea parece incompleta. |
| 204 | Y heredamos la eternidad | ¿«heredaremos»? |

## Lista completa de cambios

### Himno 1 — Gozosos Cantemos

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa III | Si estas enfermo, él te sanará, | Si estás enfermo, él te sanará, |

### Himno 2 — Soy Bautizado

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Ya mis maldades las borró mi Salvado, | Ya mis maldades las borró mi Salvador, |

### Himno 3 — ¡Oh Cuán Precioso Estar Con Cristo!

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Título | ¡Oh Cuan Precioso Estar Con Cristo! | ¡Oh Cuán Precioso Estar Con Cristo! |
| Estrofa II | ¡Oh cuan precioso es la reunión de los creyentes que | ¡Oh cuán precioso es la reunión de los creyentes que |

### Himno 5 — Divinidad Plena De Jesús

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | hallara el fundamento, | hallará el fundamento, |
| Coro | el es Dios, la plenitud | él es Dios, la plenitud |

### Himno 6 — Servirte Quiero

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa IV | Su sangre preciosa mis manchas Limpio. | Su sangre preciosa mis manchas limpió. |

### Himno 7 — Bajo El Olivar

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Donde la luz no se halló, Cristo se arrodillo | Donde la luz no se halló, Cristo se arrodilló |
| Estrofa I | Cuando oro bajo el olivar. | Cuando oró bajo el olivar. |
| Coro | El clamo bajo el olivar | Él clamó bajo el olivar |
| Estrofa II | Vino un ángel del cielo y le conforto; | Vino un ángel del cielo y le confortó; |
| Estrofa III | Gloria sea dada a él, mis culpas el llevó, | Gloria sea dada a él, mis culpas él llevó, |

### Himno 8 — La Senda

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Cristo es a senda que me puede salvar. | Cristo es la senda que me puede salvar. |
| Estrofa II | Mis amistades u todos mis parientes, | Mis amistades y todos mis parientes, |

### Himno 9 — Con Tu Amor

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa II | Has que en mi alma una llama se encienda | Haz que en mi alma una llama se encienda |

### Himno 10 — Revelación De Juan

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa II | San Juan Dice a la Iglesia de Asia: paz a voz, | San Juan Dice a la Iglesia de Asia: paz a vos, |

### Himno 11 — Firmes y Adelante

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Firmes y delante, huestes de la fe, | Firmes y adelante, huestes de la fe, |
| Coro | Firmes y delante | Firmes y adelante |
| Estrofa II | Al sagrado nombre de nuestra adalid | Al sagrado nombre de nuestro adalid |
| Estrofa II | Y óigalo el averno lleno de vapor. | Y óigalo el averno lleno de pavor. |
| Estrofa IV | Tronos y coronas pueden parecer | Tronos y coronas pueden perecer |

### Himno 13 — En Las Aguas De La Muerte

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Más su amor no fue apagado | Mas su amor no fue apagado |

### Himno 15 — Cristo Nuestra Fe

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Cristo nuestro jefe no lleva a la lid, | Cristo nuestro jefe nos lleva a la lid, |
| Estrofa I | Más le seguiremos fiel. | Mas le seguiremos fiel. |

### Himno 16 — Llegáronse los Tiempos

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | De aquellas profecías que él Señor habló. | De aquellas profecías que el Señor habló. |

### Himno 17 — A Jesucristo Ven sin Tardar

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | ¡Oh! Cuan grata es nuestra reunión, | ¡Oh! Cuán grata es nuestra reunión, |
| Estrofa III | Talvez mañana no habrá lugar, | Tal vez mañana no habrá lugar, |

### Himno 18 — El Espíritu Santo

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa II | Si nosotros pedimos la unción de o alto, | Si nosotros pedimos la unción de lo alto, |
| Estrofa III | Cuan Grande Potencia: | Cuán Grande Potencia: |
| Estrofa III | Que glorioso ese día cuando Cristo descienda | Qué glorioso ese día cuando Cristo descienda |

### Himno 19 — Más Allá Del Sol

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa II | Me llevara salvo hasta su mansión. | Me llevará salvo hasta su mansión. |
| Estrofa III | También una cosa no hecha de manos | También una casa no hecha de manos |

### Himno 21 — Dulce Oración

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | ¡Oh!, cuantas veces tuve en ti | ¡Oh!, cuántas veces tuve en ti |
| Estrofa I | Y cuantos vienes recibí | Y cuántos bienes recibí |

### Himno 22 — Los Caminos Fatigados

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa II | El trajo cual paloma desde el cielo, | Él trajo cual paloma desde el cielo, |

### Himno 23 — Oh Qué Amigo Nos Es Cristo

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa III | De estos pruebas él nos dio | De estas pruebas él nos dio |
| Estrofa III | Sólo en El confió yo | Sólo en Él confío yo |

### Himno 25 — Bellas Palabras De Vida

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | ¡Qué bellas son, que bellas son! | ¡Qué bellas son, qué bellas son! |
| Coro | Que bellas son, que bellas son | Qué bellas son, qué bellas son |
| Coro | Que bellas son, que bellas son | Qué bellas son, qué bellas son |
| Estrofa II | “Que bellas son, que bellas son, bellas | “Qué bellas son, qué bellas son, bellas |
| Estrofa III | Grato el cantico sonará bellas palabras de vida | Grato el cántico sonará bellas palabras de vida |
| Estrofa III | Que bellas son, que bellas son | Qué bellas son, qué bellas son |

### Himno 26 — Qué Dulce Es Tu Nombre Oh Jesús

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Que dulce es tu nombre oh Jesús | Qué dulce es tu nombre oh Jesús |
| Estrofa III | Que dulce es tu Nombre oh Jesús | Qué dulce es tu Nombre oh Jesús |
| Estrofa IV | Misa ojos puestos hacía el cielo pueden ver | Mis ojos puestos hacia el cielo pueden ver |
| Estrofa IV | La gloria de tu grade poder. | La gloria de tu grande poder. |
| Estrofa V | Que dulce es tu Nombre oh Jesús | Qué dulce es tu Nombre oh Jesús |

### Himno 27 — Allá Quiero Estar

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Donde la muerte nuca entra, nuca jamás, | Donde la muerte nunca entra, nunca jamás, |
| Coro | Ver a Jesús él Salvador y con el morar, | Ver a Jesús el Salvador y con él morar, |

### Himno 28 — Es Todo En El

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Y primera de Pedro Capitulo Dos seis; | Y primera de Pedro Capítulo Dos seis; |

### Himno 29 — Proclamemos La Salvación

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Donde Cristo mando predicar, | Donde Cristo mandó predicar, |

### Himno 32 — Quieres Saber

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | ¿Saber quieres porque vivo tan gozoso, | ¿Saber quieres por qué vivo tan gozoso, |
| Estrofa I | Porque Dios me perdono en su amor | Porque Dios me perdonó en su amor |
| Estrofa II | ¿Saber quieres porque vivo apartado | ¿Saber quieres por qué vivo apartado |
| Estrofa III | ¿Saber quieres porque vivo yo confiado | ¿Saber quieres por qué vivo yo confiado |
| Estrofa III | En el hallo paz, delicia celestial. | En él hallo paz, delicia celestial. |
| Estrofa IV | ¿Saber quieres porque vivo yo solado, | ¿Saber quieres por qué vivo yo solado, |

### Himno 33 — Hermanos a Luchar

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | Un año más de adanes sin duda nos espera; | Un año más de afanes sin duda nos espera; |
| Estrofa II | ¡Sabéis cuanto se sufre! ¡Sabéis cuando se llora! | ¡Sabéis cuánto se sufre! ¡Sabéis cuánto se llora! |

### Himno 35 — Jerusalén Gloriosa

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa V | Sólo el que obra justicia e verdad, | Sólo el que obra justicia y verdad, |
| Estrofa V | Y se hallé en el libro de Dios | Y se halle en el libro de Dios |

### Himno 36 — Dios mi fortaleza

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Aquel Cordero Santo que mi alma ya salvo | Aquel Cordero Santo que mi alma ya salvó |
| Estrofa I | Y todos mis pecados con su sangre ya lavo | Y todos mis pecados con su sangre ya lavó |
| Estrofa III | Ni ciencias ni riquezas les brindaran las promesas, | Ni ciencias ni riquezas les brindarán las promesas, |
| Estrofa IV | Alabando al Cordero, que me enseño el sendero | Alabando al Cordero, que me enseñó el sendero |
| Estrofa IV | El cual me llevara a su mansión | El cual me llevará a su mansión |

### Himno 37 — Decídete

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | Las puertas se cerraran | Las puertas se cerrarán |
| Estrofa V | La dadiva de Jesús, | La dádiva de Jesús, |

### Himno 38 — El Nombre Del Mesías

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | Y en el debéis ser bautizados. | Y en él debéis ser bautizados. |
| Estrofa IV | Y el pondrá su Espíritu en ti. | Y él pondrá su Espíritu en ti. |

### Himno 39 — La Segunda Copa

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Si tu copa reboza de amor, | Si tu copa rebosa de amor, |
| Estrofa I | Si tu copa reboza de amor. | Si tu copa rebosa de amor. |
| Coro | Si tu copa reboza de amor, | Si tu copa rebosa de amor, |
| Coro | Si tu copa reboza de amor, | Si tu copa rebosa de amor, |
| Coro | Si tu copa reboza de amor. | Si tu copa rebosa de amor. |
| Estrofa II | Si tu copa reboza de amor. | Si tu copa rebosa de amor. |
| Estrofa III | Si tu copa reboza de amor, | Si tu copa rebosa de amor, |
| Estrofa IV | Si tu copa reboza de amor | Si tu copa rebosa de amor |

### Himno 41 — Llevad la Cruz de Cristo

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa II | Fue la crucifixión; e | Fue la crucifixión; |

### Himno 42 — Pecador Ven Al Dulce Jesús

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | Ven a Él, ven a El | Ven a Él, ven a Él |
| Estrofa II | Tierno padre en Jesús hallaras, | Tierno padre en Jesús hallarás, |
| Estrofa IV | Ovejuela que huyo del redil | Ovejuela que huyó del redil |

### Himno 44 — Por Una Senda Estrecha

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | “Ven trae tu cruz y sigueme””, | “Ven, trae tu cruz y sígueme”, |
| Estrofa II | Clame al Señor Jesús y El me hablo, | Clamé al Señor Jesús y Él me habló, |

### Himno 45 — Una Mañana Gloriosa

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa II | Esperamo0s la mañana gloriosa | Esperamos la mañana gloriosa |

### Himno 46 — Pero Queda Cristo

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa III | Se estoy enfermo; | Si estoy enfermo; |
| Estrofa III | Que Dios invade mí | Que Dios invade mi |

### Himno 50 — Cuando Allá Se Pase Lista

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa II | En qué muerte ya no habrá | En que muerte ya no habrá |
| Estrofa II | Y su gloria él Salvador impartirá | Y su gloria el Salvador impartirá |

### Himno 53 — Divino Rostro

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa II | Por mi clavadas en la cruz; | Por mí clavadas en la cruz; |

### Himno 54 — Yo Espero El Día Alegre

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | Si, Jesús vendrá al mundo otra vez; | Sí, Jesús vendrá al mundo otra vez; |
| Estrofa III | Llegaran los Santos a Sion con gozo eternal, | Llegarán los Santos a Sion con gozo eternal, |

### Himno 56 — Que Mi Vida Entera

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa III | Que mi tiempo todo este | Que mi tiempo todo esté |
| Estrofa IV | Toma si, mi corazón, | Toma sí, mi corazón, |
| Estrofa V | Toma tu mi amor de hoy, | Toma tú mi amor de hoy, |

### Himno 58 — Dilo A Cristo

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | El es tu amigo más fiel | Él es tu amigo más fiel |
| Estrofa IV | (Coro: fia en Cristo ,etc) | (Coro: fía en Cristo, etc) |

### Himno 59 — Guarda el Contacto

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | ¿Quieres tu cantar aun cuando hay dolor? | ¿Quieres tú cantar aun cuando hay dolor? |
| Estrofa I | Guarda el contacto con él Salvador. | Guarda el contacto con el Salvador. |
| Coro | Guarda el contacto con él Salvador, | Guarda el contacto con el Salvador, |
| Coro | A causa del contacto con él Salvador | A causa del contacto con el Salvador |
| Estrofa III | ¿Qué el Mundo a Cristo pueda en ti hoy ver? | ¿Que el Mundo a Cristo pueda en ti hoy ver? |
| Estrofa IV | Guarda el contacto con él Salvador | Guarda el contacto con el Salvador |

### Himno 60 — Hallé un buen amigo

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Título | Halle un buen amigo | Hallé un buen amigo |
| Estrofa I | Halle un buen amigo, mi amado Salvador, | Hallé un buen amigo, mi amado Salvador, |
| Estrofa I | Me guardo y hoy me guarda para sí | Me guardó y hoy me guarda para sí |

### Himno 62 — ¡Oh! Yo Quiero Andar Con Cristo

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | ¡Oh si yo quiero andar con Cristo! | ¡Oh sí yo quiero andar con Cristo! |
| Coro | ¡Oh si yo quiero vivir con Cristo! | ¡Oh sí yo quiero vivir con Cristo! |
| Coro | ¡Oh, si yo quiero morir con Cristo! | ¡Oh, sí yo quiero morir con Cristo! |

### Himno 64 — Somos un Cuerpo En Cristo

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Diáconos y Ministros y l congregación, | Diáconos y Ministros y la congregación, |

### Himno 65 — Andando en Cristo

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa IV | Cristo te ama con Gran amo! | Cristo te ama con Gran amor! |

### Himno 67 — Vida Eterna El Prometió

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | Y vivirás allá con el | Y vivirás allá con él |
| Estrofa III | Mas ahora él Salvador | Mas ahora el Salvador |

### Himno 69 — Sublime Gracia

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Fui ciego más hoy miro yo. | Fui ciego mas hoy miro yo. |
| Estrofa I | Perdido y El me halló. | Perdido y Él me halló. |

### Himno 71 — Todo a Cristo Yo me Rindo

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa III | Si, de todo corazón; | Sí, de todo corazón; |

### Himno 72 — Un Sacrificio Vivo

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | Sólo así tu tendrás y descanso y solaz, | Sólo así tú tendrás y descanso y solaz, |
| Estrofa IV | Y veras lo que es estar a sus pies | Y verás lo que es estar a sus pies |

### Himno 74 — Dios me Santificó

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | Su gracia me llenó y transformo mi ser, | Su gracia me llenó y transformó mi ser, |
| Estrofa III | Con fuego de los cielos purifico mi ser. | Con fuego de los cielos purificó mi ser. |
| Estrofa III | Con forme a mi ruego, me dio su gran poder. | Conforme a mi ruego, me dio su gran poder. |
| Estrofa IV | De herencia de pecado, el limpiará mi ser, | De herencia de pecado, él limpiará mi ser, |

### Himno 75 — Tuyo Soy Jesús

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Tuyo soy, Jesús ya escuche la voz, | Tuyo soy, Jesús ya escuché la voz, |

### Himno 76 — La cruz de Jesús

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa II | Y aunque el mundo desprecié la cruz de Jesús | Y aunque el mundo desprecie la cruz de Jesús |
| Estrofa II | Pues en ella llevo el Cordero de Dios | Pues en ella llevó el Cordero de Dios |

### Himno 77 — Cristo la Roca

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | Terminaran por siempre, con mi supremo rey | Terminarán por siempre, con mi supremo rey |

### Himno 78 — Dulce Comunión

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa II | ¡Cuán dulce es vivir, cuan dulce es gozar | ¡Cuán dulce es vivir, cuán dulce es gozar |
| Estrofa II | Allí quiero ir y con el morar | Allí quiero ir y con él morar |
| Estrofa III | por su gran poder El me guardara | por su gran poder Él me guardará |

### Himno 79 — Si yo sé

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Yo vague en noche obscura | Yo vagué en noche obscura |
| Estrofa I | camine por senda dura | caminé por senda dura |
| Coro | Y yo sé, si, yo sé | Y yo sé, sí, yo sé |

### Himno 81 — Dios mora en mi Corazón

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | Cual diluvio de gozo a mi alma inundo, | Cual diluvio de gozo a mi alma inundó, |
| Estrofa IV | Voy feliz muy feliz a la eterna cuidad, | Voy feliz muy feliz a la eterna ciudad, |

### Himno 82 — Junto A La Cruz

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Ya mis maldades el perdonó, | Ya mis maldades él perdonó, |
| Estrofa IV | Tú pecador que perdido estas | Tú pecador que perdido estás |

### Himno 84 — Las Promesas de Jesús

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa II | Y confiado se que para siempre en El | Y confiado sé que para siempre en El |

### Himno 85 — Mi Vida Di Por Ti

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Título | MI Vida Di Por Ti | Mi Vida Di Por Ti |
| Estrofa I | Mi sangre derrame, | Mi sangre derramé, |
| Estrofa II | Deje por rescatar | Dejé por rescatar |

### Himno 86 — Cristo Nuestro Todo

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | ¡Oh cuan sublime e infinito es su divino amor! | ¡Oh cuán sublime e infinito es su divino amor! |
| Estrofa I | Cuando me vio errabundo cual hijo prodigo, | Cuando me vio errabundo cual hijo pródigo, |
| Estrofa I | Vino a buscar y a salvarme, a su redil me llevo. | Vino a buscar y a salvarme, a su redil me llevó. |
| Coro | ¡Cristo! ¡Cristo! tu eres mi Salvador, | ¡Cristo! ¡Cristo! tú eres mi Salvador, |
| Coro | Y al terminar mi carrera en gloria veré tu fas. | Y al terminar mi carrera en gloria veré tu faz. |
| Estrofa III | Resucito de la tumba y al cielo ascendió | Resucitó de la tumba y al cielo ascendió |

### Himno 87 — Un día Cristo Volverá

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | Muy pronto si, Jesús vendrá | Muy pronto sí, Jesús vendrá |

### Himno 88 — ¡Oh Si Quiero Verle!

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Más yo sé que por fe venceré aquí | Mas yo sé que por fe venceré aquí |
| Coro | Ya paso todo afán todo mi pesar. | Ya pasó todo afán todo mi pesar. |
| Estrofa III | Donde muchas sombras hay, más seguro estoy, | Donde muchas sombras hay, mas seguro estoy, |

### Himno 89 — Cuando Estemos En Gloria

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa III | El perdón alzad, cristianos | El pendón alzad, cristianos |

### Himno 90 — Comprado Por Sangre Con Cristo

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa II | Su gozo el me hace sentir | Su gozo él me hace sentir |
| Estrofa IV | Seguro se que la belleza | Seguro sé que la belleza |
| Estrofa IV | Del gran Rey o voy a mirar, | Del gran Rey yo voy a mirar, |
| Estrofa V | Yo se que me espera corona | Yo sé que me espera corona |

### Himno 91 — Hay Un Precioso Manantial

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | Si, salvo soy, si, salvo soy, | Sí, salvo soy, sí, salvo soy, |
| Coro | Si, salvo soy, si, salvo soy | Sí, salvo soy, sí, salvo soy |
| Estrofa II | El vio la fuente y se salvo | El vio la fuente y se salvó |
| Estrofa III | Allá logre lavar: | Allá logré lavar: |
| Estrofa IV | ¡Rauda! De puro amor! | ¡Raudal de puro amor! |

### Himno 92 — ¡Oh Que Amor!

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | ¡Oh cuan maravilloso amor! | ¡Oh cuán maravilloso amor! |
| Coro | ¡Oh cuan maravilloso amor | ¡Oh cuán maravilloso amor |
| Estrofa IV | U no me pide siervo ya más: | Y no me pide siervo ya más: |

### Himno 93 — Reposo Hallé en Cristo

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | Muy triste por el mundo mis culpas lamente | Muy triste por el mundo mis culpas lamenté |
| Coro | Y en ese mismo instante de gozo me lleno | Y en ese mismo instante de gozo me llenó |
| Estrofa III | Por mi el Santo Cordero, en tosca cruz murió | Por mí el Santo Cordero, en tosca cruz murió |
| Estrofa III | Mis infracciones todas amantes cancelo | Mis infracciones todas amantes canceló |
| Estrofa IV | Del farde del pecado, congojas y dolor, | Del fardo del pecado, congojas y dolor, |
| Estrofa IV | ¡Bendito sea mi Cristo! Mis culpas El llevo | ¡Bendito sea mi Cristo! Mis culpas Él llevó |
| Estrofa IV | Aun late en mi pecho la paz que me otorgo. | Aun late en mi pecho la paz que me otorgó. |

### Himno 94 — ¡Oh Bondad Tan Infinita!

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa II | Como el insolable mar | Como el insondable mar |

### Himno 95 — Él Me Salvó

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Título | El Me Salvo | Él Me Salvó |
| Estrofa I | Clame con angustia, pedí su perdón | Clamé con angustia, pedí su perdón |
| Coro | Dell suelo inmundo me levanto | Del suelo inmundo me levantó |
| Coro | En una roca me afirmo | En una roca me afirmó |
| Estrofa II | Pues el con su gracia me ha de sostener. | Pues él con su gracia me ha de sostener. |
| Estrofa III | Mi alma reboza de gozo y amor | Mi alma rebosa de gozo y amor |
| Estrofa III | Mis labios alabaran a mi Señor. | Mis labios alabarán a mi Señor. |
| Estrofa IV | Esta listo a darnos su tierna luz. | Está listo a darnos su tierna luz. |

### Himno 96 — El Es Mi Fuerte Salvador

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | El Señor me buscó y me salvo | El Señor me buscó y me salvó |
| Estrofa I | Jesús me hallo perdido En la maldad, | Jesús me halló perdido En la maldad, |
| Estrofa I | Con su sangre mi culpa borro. | Con su sangre mi culpa borró. |
| Coro | Yo perdido fui, más Cristo me Salvo | Yo perdido fui, mas Cristo me Salvó |
| Coro | El es mí fuerte y gran Salvador | Él es mi fuerte y gran Salvador |
| Estrofa III | Me Gozo en esta grande Salvación e | Me Gozo en esta grande Salvación |

### Himno 97 — Cristo Es Mío

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa II | Y al momento el me da la libertad, | Y al momento él me da la libertad, |

### Himno 98 — A Solas Con Cristo

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | Y el encanto que hayo en él allí | Y el encanto que hallo en él allí |
| Estrofa III | Más me ordena que a ir que a escuchar yo | Mas me ordena que a ir que a escuchar yo |

### Himno 99 — Lo entenderemos todo más allá

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa II | Hoy vivimos por la fe y confiamos siempre en é | Hoy vivimos por la fe y confiamos siempre en Él |

### Himno 100 — Lo entenderemos Más Allá

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | Son los Santos al estar allá, | Con los Santos al estar allá, |
| Coro | Veremos cada a cara al Salvador | Veremos cara a cara al Salvador |
| Estrofa III | Y lo entenderemos toso más allá. | Y lo entenderemos todo más allá. |

### Himno 101 — Ven A Cristo

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | Ven a Él, ven a El | Ven a Él, ven a Él |
| Coro | Ven a Él, ven a El | Ven a Él, ven a Él |

### Himno 102 — La Palabra Fiel

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Este pobre mundo pasara veloz, | Este pobre mundo pasará veloz, |
| Estrofa IV | Sé que durara por las edades | Sé que durará por las edades |

### Himno 103 — Brilla En Tu Lugar

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa II | Has a un lado tu egoísmo cruel | Haz a un lado tu egoísmo cruel |

### Himno 104 — Tentado No Cedas

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | En tus brazos tú alma, | En tus brazos tu alma, |

### Himno 105 — Mas cual Jesús

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | Mi corazón, imploro limpies si | Mi corazón, imploro limpies sí |
| Estrofa III | Mas cual mi Cristo, más profunda fe, | Más cual mi Cristo, más profunda fe, |

### Himno 106 — Amor de Jesucristo

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa II | Y todas sus angustias en El deposito | Y todas sus angustias en El depositó |
| Estrofa II | Entonces bondadoso, su amor broto en raudal, | Entonces bondadoso, su amor brotó en raudal, |

### Himno 107 — Jesús Es Mi Rey Soberano

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa II | Porque Él es m i Rey y mi amigo | Porque Él es mi Rey y mi amigo |
| Estrofa III | ¿Es todo entregarme yo a tí? | ¿Es todo entregarme yo a ti? |

### Himno 108 — Viene Otra Vez

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa IV | Ven en las nubes ¡Oh ben Salvador! | Ven en las nubes ¡Oh buen Salvador! |

### Himno 109 — Mi Culpa Él Llevó

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Título | Mi Culpa El Llevo | Mi Culpa Él Llevó |
| Coro | Porque él me salvo | Porque él me salvó |
| Estrofa II | Mi culpa Él llevo, mi culpa Él llevo | Mi culpa Él llevó, mi culpa Él llevó |
| Estrofa II | Su dulce paz ha puesto en mí ser, | Su dulce paz ha puesto en mi ser, |
| Estrofa II | Mi culpa el llevó | Mi culpa él llevó |

### Himno 110 — Cuando Rompa El Alba Aurora

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | En el cielo los celares matizados sin igual | En el cielo los colores matizados sin igual |

### Himno 111 — El Creyente Feliz

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | Aleluya que grade es su amor | Aleluya qué grande es su amor |
| Estrofa II | ¡Que será al mirar su excelsa Gloria | ¡Qué será al mirar su excelsa Gloria |

### Himno 112 — Felices Los Hombres

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa IV | triunfantes a reino eternal | triunfantes al reino eternal |

### Himno 113 — La Última Milla Del Camino

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa II | Cuando en la última milla yo este | Cuando en la última milla yo esté |
| Estrofa III | Más todo esto será pasajero | Mas todo esto será pasajero |

### Himno 114 — Unidos en Espíritu

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Cantemos con los ángeles un cantico triunfal; | Cantemos con los ángeles un cántico triunfal; |
| Estrofa I | Rebose hoy el Júbilo, pues vive el bue Jesús | Rebose hoy el Júbilo, pues vive el buen Jesús |
| Estrofa IV | Y acepta el dulce cantico de nuestra gratitud | Y acepta el dulce cántico de nuestra gratitud |
| Estrofa IV | Por tu valiosa dadiva de la eterna salud | Por tu valiosa dádiva de la eterna salud |

### Himno 116 — Trabajemos Anhelantes

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa III | Y por el serán vencidas las huestes de Satán. | Y por él serán vencidas las huestes de Satán. |

### Himno 117 — Mensajero

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Tu que anuncias la paz Y las nuevas de Sion | Tú que anuncias la paz Y las nuevas de Sion |
| Coro | Cuan hermosos son los pies sobre los montes | Cuán hermosos son los pies sobre los montes |
| Coro | Del que pública la paz, del que alegres muestras | Del que publica la paz, del que alegres muestras |
| Estrofa II | Anunciando las nuevas de Cristo, él Salvador | Anunciando las nuevas de Cristo, el Salvador |
| Estrofa II | Que te de su gracia y te de fortaleza | Que te dé su gracia y te dé fortaleza |

### Himno 118 — Estad Por Cristo Firmes

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Por el por capitán | Por él por capitán |
| Estrofa II | Más Cristo es sinigual. | Mas Cristo es sin igual. |
| Estrofa III | Las fuerzas son de el | Las fuerzas son de él |

### Himno 119 — La Biblia es la Bandera

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa II | Representan los libros que en ella encontraran | Representan los libros que en ella encontrarán |

### Himno 120 — Esperanza Plena

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa IV | Tras este mundo miró al cielo, | Tras este mundo miro al cielo, |

### Himno 121 — Nada Hice Por Mi Rey

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa II | ¡Cuán infausto para mi será ver a Cristo allí | ¡Cuán infausto para mí será ver a Cristo allí |
| Estrofa V | El dorado y limpio trigo a su alfoli | El dorado y limpio trigo a su alfolí |

### Himno 122 — Nunca Ha Hablado Hombre Como Este

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | De un varón que milagros hacia | De un varón que milagros hacía |
| Estrofa II | Él clamo con toda el alma, y Jesús lo consoló | Él clamó con toda el alma, y Jesús lo consoló |
| Estrofa II | Pues su vida restauro | Pues su vida restauró |
| Estrofa III | A Nain Jesús llegaba | A Naín Jesús llegaba |
| Estrofa III | Cuando el féretro llego aquel se incorporó | Cuando el féretro llegó aquel se incorporó |

### Himno 123 — Yo Tengo Un Rey

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa IV | Si enfermo estoy a El yo voy | Si enfermo estoy a Él yo voy |
| Estrofa IV | Pues mi Rey es compasivo, El me quita el dolor | Pues mi Rey es compasivo, Él me quita el dolor |

### Himno 124 — ¿Por Cuál Camino Vas?

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | ¿Por cuál camino vas? Si tu resuelto estas | ¿Por cuál camino vas? Si tú resuelto estás |

### Himno 125 — Exhortación De Josué

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Se valiente que contigo Yo seré | Sé valiente que contigo Yo seré |
| Estrofa III | Más oíd lo que nos dice él Salvador | Mas oíd lo que nos dice el Salvador |

### Himno 126 — En una Cruenta Cruz

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa II | Contra la humanidad nunca en su vida obro | Contra la humanidad nunca en su vida obró |
| Estrofa II | Su tierna voz de amor a nadie desprecio | Su tierna voz de amor a nadie despreció |
| Estrofa III | Más no quiso oír su voz Jerusalén | Mas no quiso oír su voz Jerusalén |

### Himno 127 — Cantad a Jehová

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Jehová Dios mío, a ti clame y me sanaste, | Jehová Dios mío, a ti clamé y me sanaste, |
| Estrofa I | Dísteme vida, disteme vida y comunión con el justo | Dísteme vida, dísteme vida y comunión con el justo |
| Estrofa III | Y a ti clame con vehemencia | Y a ti clamé con vehemencia |
| Estrofa IV | A Señor a ti suplicare | A Señor a ti suplicaré |
| Estrofa IV | Cuando en peligro de muerte mi alma este | Cuando en peligro de muerte mi alma esté |

### Himno 128 — Mi Madre Oraba Por Mí

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Título | Mi Madre Oraba Por Mi | Mi Madre Oraba Por Mí |
| Estrofa I | no quería escuchar el consejo de su voz, más ella | no quería escuchar el consejo de su voz, mas ella |
| Estrofa II | más ella lloraba por mí que no fuera a desechar esa | mas ella lloraba por mí que no fuera a desechar esa |

### Himno 129 — Responsable

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Él que oye su palabra | El que oye su palabra |

### Himno 132 — Nació En Un Pesebre

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa V | Y allí en al calvario, su cuerpo clavaron, | Y allí en el calvario, su cuerpo clavaron, |

### Himno 140 — Jesucristo Es El Nombre

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | ¡Oh, que bello es el ejemplo! | ¡Oh, qué bello es el ejemplo! |

### Himno 142 — En El Mundo La Iglesia

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | Junto al rió cristalino más allá. | Junto al río cristalino más allá. |

### Himno 144 — Si Yo Gano El Mundo

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa III | ¿Qué seria morar en la negrura, | ¿Qué sería morar en la negrura, |

### Himno 146 — Súplica

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | ;e has dado, tantas cosas, | ¡Me has dado, tantas cosas, |

### Himno 147 — Dos Sendas

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | Sólo dos sendas hay, cual escogerás; | Sólo dos sendas hay, cuál escogerás; |

### Himno 148 — Mi Testimonio

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa II | Cuando aquel siervo a mi me iba a hablar, | Cuando aquel siervo a mí me iba a hablar, |
| Estrofa II | El con paciencia me hacia comprender, | Él con paciencia me hacía comprender, |
| Estrofa IV | Esto si digo que tiene que sufrir, | Esto sí digo que tiene que sufrir, |

### Himno 150 — Melodías Celestiales

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa IV | El se acordará de mí. | Él se acordará de mí. |
| Estrofa V | En la celestial cuidad | En la celestial ciudad |

### Himno 151 — Día Nuevo

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa III | Remará el Anticristo, | Reinará el Anticristo, |

### Himno 152 — La Visión De Ezequiel

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa IV | Y para siempre en gloria remarás. | Y para siempre en gloria reinarás. |

### Himno 153 — Lugar Para Cristo

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa II | Más humilde viniste a la tierra Señor, | Mas humilde viniste a la tierra Señor, |
| Estrofa III | Siempre pueden las zorros sus cuevas tener, | Siempre pueden los zorros sus cuevas tener, |
| Estrofa IV | Más con odio y desprecio te hicieron morir, | Mas con odio y desprecio te hicieron morir, |
| Estrofa V | Y tu voz entre nubes dirá: "ven a mi, | Y tu voz entre nubes dirá: "ven a mí, |

### Himno 154 — ¡Oh Jóvenes Venid!

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | A todos en sus files os quiere recibir, | A todos en sus filas os quiere recibir, |
| Coro | Vamos a la lid, infamados de valor! | Vamos a la lid, inflamados de valor! |

### Himno 156 — Si Cristo Conmigo

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Sí Cristo me guía doquiera yo iré. | Si Cristo me guía doquiera yo iré. |

### Himno 157 — Fiesta Alegre En El Señor

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa III | Nuestro ojos están viendo | Nuestros ojos están viendo |

### Himno 159 — A Mi Supremo Rey

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa II | Cuan dulce es tener comunión y solaz | Cuán dulce es tener comunión y solaz |
| Estrofa III | Más en las riberas del límpido mar | Mas en las riberas del límpido mar |

### Himno 161 — Loor A Ti Mi Dios

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Título | LOOR A TI MI DIOS | Loor A Ti Mi Dios |

### Himno 165 — Suenen Las Trompetas

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | Cuándo él vino a salvarme, | Cuando él vino a salvarme, |

### Himno 166 — Eran Cien Ovejas

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Eran cien ovejas que amante cuido | Eran cien ovejas que amante cuidó |

### Himno 171 — Cuán Grande Es Él

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Título | Cuan Grande Es Él | Cuán Grande Es Él |
| Coro | Cuan grande es él, cuan grande es él, | Cuán grande es él, cuán grande es él, |
| Coro | Cuan grande es él, cuan grande es él. | Cuán grande es él, cuán grande es él. |

### Himno 172 — Pon Tu Mano Señor Sobre Mí

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Surge un grito en mí alma que clama | Surge un grito en mi alma que clama |
| Estrofa I | Por tu mano Señor sobre mí. | Pon tu mano Señor sobre mí. |
| Estrofa III | Que respuesta daré yo a Cristo | Qué respuesta daré yo a Cristo |
| Estrofa III | Si el pregunta que hiciste por mí. | Si él pregunta qué hiciste por mí. |

### Himno 173 — Divino Compañero

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Ella a disipado toda sombra | Ella ha disipado toda sombra |

### Himno 175 — Hay Un Nombre

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa V | Tu no debes de quedarte ahora puedes prepararte | Tú no debes de quedarte ahora puedes prepararte |

### Himno 176 — Todo Es Posible

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | Todo es posible, su puedes creer | Todo es posible, si puedes creer |

### Himno 177 — Gracia Cristo Bendito

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Tu me encontraste a mi Señor no te buscaba | Tú me encontraste a mí Señor no te buscaba |
| Estrofa II | Solo me conducía me diario caminar | Solo me conducía mi diario caminar |
| Estrofa II | Y cambio mi destino por su senda de paz. | Y cambió mi destino por su senda de paz. |

### Himno 179 — Escondido En Cristo Estoy

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa III | Sello que el Señor me dió de vida eterna | Sello que el Señor me dio de vida eterna |

### Himno 182 — Si El Mundo En Vez De Rosas

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa II | Si a nuestro paz azotan tempestades | Si a nuestra paz azotan tempestades |
| Estrofa II | Que importa que hayan siempre adversidades | Qué importa que hayan siempre adversidades |

### Himno 185 — Al Que Hizo Tierra

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | "No hay otro nombre dada a los hombres | "No hay otro nombre dado a los hombres |

### Himno 189 — Maravilloso Poder

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | Que gozo siento yo en mi ser, | Qué gozo siento yo en mi ser, |
| Estrofa II | Por siempre con el estar. | Por siempre con él estar. |

### Himno 190 — Qué Bella Historia

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Título | Que Bella Historia | Qué Bella Historia |
| Estrofa I | Que bella historia, de su excelsa gloria | Qué bella historia, de su excelsa gloria |
| Coro | Oh, cuanto le amo y fiel le adoro, | Oh, cuánto le amo y fiel le adoro, |
| Estrofa II | Cuan admirable es el don divino | Cuán admirable es el don divino |
| Estrofa III | Que gran misterio tan incomparable | Qué gran misterio tan incomparable |
| Estrofa III | Y cuan feliz y libre sé que soy. | Y cuán feliz y libre sé que soy. |

### Himno 192 — ¡Oh! Pan Del Cielo

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | ¡Oh?, pan del cielo, dulce bien, | ¡Oh!, pan del cielo, dulce bien, |
| Estrofa III | Mi buen Jesús con viva te; | Mi buen Jesús con viva fe; |
| Estrofa IV | Se tú mi pan consubstancial | Sé tú mi pan consubstancial |

### Himno 193 — Mi Buen Pastor

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | ¡Oh que dulces es cantar a su amor! | ¡Oh qué dulce es cantar a su amor! |
| Coro | Se conmigo y seguro estaré. | Sé conmigo y seguro estaré. |
| Estrofa IV | Sin castor vives hoy pecador; | Sin pastor vives hoy pecador; |

### Himno 194 — Sed Valientes

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa III | Guerreando con los huestes de Satán. | Guerreando con las huestes de Satán. |

### Himno 195 — Nuevo Pacto

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa III | Símbolo es de me cuerpo | Símbolo es de mi cuerpo |

### Himno 196 — Indeleble

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Indeleble y gravada en mi alma | Indeleble y grabada en mi alma |

### Himno 197 — ¿Quién Subirá Al Monte De Jehová?

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | Por que obran justicia, son de Dios amados | Porque obran justicia, son de Dios amados |
| Estrofa III | Y los pecadores no escaparan | Y los pecadores no escaparán |

### Himno 198 — Hay Que Estar Listo

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa II | El nos tendrá que dejar. | Él nos tendrá que dejar. |

### Himno 199 — Ya Todo Dejé

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa II | De todo este mundo es la fulgida luz | De todo este mundo es la fúlgida luz |

### Himno 200 — Jesucristo Es Dios

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa I | El es el mismo ayer y por los siglos | Él es el mismo ayer y por los siglos |
| Estrofa I | El es la vida, el camino y la verdad | Él es la vida, el camino y la verdad |
| Estrofa I | El es el verbo, el alfa y el omega | Él es el verbo, el alfa y el omega |
| Estrofa I | El fue el que hizo los cielos y la tierra | Él fue el que hizo los cielos y la tierra |

### Himno 201 — Jóvenes Que Luchan

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | Jesús nos guía, si, es el sostén | Jesús nos guía, sí, es el sostén |

### Himno 202 — Juventud

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | Sí en tu jornada el adversario | Si en tu jornada el adversario |

### Himno 204 — Tiempos Peligrosos

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Coro | Por merecemos la eternidad, | Por merecernos la eternidad, |

### Himno 205 — Elías en el Carmelo

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Estrofa III | Elías decía al pueblo tan solo yo quede, | Elías decía al pueblo tan solo yo quedé, |

### Corito 1 — Bendito sea el Señor

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| — | Por siempre reinara... | Por siempre reinará... |
| — | Me postrare y adorare | Me postraré y adoraré |
| — | Que tú reino | Que tu reino |
| — | De tu pueblo que declara tú poder. | De tu pueblo que declara tu poder. |

### Corito 2 — Cómo hizo David

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| — | ¡Gritare! Y conquistare | ¡Gritaré! Y conquistaré |

### Corito 4 — Quién, Quién

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Título | Quien Quien | Quién, Quién |
| — | //Quien, quien quien | //Quién, quién, quién |
| — | Temblaran cuando vean sus prodigios, | Temblarán cuando vean sus prodigios, |
| — | Quien, quien como Jehová. | Quién, quién como Jehová. |

### Corito 5 — Cantaré al Señor por siempre

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Título | Cantare al Señor por siempre | Cantaré al Señor por siempre |

### Corito 9 — Entra en la presencia del Señor

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| — | Con gratitud y alza tu voz con jubilo | Con gratitud y alza tu voz con júbilo |

### Corito 12 — Los Muros Caen

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| — | El Señor entrego en mis manos Jericó | El Señor entregó en mis manos Jericó |

### Corito 14 — Me Alegraré

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| — | Con aceite el me ungió y mi copa rebosa ya, | Con aceite él me ungió y mi copa rebosa ya, |

### Corito 16 — Los que esperan en Jehová

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| — | //Como la águilas | //Como las águilas |
| — | Correrán y no se cansaran | Correrán y no se cansarán |
| — | Caminarán y no se fatigaran | Caminarán y no se fatigarán |

### Corito 19 — Hay una fuente en mí

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| — | //Es un rio de alabanza | //Es un río de alabanza |

### Corito 20 — Él me levantará

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Título | El me levantará | Él me levantará |
| — | ///El me levantará//Así es el Señor | ///Él me levantará//Así es el Señor |
| — | //El me levantará... ah, ah | //Él me levantará... ah, ah |
| — | El me levantará... ah, ah... | Él me levantará... ah, ah... |
| — | //El me levantará... ah, ah...// Así es el Señor.. | //Él me levantará... ah, ah...// Así es el Señor.. |

### Corito 21 — Renuévame

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| — | Porque todo lo hay dentro de mi corazón | Porque todo lo que hay dentro de mi corazón |

### Corito 22 — Cuán Bello es el Señor

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| Título | Cuan Bello es el Señor | Cuán Bello es el Señor |
| — | //Cuan bello es el Señor | //Cuán bello es el Señor |
| — | Cuan hermoso es el Señor | Cuán hermoso es el Señor |
| — | Cuan bello es el Señor | Cuán bello es el Señor |

### Corito 23 — Jehová es mi guerrero

| Parte | Decía en el PDF | Quedó así |
|---|---|---|
| — | Si no a de Dios | Sino la de Dios |
| — | Pues no es mi guerra si no la de Dios | Pues no es mi guerra sino la de Dios |
| — | Pues no es mi guerra si no la de Dios | Pues no es mi guerra sino la de Dios |
