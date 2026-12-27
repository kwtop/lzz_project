## Respuesta rápida

Define primero el radio interior de las esquinas que vas a fresar por CNC, porque limita el diámetro de la herramienta. Una esquina vertical de 3 mm de radio admite como máximo una fresa de extremo de 6 mm, que debe alcanzar toda la profundidad de la cajera sin que el portaherramientas toque las paredes. Si la pieza de acoplamiento lo permite, amplía el radio para usar una fresa más rígida. Apoya las paredes delgadas durante el corte e inspecciónalas en el estado acordado después de soltar las mordazas. Antes de fijar las tolerancias, elige como referencias las caras y los agujeros que posicionan la pieza en tu equipo. La rugosidad, las marcas visibles de la herramienta y las dimensiones de ajuste tras el recubrimiento requieren controles de aceptación independientes.

## ¿Fresado CNC de 3 ejes, de 4 ejes o torneado?

En principio, una fresadora de 3 ejes basta si la herramienta puede acceder desde arriba a todos los elementos. Si hay varias caras a ángulos fijos alrededor de un mismo eje, considera un cuarto eje indexado. Si las superficies de ajuste principales son cilíndricas y coaxiales, conviene tornear la pieza. Una fresadora de 3 ejes mueve la herramienta a lo largo de tres ejes rectilíneos, de modo que basta una orientación si todas las cajeras y los agujeros miran hacia arriba. Para mecanizar una cara de extremo o un agujero transversal tendrás que girar la pieza y montarla en otro dispositivo o posicionarla mediante un eje giratorio.

