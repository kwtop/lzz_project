Tres cotas determinan si el chavetero del eje es compatible con el conjunto. La anchura debe permitir el ajuste previsto para la chaveta especificada. La profundidad debe ser tal que la chaveta sobresalga lo suficiente para encajar en el cubo. La posición axial debe garantizar que toda la longitud de trabajo de la chaveta quede dentro del cubo una vez montado.

Por ejemplo, para una chaveta paralela de 8 × 7 mm, las profundidades de referencia de los chaveteros pueden ser de 4,0 mm en el eje y de 3,3 mm en el cubo. La chaveta sobresale entonces 3,0 mm de la superficie nominal del eje y queda un juego superior nominal de 0,3 mm. Estos valores proceden de la tabla de chavetas paralelas de la [guía técnica de MISUMI basada en JIS B 1301:1996](https://us.misumi-ec.com/pdf/tech/mech/US2010_fa_p3557_3558.pdf#page=1).

Si se reutiliza un cubo, sus especificaciones condicionan la elección del eje de repuesto, en particular las dimensiones y el ajuste del chavetero. Si se elige la chaveta únicamente por el diámetro del eje, incluso un eje mecanizado a la perfección puede resultar incompatible con el equipo.

Antes de aprobar el plano para fabricación, reúna la especificación de la chaveta, el plano del cubo y una vista en sección de la unión montada.

## Parta de la especificación de la chaveta y del plano del cubo

Una chaveta paralela se aloja en parte en el eje y en parte en el cubo. Sus flancos transmiten el par entre ambos componentes. Las dimensiones relativas de los dos chaveteros determinan qué parte de la chaveta queda alojada en cada componente.

En los planos de ingeniería estadounidenses, el chavetero del eje puede denominarse *keyseat* y el chavetero interior del cubo, *keyway*. Como la terminología varía, indique expresamente de qué componente se trata en los planos y en los informes de inspección.

Antes de acotar los chaveteros, reúna los siguientes datos.

| Documento | Datos que se deben obtener | Qué determinan |
|---|---|---|
| Especificación de la chaveta | Anchura, altura, longitud, tolerancias, forma de los extremos y chaflanes de las aristas | El espacio que deben ofrecer ambos chaveteros para alojar la chaveta |
| Plano del cubo | Diámetro del agujero acabado, anchura y profundidad del chavetero, longitud útil y geometría de entrada | El espacio disponible para la parte saliente de la chaveta |
| Plano del eje | Diámetro acabado del asiento, resalte de posicionamiento, longitud disponible y elementos contiguos | La referencia para medir la profundidad del chavetero y los límites de mecanizado |
| Plano de conjunto | Posición del cubo montado, separadores, elementos de retención y orientación | El solape axial necesario y la posición angular |
| Especificación de diseño | Norma aplicable, ajuste, condiciones de transmisión del par y requisitos de montaje | Los juegos admisibles y el grado de acoplamiento necesario |

Si el acoplamiento adquirido incluye instrucciones de mecanizado propias, consérvelas junto con el plano del componente. Una tabla general de chaveteros no resuelve todos los requisitos específicos de cada producto.

Por ejemplo, las [instrucciones de los acoplamientos MAEPEX de MÄDLER](https://smarthost.maedler.de/datenblaetter/MAEPEX_english.pdf#page=6) establecen distintas clases de tolerancia para el chavetero del cubo según se trate de servicio normal o con inversión del sentido de giro. También indican la posición del chavetero respecto a otros elementos en determinadas configuraciones del cubo.

Estos requisitos corresponden a esa familia de acoplamientos. El ejemplo ilustra por qué conviene que el comprador identifique el modelo exacto de cubo y las condiciones de servicio antes de aprobar un eje de repuesto.

## Compruebe si las cotas de la unión están en pulgadas o en unidades métricas

En equipos estadounidenses, identifique la norma aplicable antes de convertir las cotas o elegir la barra para fabricar las chavetas de repuesto.

La norma [ASME B17.1-1967 (S2023), Keys and Keyseats](https://www.asme.org/codes-standards/find-codes-standards/b17-1-keys-keyseats) abarca las chavetas paralelas e inclinadas, sus chaveteros y las relaciones dimensionales de estos elementos con los ejes y los agujeros. Sirve de referencia para las uniones de las series en pulgadas.

En conjuntos métricos, una de las normas aplicables es la [DIN 6885-1:2021-11](https://www.dinmedia.de/en/standard/din-6885-1/346315269), que regula las chavetas paralelas y los chaveteros de la serie profunda. Los planos del equipo también pueden especificar una norma JIS u otra serie métrica.

Anote la designación completa y la edición aplicable. Si el plano solo indica «chavetero estándar», el proveedor tendrá que elegir entre varias interpretaciones posibles.

### Por qué puede fallar una conversión aproximada de pulgadas a milímetros

Comparemos una chaveta cuadrada de lado nominal de 5/16 pulg. con una chaveta rectangular de 8 × 7 mm.

| Cota | Chaveta cuadrada de 5/16 pulg. | Chaveta paralela de 8 × 7 mm |
|---|---:|---:|
| Anchura nominal | 7,9375 mm | 8,0000 mm |
| Altura nominal | 7,9375 mm | 7,0000 mm |
| Diferencia de anchura | 0,0625 mm | — |
| Diferencia de altura | 0,9375 mm | — |

Las anchuras parecen muy similares, sobre todo al medirlas con un calibre de taller corriente. En cambio, la diferencia de altura es de casi un milímetro.

Si se coloca la chaveta más alta en unos chaveteros diseñados para la de menor altura, es posible que el cubo no pueda deslizarse hasta su posición de montaje. Una comprobación limitada a la anchura pasaría por alto el problema.

Si la documentación de un conjunto de repuesto combina ambos sistemas de unidades, conserve las unidades del diseño original y determine qué cotas rigen la aceptación. Cuando sea necesario, indique los valores convertidos como cotas de referencia.

## Cómo determinar la anchura del chavetero del eje

Parta de la anchura especificada para la chaveta y de sus límites superior e inferior. A continuación, elija los límites de anchura del chavetero del eje que correspondan al ajuste previsto. Compruebe por separado el chavetero del cubo, ya que la misma chaveta puede tener un ajuste distinto en cada componente.

Para comparar las dimensiones directamente, calcule los dos valores extremos.

- **Juego lateral mínimo** = anchura mínima del chavetero − anchura máxima de la chaveta
- **Juego lateral máximo** = anchura máxima del chavetero − anchura mínima de la chaveta

Un valor positivo indica que hay juego. Un valor negativo indica que hay interferencia para esa combinación de límites.

Supongamos que un diseño admite una anchura de 7,985–8,000 mm para la chaveta y de 8,000–8,020 mm para el chavetero del eje.

El juego lateral mínimo es de 8,000 − 8,000 = **0,000 mm**. El máximo es de 8,020 − 7,985 = **0,035 mm**.

En un extremo hay contacto sin juego ni interferencia y en el otro, un juego lateral total de 0,035 mm. El ajuste especificado por el proyectista determina si ese intervalo es admisible. Los límites del ejemplo son ilustrativos y no constituyen una recomendación de ajuste normalizado.

Repita el cálculo con los límites de anchura del chavetero del cubo. Una chaveta que ajusta bien en el eje puede atascarse en el cubo o permitir más movimiento del que admite el conjunto.

Compruebe también la posición del chavetero respecto al eje de giro. Aunque su anchura sea correcta, el chavetero puede estar descentrado. En ese caso, al introducir el eje en el agujero del cubo, la chaveta quedará desalineada con el chavetero centrado del cubo.

Cuando el montaje exija una orientación angular concreta respecto a un taladro transversal, una cara plana o un segundo chavetero, indique la referencia de orientación y la tolerancia angular.

## Cómo calcular la profundidad del chavetero y cuánto sobresale la chaveta

En una unión convencional con chaveta paralela y juego superior, defina cuatro cotas en la sección transversal del conjunto montado.

- **h** es la altura total de la chaveta.
- **t₁** es la profundidad del chavetero del eje, medida en la línea media del chavetero desde la superficie nominal del eje hasta el fondo.
- **t₂** es la profundidad del chavetero del cubo, medida en la línea media del chavetero desde la superficie nominal del agujero en dirección radial hacia fuera.
- **C** es el juego entre la cara superior de la chaveta asentada y el techo del chavetero del cubo.

El esquema muestra las cotas radiales en la línea media del chavetero. Se supone que las superficies nominales del eje y del agujero coinciden y se omiten los detalles de las esquinas.

<figure style="margin:24px 0"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Saliente de la chaveta y juego superior" viewBox="0 0 400 300" style="display:block;width:100%;max-width:540px;height:auto;margin:auto;background:#fcfbf8;border-radius:10px;font-family:Arial,sans-serif"><path d="M30 17H315V151H254V70H92V151H30Z" stroke="#344542" fill="#ced8d6" stroke-width="1.6" stroke-linejoin="round" stroke-dasharray="none"/><path d="M30 151H92V232H254V151H315V282H30Z" stroke="#344542" fill="#e4e5dd" stroke-width="1.6" stroke-linejoin="round" stroke-dasharray="none"/><text x="173" y="39" fill="#26312f" font-size="15" font-weight="650" text-anchor="middle">MATERIAL DEL CUBO</text><text x="173" y="60" fill="#26312f" font-size="14" font-weight="400" text-anchor="middle">Techo del chavetero</text><path d="M92 97H254V232H92Z" stroke="#a44021" fill="#f6dfce" stroke-width="2" stroke-linejoin="round" stroke-dasharray="none"/><text x="173" y="89" fill="#a44021" font-size="15" font-weight="650" text-anchor="middle">Juego C</text><text x="173" y="138" fill="#a44021" font-size="17" font-weight="650" text-anchor="middle">CHAVETA</text><path d="M16 151H340" stroke="#344542" fill="none" stroke-width="1.1" stroke-linejoin="round" stroke-dasharray="6 4"/><text x="173" y="173" fill="#26312f" font-size="14" font-weight="400" text-anchor="middle">Ø ext. nominal del eje</text><text x="173" y="190" fill="#26312f" font-size="14" font-weight="400" text-anchor="middle">y Ø del agujero del cubo</text><text x="173" y="252" fill="#26312f" font-size="14" font-weight="400" text-anchor="middle">Fondo del chavetero</text><text x="173" y="273" fill="#26312f" font-size="15" font-weight="650" text-anchor="middle">MATERIAL DEL EJE</text><path d="M254 70H340" stroke="#a44021" fill="none" stroke-width="1" stroke-linejoin="round" stroke-dasharray="3 4"/><path d="M254 232H340" stroke="#a44021" fill="none" stroke-width="1" stroke-linejoin="round" stroke-dasharray="3 4"/><path d="M334 70h12m-6 0v81m-6 0h12" stroke="#a44021" fill="none" stroke-width="1.7" stroke-linejoin="round" stroke-dasharray="none"/><text x="351" y="115.5" fill="#a44021" font-size="17" font-weight="650" text-anchor="start">t₂</text><path d="M334 151h12m-6 0v81m-6 0h12" stroke="#a44021" fill="none" stroke-width="1.7" stroke-linejoin="round" stroke-dasharray="none"/><text x="351" y="196.5" fill="#a44021" font-size="17" font-weight="650" text-anchor="start">t₁</text></svg></figure>

Con estos supuestos, dos cálculos permiten establecer la relación entre las cotas nominales.

**Altura de la chaveta que sobresale del eje = h − t₁**

**Juego superior = t₁ + t₂ − h**

Si la profundidad del chavetero del cubo existente y la altura de la chaveta son fijas, despeje la profundidad del chavetero del eje en la segunda ecuación. Así podrá estimar qué profundidad se necesita para obtener el juego nominal especificado.

**Profundidad necesaria del chavetero del eje = h + C − t₂**

Este cálculo sirve como comprobación dimensional. La profundidad obtenida también debe cumplir los requisitos de diseño relativos al acoplamiento de la chaveta y a la resistencia del eje.

### Ejemplo de cálculo para un eje de 25 mm

Consideremos un caso hipotético en el que se necesita un eje de repuesto para un cubo métrico. El proyectista ha confirmado que la unión lleva una chaveta paralela y ha seleccionado las siguientes cotas de referencia de la [tabla de chavetas paralelas y chaveteros de MISUMI](https://us.misumi-ec.com/pdf/tech/mech/US2010_fa_p3557_3558.pdf#page=1).

| Dato de partida | Cota nominal |
|---|---:|
| Diámetro del eje, D | 25 mm |
| Anchura de la chaveta, b | 8 mm |
| Altura de la chaveta, h | 7 mm |
| Profundidad del chavetero del cubo, t₂ | 3,3 mm |
| Profundidad del chavetero del eje, t₁ | 4,0 mm |

Una vez asentada, la chaveta sobresale 7,0 − 4,0 = **3,0 mm** de la superficie del eje.

El chavetero del cubo ofrece un espacio nominal de 3,3 mm, por lo que quedan 3,3 − 3,0 = **0,3 mm de juego superior nominal**.

Si se parte de ese juego y se hace el cálculo inverso, se obtiene la misma profundidad para el chavetero del eje.

**7,0 + 0,3 − 3,3 = 4,0 mm**

Cambiemos ahora una sola condición. Supongamos que el plano del cubo de repuesto especifica un chavetero de solo 2,8 mm de profundidad y se mantienen la misma chaveta y el mismo chavetero del eje.

El juego superior calculado pasa a ser de 4,0 + 2,8 − 7,0 = **−0,2 mm**. Con las cotas nominales, la chaveta sobresale 0,2 mm más de lo que admite el chavetero del cubo.

Conviene revisar el conjunto antes del mecanizado. Profundizar el chavetero del eje reduciría la altura saliente de la chaveta y modificaría la parte que se aloja en el cubo. El proyectista debe confirmar si el nuevo cubo es compatible o si hay que rediseñar la unión.

### Compruebe los límites de tolerancia antes de aprobar la profundidad

El juego nominal por sí solo no garantiza que puedan montarse todas las piezas de un lote de producción.

En la geometría simplificada anterior, el juego superior mínimo se da cuando ambos chaveteros, el del eje y el del cubo, tienen la profundidad mínima admisible y la chaveta tiene la altura máxima admisible.

**Cmin = t₁ mínimo + t₂ mínimo − h máximo**

Para calcular el juego máximo se toman las profundidades máximas de ambos chaveteros y la altura mínima de la chaveta.

Tenga en cuenta el ajuste real entre el eje y el agujero y su posición radial relativa cuando influyan de forma apreciable en el cálculo del juego. Compruebe que la chaveta pueda asentarse por completo sobre el fondo del chavetero y que sus chaflanes eviten interferencias con los radios interiores de acuerdo.

El ejemplo solo demuestra la compatibilidad con las cotas nominales. Para aceptar las piezas de producción se necesitan los límites dimensionales reales de los planos aprobados.

## Sitúe el chavetero a partir de la posición de montaje del cubo

Si se acota la longitud del chavetero sin indicar dónde empieza, el operario puede mecanizarlo en cualquier punto del tramo disponible del eje. La chaveta podría sobresalir del cubo o tener una longitud de contacto insuficiente.

Sitúe el chavetero respecto al resalte del eje o a otra referencia de montaje definida.

Retomemos el ejemplo hipotético del eje de 25 mm con los siguientes supuestos adicionales.

- El resalte de posicionamiento fija el origen de las cotas axiales.
- El cubo montado ocupa el tramo comprendido entre 2 y 32 mm.
- El chavetero del cubo es útil a lo largo de esos 30 mm.
- Una chaveta de 25 mm con extremos rectos ocupa el tramo comprendido entre 4 y 29 mm.
- El chavetero del eje permite alojar la chaveta en toda su anchura a lo largo de esa longitud.

En el lado más próximo al resalte quedan 2 mm entre el extremo de la chaveta y la cara del cubo. En el extremo opuesto quedan 3 mm. Los 25 mm de longitud nominal de la chaveta quedan dentro del tramo útil del chavetero del cubo.

<figure style="margin:24px 0"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Posiciones axiales" viewBox="0 0 400 214" style="display:block;width:100%;max-width:540px;height:auto;margin:auto;background:#fcfbf8;border-radius:10px;font-family:Arial,sans-serif"><text x="200" y="30" fill="#26312f" font-size="16" font-weight="650" text-anchor="middle">Distancia desde el resalte (mm)</text><text x="30" y="64" fill="#26312f" font-size="15" font-weight="650" text-anchor="middle">0</text><path d="M30 71V175" stroke="#344542" fill="none" stroke-width="1.3" stroke-linejoin="round" stroke-dasharray="none"/><text x="55" y="64" fill="#26312f" font-size="15" font-weight="650" text-anchor="middle">2</text><path d="M55 71V111" stroke="#344542" fill="none" stroke-width="1.3" stroke-linejoin="round" stroke-dasharray="none"/><text x="80" y="64" fill="#26312f" font-size="15" font-weight="650" text-anchor="middle">4</text><path d="M80 71V157" stroke="#a44021" fill="none" stroke-width="1.3" stroke-linejoin="round" stroke-dasharray="none"/><text x="336" y="64" fill="#26312f" font-size="15" font-weight="650" text-anchor="middle">29</text><path d="M336 71V157" stroke="#a44021" fill="none" stroke-width="1.3" stroke-linejoin="round" stroke-dasharray="none"/><text x="367" y="64" fill="#26312f" font-size="15" font-weight="650" text-anchor="middle">32</text><path d="M367 71V111" stroke="#344542" fill="none" stroke-width="1.3" stroke-linejoin="round" stroke-dasharray="none"/><path d="M55 85H367v31H55Z" stroke="#344542" fill="#ced8d6" stroke-width="1.6" stroke-linejoin="round" stroke-dasharray="none"/><text x="211.0" y="106" fill="#344542" font-size="16" font-weight="650" text-anchor="middle">Cubo montado</text><path d="M80 126H336v31H80Z" stroke="#a44021" fill="#f6dfce" stroke-width="1.6" stroke-linejoin="round" stroke-dasharray="none"/><text x="208.0" y="147" fill="#a44021" font-size="16" font-weight="650" text-anchor="middle">Chaveta de 25 mm</text><text x="30" y="193" fill="#26312f" font-size="15" font-weight="650" text-anchor="start">Resalte de posicionamiento</text></svg></figure>

Si se añade un separador que aleja el cubo 6 mm del resalte, el cubo pasa a ocupar el tramo de 8–38 mm. La chaveta permanece en su posición y se solapa con el cubo desde los 8 hasta los 29 mm, lo que da **21 mm de solape geométrico**.

La pérdida de 4 mm puede ser importante aunque la chaveta siga encajando en ambos chaveteros. Compare la longitud de trabajo restante con el mínimo exigido por el diseño de la unión. El cálculo del solape por sí solo no permite determinar el par que puede transmitirse.

Si la chaveta puede desplazarse axialmente dentro del conjunto, repita la comprobación en las dos posiciones extremas permitidas.

## Especifique la forma de los extremos, los radios de acuerdo y los chaflanes

Una vista lateral con un simple contorno rectangular puede ocultar varios detalles que afectan al mecanizado del chavetero y al montaje.

### Extremos redondeados y rectos

Al mecanizar un chavetero cerrado en el eje, una fresa de mango suele dejar los extremos redondeados. Una chaveta de extremos rectos no puede ocupar toda la zona redondeada con su anchura íntegra.

En un chavetero ideal de 8 mm de anchura con extremos semicirculares de 4 mm de radio y una longitud total de 30 mm, la distancia entre las dos líneas de tangencia de los radios extremos es de 22 mm.

Por tanto, una chaveta de 25 mm con extremos rectos no cabe por completo en ese tramo de flancos rectos. Un plano que indique únicamente «8 mm de anchura × 30 mm de longitud» puede parecer suficiente y dejar sin definir la geometría de los extremos.

Indique si el chavetero queda abierto en el extremo del eje, si es cerrado con extremos redondeados o si debe seguir otro perfil definido. Aclare si la longitud acotada es la total o la útil del tramo de flancos rectos. Elija la forma de los extremos de la chaveta en función del espacio disponible.

### Chaflanes de la chaveta y radios de acuerdo en el fondo del chavetero

Las aristas longitudinales inferiores de la chaveta deben quedar libres de interferencias con los radios de acuerdo entre las paredes y el fondo del chavetero. Si el radio interior es grande y el rebaje de las aristas de la chaveta es insuficiente, esta puede apoyarse sobre sus aristas y quedar más alta de lo previsto en el cálculo de profundidad.

Indique el radio de acuerdo admisible en el fondo del chavetero y el chaflán o radio de las aristas de la chaveta. El [plano técnico de MISUMI](https://us.misumi-ec.com/pdf/tech/mech/US2010_fa_p3557_3558.pdf#page=1) identifica estos elementos por separado.

Compruebe también el chaflán de entrada del cubo. Puede facilitar el guiado durante el montaje, pero si elimina parte de la pared lateral de trabajo, reduce la longitud disponible para el contacto completo entre flancos.

## Cómo medir la profundidad del chavetero del eje

La lectura de profundidad depende de dónde tome la referencia el instrumento de medida. La curvatura de la superficie del eje hace que esta elección sea especialmente importante.

Una forma práctica de acotar el plano consiste en indicar la distancia desde la superficie exterior del eje, en el lado opuesto al chavetero, hasta el fondo de este. Para un chavetero centrado con fondo plano y perpendicular a la dirección de medida, llamaremos **M** a esta cota.

<figure style="margin:24px 0"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Medición de la profundidad del chavetero" viewBox="0 0 400 327" style="display:block;width:100%;max-width:540px;height:auto;margin:auto;background:#fcfbf8;border-radius:10px;font-family:Arial,sans-serif"><text x="200" y="28" fill="#26312f" font-size="16" font-weight="650" text-anchor="middle">Punto más alto del perfil nominal del eje</text><path d="M110 64 A100 100 0 1 0 190 64 V101 H110 Z" stroke="#344542" fill="#ced8d6" stroke-width="1.8" stroke-linejoin="round" stroke-dasharray="none"/><path d="M110 64 A100 100 0 0 1 190 64" stroke="#344542" fill="none" stroke-width="1.2" stroke-linejoin="round" stroke-dasharray="4 4"/><path d="M150 56H303M110 101H303M150 256H303" stroke="#a44021" fill="none" stroke-width="1.2" stroke-linejoin="round" stroke-dasharray="5 4"/><path d="M110 101H190" stroke="#a44021" fill="none" stroke-width="3" stroke-linejoin="round" stroke-dasharray="none"/><path d="M297 56h12m-6 0v45m-6 0h12" stroke="#a44021" fill="none" stroke-width="1.7" stroke-linejoin="round" stroke-dasharray="none"/><text x="314" y="83.5" fill="#a44021" font-size="17" font-weight="650" text-anchor="start">t₁</text><path d="M297 101h12m-6 0v155m-6 0h12" stroke="#a44021" fill="none" stroke-width="1.7" stroke-linejoin="round" stroke-dasharray="none"/><text x="314" y="183.5" fill="#a44021" font-size="17" font-weight="650" text-anchor="start">M</text><text x="150" y="122" fill="#a44021" font-size="14" font-weight="650" text-anchor="middle">Fondo del chavetero</text><path d="M140 156H160M150 146V166" stroke="#344542" fill="none" stroke-width="1.7" stroke-linejoin="round" stroke-dasharray="none"/><text x="150" y="188" fill="#26312f" font-size="15" font-weight="650" text-anchor="middle">Eje de giro</text><text x="200" y="279" fill="#26312f" font-size="15" font-weight="400" text-anchor="middle">Tangente al Ø exterior en el lado opuesto</text><text x="200" y="310" fill="#a44021" font-size="18" font-weight="650" text-anchor="middle">D = M + t₁</text></svg></figure>

Para el eje hipotético de 25 mm con un chavetero de 4,0 mm de profundidad, la cota nominal medida desde la superficie opuesta es de **25,0 − 4,0 = 21,0 mm**.

Si el plano fija límites para la profundidad radial, calcúlela con el diámetro real del eje en la sección de medida y la distancia medida desde la superficie opuesta, bajo los supuestos geométricos indicados. Si el plano fija límites directamente para la cota M, compare el valor medido con esos límites.

Cuando la base plana de un profundímetro se apoya en los dos bordes del chavetero, define una cuerda en la sección circular del eje. La lectura difiere de la profundidad medida desde el punto más alto del perfil teórico del eje. Antes de comparar las mediciones, acuerde qué referencia se utilizará y qué corrección se aplicará si es necesaria.

En la inspección de recepción, registre la anchura del chavetero, la profundidad hasta el fondo, la posición axial y la geometría de los extremos. Mida en varios puntos del tramo útil cuando las variaciones puedan afectar al montaje. Una prueba de montaje con la chaveta especificada permite detectar atascos o un asiento incompleto. Los registros dimensionales permiten determinar qué características cumplen el plano.

## Qué incluir en una solicitud de oferta (RFQ) para mecanizar el chavetero de un eje

El [servicio de torneado CNC de LZZ Precision](https://www.lzz-cnc.com/capabilities/cnc-turning-service/) incluye la fabricación de ejes y operaciones posteriores de fresado de ranuras, caras planas y taladros transversales. Envíe las cotas de torneado junto con los requisitos del chavetero. Así, el proveedor podrá estudiar cómo utilizar la superficie acabada del eje y el resalte de posicionamiento como referencias para el fresado.

Incluya los siguientes elementos en la solicitud de oferta.

- Un plano del eje con control de revisiones que indique el diámetro acabado del asiento y el resalte de posicionamiento.
- La designación, las dimensiones, las tolerancias, la forma de los extremos y los requisitos de los chaflanes de la chaveta correspondiente.
- El plano del cubo o un detalle aprobado de la unión con los límites dimensionales del agujero y del chavetero.
- La anchura del chavetero del eje, el criterio de acotación de la profundidad, los límites axiales y cualquier requisito de orientación angular.
- Una vista de detalle de los extremos del chavetero, los radios de acuerdo del fondo, la geometría de entrada y los resaltes contiguos.
- El material, el tratamiento térmico, el acabado y los requisitos dimensionales una vez aplicado el acabado.
- Las cotas que se deben inspeccionar, el tamaño de las muestras y el formato del informe.

Antes de aprobar la oferta, contraste el plano y el plan de inspección propuestos con la vista en sección del conjunto montado. Verifique que la chaveta de anchura máxima admisible pueda entrar en los chaveteros según lo previsto, que la de altura máxima conserve el juego superior exigido una vez asentada y que el menor solape útil posible cumpla los requisitos de diseño.

Si alguna de estas comprobaciones depende de una cota sin especificar, defínala en el plano antes de autorizar el mecanizado del eje.