En el fresado CNC indexado, la máquina gira la pieza hasta un ángulo fijo, la bloquea y mecaniza. En el corte con giro continuo, el eje giratorio se mueve durante el mecanizado, lo que implica otra trayectoria y otras necesidades de espacio libre. La diferencia importa si una cotización anterior indica «4 ejes» y hay que trazar una ranura sobre una superficie cilíndrica. Averigua cuál de los dos métodos prevé el taller para ese corte. La [introducción de Autodesk al mecanizado de 4 ejes](https://help.autodesk.com/cloudhelp/2025/ENU/FCAM/files/GUID-ABFCCC70-ECC1-4433-B73C-BBC2E52C0138.htm) explica el eje giratorio y la diferencia entre el posicionamiento fijo y el corte con movimiento de rotación.

Un cuarto eje compensa cuando el portaherramientas puede acceder a cada cara que se presenta. La sujeción sigue ocultando una cara, por lo que un montaje giratorio rara vez elimina todas las operaciones posteriores. Tampoco todas las piezas requieren cinco ejes. En nuestro [servicio de fresado CNC](https://www.lzz-cnc.com/capabilities/cnc-milling-service/) elegimos entre un montaje de tres ejes, varios montajes o posicionamiento indexado según la orientación de los elementos, el contorno y el espacio libre alrededor del dispositivo. Cotizamos las operaciones adicionales según la cantidad que pidas, las superficies de posicionamiento disponibles y los controles solicitados.

Si tu pieza es un eje o un casquillo, se empieza en el torno porque su ajuste principal depende de diámetros, escalones y un agujero sobre un mismo eje. Un bloque rectangular con un rebaje circular descentrado se fresa aunque el rebaje sea redondo. Si tienes dos caras de posicionamiento y un agujero lateral, la fresadora es la opción más directa. Comparamos estos casos en nuestra [guía de fresado y torneado](https://www.lzz-cnc.com/resources/technical-guides/cnc-process-selection/).

Si tu pieza necesita ambas máquinas, la elección entre fresado y torneado CNC tiene dos respuestas. Primero se tornea un centrador cilíndrico y después se fresan las caras planas y los agujeros de montaje. El plano debe indicar si esos elementos se sitúan respecto al centrador, una cara o una chaveta. Si el operario debe recuperar el origen angular en otra sujeción, dale una referencia física como una cara plana o un agujero para pasador. Especificar la relación que necesitas te permite controlar mejor el resultado que indicar a los proveedores cuántas máquinas usar.

## ¿Qué radio interior pueden tener las esquinas de una cajera profunda fresada por CNC?

Para alcanzar el fondo de una cajera ciega, la fresa, su cuello y el portaherramientas necesitan espacio libre. El radio de esquina determina el diámetro máximo de la fresa que puede formar las esquinas verticales, y la profundidad de la cajera determina el alcance necesario. Si dibujas una esquina interior más cerrada, hará falta una fresa más pequeña, una pasada de detalle aparte o un alivio donde el montaje lo permita. Una cajera que parece abierta en el plano sigue siendo difícil de mecanizar si la profundidad, el ancho o las paredes adyacentes bloquean el portaherramientas.

**Ejemplo.** Una cajera tiene 36 mm de profundidad y un radio interior de 3 mm en las cuatro esquinas verticales. Una fresa de más de 6 mm de diámetro no puede formar esas esquinas mediante fresado lateral, así que 6 mm es el límite geométrico superior. A 36 mm de profundidad, esa herramienta trabaja con un alcance de seis veces su diámetro y aún necesita suficiente longitud de filo o de cuello, holgura para el portaherramientas y espacio para evacuar las virutas. Si el radio de la fresa coincide exactamente con el de la esquina, una mayor parte del filo entra en contacto durante el giro, por lo que el taller suele elegir una fresa menor. Si amplías el radio a 5 mm, el operario puede considerar fresas de hasta 10 mm de diámetro, mucho más rígidas a 36 mm de profundidad, aunque aún debe comprobar el espacio libre y el grado de contacto. Tú apruebas el radio teniendo en cuenta la pieza que encaja dentro.

<figure class="fit-example"><img src="/media/drawing-notes/milling-radius.svg" width="720" height="292" loading="lazy" decoding="async" alt="Vista superior de una fresa de 6 mm tangente a una esquina de radio 3 mm y corte de la cavidad de 36 mm."><figcaption>Para un radio de 3 mm, el límite geométrico es una fresa de Ø6 mm. A 36 mm de profundidad, el alcance mínimo es seis veces el diámetro. El portaherramientas también necesita espacio.</figcaption></figure>

Una fresa que llega al fondo también debe sacar las virutas. En una cavidad ciega profunda, volver a cortar las virutas deja marcas en la superficie y acorta la vida de la herramienta. Una entrada más ancha, espacio en el fondo o una salida libre para las virutas cambian lo que se puede hacer. La [guía de Sandvik Coromant sobre fresado de largo alcance](https://cdn2.sandvik.coromant.com/files/a53b485b-be0f-019d-8100-3f0d1619b9fa/566395ec-d74f-4b6c-a966-3f812baf7072/c-1040-166.pdf#page=6) describe herramientas diseñadas para ese fin y cómo influyen el dispositivo de sujeción y la máquina en la estabilidad. Los parámetros de corte adecuados siguen dependiendo de la herramienta, el material y la máquina concretos.

Una vista en sección aporta más que una nota que diga «redondear todas las esquinas interiores». Muestra qué radio une las paredes verticales y cuál corresponde a la unión de una pared con el fondo. Un inserto de extremo plano, una lengüeta de posicionamiento o una junta imponen límites distintos en cada unión. Dibuja la pieza de acoplamiento dentro de la cajera y permite un radio mayor donde no pueda haber contacto. Si dos paredes deben unirse en ángulo vivo, estudiamos un alivio en esa esquina para evitar mecanizar toda la cajera con la herramienta más pequeña.

Una cotización basada solo en el modelo puede suponer que la cavidad se mecaniza desde una dirección aunque el cuello del portaherramientas no pase por la abertura. Antes de producir, revisamos contigo una sección y las notas del plano mientras aún puedes ampliar la cajera o elegir otra orientación. Si se detecta al revisar el plano, basta un correo para resolverlo. Si se detecta después de cortar el material, hace falta otra pieza en bruto.

Al [pedir una cotización de fresado CNC](/resources/ordering/custom-cnc-milling-order/), distingue el radio necesario para el montaje del que se puede ampliar. Así el taller podrá proponer una herramienta más rígida sin alterar el ajuste.

## ¿Qué determina el espesor mínimo útil de una pared?

No hay un espesor mínimo de pared válido para todas las piezas fresadas por CNC. Depende de la longitud sin apoyo, del material que queda alrededor de la pared, de la carga de la herramienta y de cómo tengas previsto medir la pieza. Una pared baja unida a una base gruesa se comporta de forma muy distinta a una pared alta y libre del mismo espesor. El material, el voladizo, el orden de retirada del material y los puntos de sujeción influyen en la flexión. La pared debe cumplir su requisito en las condiciones en que trabaja en tu ensamble.

Si diseñas una carcasa ancha, el fondo necesita apoyo para que no se flexione al pasar la fresa. Nuestro [estudio de una carcasa para pantalla de 29 pulgadas](https://www.lzz-cnc.com/machined-parts/machining-examples/29-inch-display-housing-cnc-machining/) muestra un panel ancho apoyado a lo largo de la mesa de la máquina. Las 29 pulgadas corresponden al tamaño de la pantalla, no a la capacidad de la máquina. Al revisar tu diseño, muestra también dónde se apoya el panel, qué zonas siguen accesibles y en qué superficies visibles no se pueden colocar sujeciones.

Las zonas delgadas suelen requerir apoyos provisionales. El plano puede permitir sobrematerial exterior que se retirará después, de modo que la primera cajera quede rodeada de material. El operario puede desbastar ambos lados por etapas o dejar un tabique hasta la última pasada. Tú decides qué paredes pueden ser más gruesas, cuáles deben mantener una holgura fija y dónde se admiten pequeños nervios de apoyo.

A menudo la deformación de una pieza fresada por CNC solo se aprecia al soltarla. Una pared puede dar la medida correcta en la mordaza y desplazarse al liberarla, algo problemático si una tapa delgada debe apoyar sobre una junta o si un tabique flexible sostiene una pequeña placa de rodamiento. En el plan de inspección indica si se mide en estado libre, sobre puntos de apoyo definidos o con una sujeción de montaje controlada. Si el ingeniero necesita conocer el comportamiento una vez instalada la pieza, añade una prueba de ajuste o de fuerza con un método definido. Una lectura en la mordaza dice poco sobre un borde de sellado en estado libre.

La mayoría de los problemas de paredes delgadas se resuelven al revisar el plano. Indica la altura final de la pared y el espesor mínimo en la ubicación real, las caras que podemos usar como apoyo y las zonas no críticas donde se admite material adicional. Con esos datos cotizamos la geometría antes de que te comprometas a comprar el material.

## ¿Cómo debes especificar una superficie fresada?

Especifica cada superficie según su función. El asiento de una junta comprimida necesita controles de textura y planitud. Una superficie de deslizamiento requiere una textura y una orientación de las marcas elegidas en función del sentido del movimiento. Una cara estética necesita una muestra aprobada o zonas señaladas donde se admitan marcas leves. Si indicas un solo valor de acabado para las tres, dejas pendientes las cuestiones importantes.

La rugosidad es solo una de las tres características que distingue la [guía de textura superficial ASME B46.1](https://www.asme.org/getmedia/f22128e5-acad-429d-bc75-0ac4bdffdf44/b46-1-2019-11x17-poster.pdf#page=1), junto con la ondulación y la orientación de las marcas. Las huellas visibles de la fresa CNC influyen en el resultado de rugosidad, pero una cara arqueada, un escalón entre pasadas o el sentido de las marcas afectan a la pieza por separado. Si alguna de estas características importa para tu pieza, indica en el plano qué se mide y en qué dirección.

Una cara fresada por CNC puede cumplir el límite de rugosidad y aun así fallar si una raya atraviesa la trayectoria de la junta. Recoge ese requisito en el plano, en una muestra aprobada o en un criterio de aspecto por escrito. Para una cara visible, acompaña el acabado nominal con las condiciones de observación y la zona que debe protegerse. Así el proveedor puede cotizar la manipulación y el acabado en función de las superficies que quedarán a la vista durante el uso.

La indicación de rugosidad también debe señalar un lugar accesible para el instrumento. En el fondo de una cavidad estrecha, una franja de apoyo corta o una esquina hundida quizá no quepa el mismo montaje del palpador que en una cara grande. Acuerda el punto de lectura, el método, la dirección, los parámetros de evaluación y cómo se informará el resultado. Si la medición por contacto resulta impracticable, acuerda con nosotros la alternativa antes de emitir el plano, sin esperar a revisar la primera pieza.

Nuestra [guía de planos](https://www.lzz-cnc.com/resources/technical-guides/critical-features-cnc-drawing/) distingue la textura superficial de los controles de tamaño y posición del elemento funcional. Explica al operario por qué importa un acabado para que la cotización incluya la operación y la prueba adecuadas. Así también evitas que al retocar el aspecto se elimine material de una zona de ajuste por pulido.

## ¿Qué elementos conviene usar como referencias de fresado?

Para elegir las referencias de fresado CNC, empieza por cómo se asienta la pieza en tu equipo. La cara plana de montaje suele ser la referencia primaria porque sirve de asiento. Un agujero de posicionamiento, un lateral mecanizado o un elemento para pasador orientan los ejes restantes según cómo se restrinja el movimiento de la pieza en el ensamble y la norma del plano. Un borde exterior fácil de localizar carece de valor como referencia si queda libre en el ensamble.

En una carcasa, el conjunto de referencias determina la posición del alojamiento respecto a su soporte. La cota del alojamiento define el ajuste a lo largo de la longitud funcional y la tolerancia de posición en el fresado CNC indica dónde debe quedar su eje respecto a las referencias elegidas. Un agujero de montaje cercano tiene su propio intervalo de medidas y su límite de posición. Si mides con un calibrador desde el lado más cómodo, puedes pasar por alto justo el desplazamiento que querías controlar.

Cuando la pieza tiene elementos en varias caras, las referencias deben mantenerse durante el mecanizado y la inspección. Una cara primaria creada en el primer montaje sirve de asiento en el siguiente dispositivo, y un agujero para pasador o un borde conserva la orientación al girar la pieza. Si una operación posterior elimina un elemento de posicionamiento, la secuencia debe prever otra forma de mantener las referencias. El mecanizado en 5 ejes exige el mismo detalle, porque la pieza terminada también pasa al banco de inspección.

| Elemento de montaje | Detalle que debes mostrar en el plano | Resultado que puede indicar el informe |
| --- | --- | --- |
| Cara de asiento | Superficie de apoyo y límites de acabado y forma | Superficie medida en el estado especificado |
| Alojamiento de posicionamiento | Diámetro funcional, profundidad útil, posición y referencia | Tamaño y posición del eje vinculados a la revisión de la pieza |
| Patrón de montaje | Posiciones nominales y variación permitida respecto a las referencias | Resultados de los agujeros identificados, con montaje y método |
| Superficie con holgura | Dónde se prohíbe la interferencia | Comprobación respecto a la envolvente especificada o la pieza de acoplamiento |

Nuestra [guía de patrones de pernos y referencias](https://www.lzz-cnc.com/resources/technical-guides/datums-and-hole-position-on-circular-machined-parts/) explica por qué un diámetro correcto del círculo de pernos no garantiza la posición de cada agujero. El mismo razonamiento se aplica a un patrón rectangular después de voltear la pieza. En una familia de piezas intercambiables, indica la referencia que comparten para que el resultado de posición verdadera refleje el montaje real.

## ¿Qué dimensiones cambian después del acabado?

Acepta un ajuste fresado en su estado de uso. En el aluminio anodizado, el recubrimiento cambia la medida funcional y el borde de una máscara o una acumulación en una esquina pueden coincidir con una superficie de acoplamiento. Señala qué dimensiones se aplican después del acabado, qué zonas se protegen y dónde se permite una transición. Nuestra [guía de enmascarado del aluminio](https://www.lzz-cnc.com/resources/technical-guides/which-aluminum-features-need-masking-before-anodizing/) aborda estas decisiones para alojamientos, roscas y contactos. En su ejemplo, un recubrimiento que se supone añade 8 micrómetros por lado reduce el diámetro de un alojamiento en unos 16 micrómetros.

La misma revisión se aplica a los demás materiales que fresamos. Entre las opciones de fresado CNC, la página del servicio incluye aluminio 6061 y 7075 con el estado metalúrgico especificado, acero y acero inoxidable por grado, estado de suministro y tratamiento térmico, cobre y latón, y plásticos de ingeniería por grado, carga y estado de suministro. Una superficie de acero tratado puede requerir una operación adicional que altere el tamaño o la textura. Un ajuste en plástico varía con la temperatura, la humedad y la fuerza del instrumento, por lo que una cavidad de nailon de paredes delgadas se mide de forma distinta a una cavidad ancha de aluminio. Nuestra [guía de superficies de acoplamiento terminadas](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/) detalla la documentación y la geometría necesarias para cada material.

No hace falta indicar en todos los planos el sobrematerial para el acabado de una pieza fresada. Es una decisión de proceso. Quienes mecanizan y aplican el acabado necesitan la medida final y el intervalo admisible. Con su secuencia de operaciones determinan los límites previos al acabado que permiten obtenerlos. Si un elemento debe quedar sin recubrir, define el perímetro protegido y el estado aceptable. Si otra operación recupera una dimensión después del acabado, decide si en ese punto se admite metal expuesto.

Envíanos una sección por la cajera más profunda y un croquis del conjunto acoplado. Te comentaremos la trayectoria de la herramienta y las referencias para toda la pieza. Añade la medida final y el tratamiento propuesto mediante nuestro [formulario de consulta de planos](https://www.lzz-cnc.com/quote/) y revisaremos la viabilidad del corte y el método de inspección antes de que apruebes el plano para fabricación.

## Preguntas frecuentes

### ¿Un cuarto eje siempre evita un segundo montaje?

No. Un cuarto eje pone otras caras al alcance del husillo mientras la pieza sigue sujeta, pero la sujeción o el apoyo ocultan al menos una cara. Una operación indexada también necesita espacio para el portaherramientas en cada ángulo requerido. Pide al proveedor que muestre qué elementos se mecanizan con una sola sujeción, cuáles necesitan otra orientación y cómo recupera las referencias exigidas por el plano. Un segundo montaje con una transferencia precisa de las referencias suele ser más económico.

### ¿Puede una cajera profunda fresada por CNC tener una esquina vertical viva?

No. Una fresa redonda siempre deja un radio interior. El radio interior mínimo que puedes indicar para el fresado CNC equivale al radio de la fresa más pequeña que alcance la profundidad, y una herramienta larga y delgada corta con poca estabilidad. Si la pieza de acoplamiento tiene una arista en ángulo recto, considera un radio mayor, un alivio en la esquina u otro proceso. Antes de elegir, muestra dónde hay contacto, porque cada opción afecta a una superficie distinta y tiene un costo diferente.

### ¿Existe un espesor mínimo de pared estándar para piezas fresadas?

No. El mínimo útil depende de la altura y la longitud libre de la pared, del material, del apoyo durante el corte, del acceso de la herramienta y de la forma final que debe conservar. Muestra en el plano la zona más delgada y el material que la sostiene, y acuerda si se verificará en estado libre o con sujeción. Pide al taller que revise tu pieza concreta antes de confiar en un valor de catálogo que no tiene en cuenta la longitud libre ni el apoyo.

### ¿La rugosidad superficial equivale a una marca visible de la herramienta?

No. La rugosidad superficial es una medición de textura realizada en condiciones definidas. Una línea visible puede deberse a la orientación de las huellas de la fresa, a una ondulación, a una raya o a un escalón entre pasadas. Cada causa afecta de modo distinto al sellado y al aspecto. Cuando la pieza requiera ambos controles, indica la textura que se medirá, la dirección y los límites de las marcas visibles. Una muestra visual aprobada resuelve una duda de aspecto más rápido que otra cifra de rugosidad.

### ¿Debo especificar un alojamiento con ajuste antes o después del recubrimiento?

Después, si la pieza se instala recubierta. Define el alojamiento en su estado funcional, lo que normalmente implica un límite de ajuste final después del recubrimiento. Si se recurre al enmascarado, el alojamiento aceptado queda sin recubrir y se indica en el plano el límite de la máscara. Los planes de proceso e inspección definen entonces qué dimensiones se comprueban antes del tratamiento para orientar el mecanizado y cuáles certifican las piezas que recibes.

## Fuentes

- [Ayuda de Autodesk Fusion, referencia de orientación de la herramienta](https://help.autodesk.com/cloudhelp/2025/ENU/FCAM/files/GUID-ABFCCC70-ECC1-4433-B73C-BBC2E52C0138.htm)
- [LZZ Precision, servicio de fresado CNC](https://www.lzz-cnc.com/capabilities/cnc-milling-service/)
- [LZZ Precision, selección del proceso CNC](https://www.lzz-cnc.com/resources/technical-guides/cnc-process-selection/)
- [Sandvik Coromant, guía técnica (C-1040-166), pág. 6](https://cdn2.sandvik.coromant.com/files/a53b485b-be0f-019d-8100-3f0d1619b9fa/566395ec-d74f-4b6c-a966-3f812baf7072/c-1040-166.pdf#page=6)
- [LZZ Precision, mecanizado CNC de una carcasa para pantalla de 29 pulgadas](https://www.lzz-cnc.com/machined-parts/machining-examples/29-inch-display-housing-cnc-machining/)
- [ASME, póster de textura superficial B46.1-2019](https://www.asme.org/getmedia/f22128e5-acad-429d-bc75-0ac4bdffdf44/b46-1-2019-11x17-poster.pdf#page=1)
- [LZZ Precision, elementos críticos en un plano de mecanizado CNC](https://www.lzz-cnc.com/resources/technical-guides/critical-features-cnc-drawing/)
- [LZZ Precision, referencias y posición de los agujeros en piezas circulares mecanizadas](https://www.lzz-cnc.com/resources/technical-guides/datums-and-hole-position-on-circular-machined-parts/)
- [LZZ Precision, elementos de aluminio que requieren enmascarado antes del anodizado](https://www.lzz-cnc.com/resources/technical-guides/which-aluminum-features-need-masking-before-anodizing/)
- [LZZ Precision, lista de comprobación de materiales y acabados](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/)
- [LZZ Precision, solicitar una cotización](https://www.lzz-cnc.com/quote/)
