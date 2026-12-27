## Respuesta rápida

Utilice el mecanizado simultáneo de cinco ejes cuando la herramienta deba cambiar de orientación durante el corte para seguir un álabe o un conducto, o para salvar un obstáculo. En caras y taladros inclinados con entrada y salida despejadas, el mecanizado indexado 3+2 es más sencillo de programar. Para elegir entre el mecanizado 3+2 y el simultáneo de cinco ejes, modele el portaherramientas, el material en bruto completo y el utillaje en sus posiciones reales. Al inclinar la herramienta para evitar una pared, el husillo puede chocar con una brida. En zonas delgadas o curvas, especifique qué sostiene la pieza durante el acabado y cómo medirla una vez liberada de la sujeción.

## ¿Cuándo tiene que inclinarse la herramienta durante el corte?

Al comparar el mecanizado 3+2 con el mecanizado simultáneo de 5 ejes, siga la orientación del eje de la herramienta desde la entrada hasta la salida. El mecanizado indexado de 5 ejes mantiene un ángulo fijo durante el corte. En una trayectoria simultánea, la herramienta cambia de orientación al recorrer la superficie. Comprobamos el espacio libre a lo largo de toda la trayectoria, incluidos los desplazamientos entre cortes. Si admite un cambio de radio, señale en qué esquina queda holgura con la pieza acoplada para que podamos proponer la opción más sencilla.

En un taladro inclinado, la broca necesita un paso libre a lo largo del eje del orificio. Si la máquina puede mantener ese ángulo y hay espacio para la broca, basta con indexar. En el mecanizado indexado 3+2, los ejes rotativos se mueven entre posiciones de mecanizado y permanecen bloqueados durante el corte. La [guía de desbaste 3+2 de Autodesk](https://help.autodesk.com/cloudhelp/ENU/Fusion-CAM/files/MFG-3-PLUS-2-READ.htm) muestra cómo planificar cortes desde varias orientaciones fijas.

Las [directrices de fresado de Protolabs](https://www.protolabs.com/services/cnc-machining/cnc-milling/design-guidelines/) citan los taladros fuera de eje como ejemplo de mecanizado indexado 3+2. Al comparar presupuestos para una pieza con taladros inclinados y un conducto curvo, pregunte qué operación requiere variar la inclinación de forma continua. Es posible que el proveedor pueda realizar todos los taladros por indexación y necesite movimiento simultáneo para acabar el conducto.

En un álabe o un conducto redondeado, puede que la única trayectoria viable exija inclinar la herramienta a medida que avanza. En ese caso, el movimiento simultáneo de cinco ejes permite mantener el ángulo necesario o evitar una colisión durante el corte. Ese movimiento requiere más tiempo de programación y verificación. Para mecanizar un contorno liso con una fresa de punta esférica no siempre hace falta variar la inclinación continuamente. Si la zona es accesible y una orientación fija da un acabado aceptable, conviene elegir la trayectoria más sencilla.

En geometrías complejas es habitual combinar el mecanizado 3+2 y el simultáneo de cinco ejes en la misma máquina. Desbastamos las zonas abiertas desde orientaciones fijas con herramientas más cortas y rígidas, y solo variamos la orientación en la parte de la superficie curva que lo requiere. Donde confluyen las trayectorias, compruebe si queda una marca de empalme o cambia la textura. Indique en el plano dónde se necesita una superficie funcional continua o una transición que deba verificarse mediante medición.

Describa la función de la superficie antes de especificar una máquina. Si un borde necesita una entrada suave para una junta o una interfaz giratoria, delimite la zona y especifique el perfil y el acabado. Si el contrato exige un proceso o una homologación, indíquelo en una línea aparte para que el taller pueda distinguir esa exigencia de una preferencia por reducir el número de montajes. Tenemos en cuenta ambos aspectos al revisar un [plano para mecanizado CNC de cinco ejes](https://www.lzz-cnc.com/capabilities/5-axis-cnc-machining/).

## ¿Hay espacio para el portaherramientas al mecanizar un socavado?

Para mecanizar socavados en 5 ejes, empiece por el de acceso más restringido y represente en la misma sección la fresa, el cuello y el portaherramientas. La punta puede alcanzar un punto del modelo mientras el resto del conjunto choca con el material en bruto, una pared o una brida. El giro de la mesa puede aumentar o reducir la holgura. Al verificar el acceso de la herramienta en el mecanizado de 5 ejes, compruebe la aproximación, el corte, la salida y el desplazamiento a la siguiente posición.

En el socavado más profundo, muestre la punta, el cuello y el portaherramientas en el ángulo en que este último pasa más cerca del material en bruto. Trace la sección por la parte más estrecha de la abertura, de modo que se vea la zona de trabajo situada detrás. Marque el límite de la superficie y las esquinas adyacentes que nos permitiría modificar. Un cuello rebajado o una fresa para socavados permite acceder a ciertas geometrías, pero un voladizo largo favorece las vibraciones autoexcitadas y puede obligar a usar herramientas más pequeñas. Una máquina mayor no resuelve el problema si la abertura de la pieza limita el acceso.

Al inclinar la herramienta, el portaherramientas puede evitar una interferencia y encontrar otra. La [referencia de Autodesk sobre prevención de colisiones](https://help.autodesk.com/cloudhelp/ENU/Fusion-CAM/files/MFG-REF-3D-STEEP-SHALLOW-COLLISION-AVOIDANCE.htm) describe cómo variar la inclinación para mantener la holgura del mango y del portaherramientas. La simulación debe incluir la herramienta, el material en bruto, los portaherramientas y las bridas reales. Si falta una brida en el modelo, la simulación no detectará una colisión con ella.

Si una pared encierra por completo la zona que se va a mecanizar, estudie otras opciones antes de cerrar el diseño. Puede cambiar la dirección de entrada, aprobar un rebaje, elegir otro proceso o dividir la pieza. Dividirla añade un elemento de posicionamiento, fijaciones y una comprobación de montaje. Evalúe cómo afectaría a la función antes de decidir. Con una sección y el modelo, señalamos las zonas accesibles y aquellas que aún requieren una decisión sobre el diseño o el utillaje.

| Pregunta sobre el acceso | Qué debe incluir la revisión |
| --- | --- |
| ¿Puede entrar la herramienta? | Abertura, orientación del husillo inclinado y geometría real de la fresa y del cuello |
| ¿Puede acabar toda la superficie? | Material adyacente, portaherramientas y aproximación en cada posición necesaria |
| ¿Puede retirarse la herramienta y realizarse la indexación? | Trayectoria de retirada, bridas, giro de la pieza y siguiente montaje |
| ¿Se puede inspeccionar la superficie? | Acceso del palpador u otro instrumento, estado de las referencias y zona que debe cubrir el informe |

## ¿Qué cabe en la máquina de cinco ejes?

El material en bruto y el utillaje necesitan espacio en todos los giros, incluso antes de retirar material en la primera pasada de desbaste. Ese espacio determina los límites de tamaño de las piezas en el mecanizado de 5 ejes. En un ángulo puede sobrar espacio por encima del husillo. Con otra inclinación, una esquina de un utillaje sobredimensionado puede ocuparlo. La configuración propuesta debe tener en cuenta las dimensiones y la carga máxima de la mesa, la inclinación útil, la longitud de la herramienta, los apoyos y el acceso del palpador. Comparar solo los recorridos XYZ puede inducir a error.

Envíe las dimensiones exteriores del material en bruto junto con el modelo acabado. Una pieza fundida, una forja o un bloque sobredimensionado puede tener resaltes y sobrematerial que se eliminarán después. La forma inicial puede provocar una colisión en un movimiento que el modelo acabado permite. Revisamos tanto el estado inicial como el final, cuando quedan zonas delgadas y menos material de apoyo.

El plano del utillaje debe mostrar la posición de las piezas y los giros previstos. Un bloque pesado descentrado sobre la mesa cambia las exigencias del montaje. Indique su peso y, cuando proceda, el peso del utillaje y su posición respecto a los ejes rotativos. La aprobación del montaje depende de la capacidad nominal de la máquina para esa configuración exacta. Nuestro [ejemplo de taller de mecanizado de varias caras](https://www.lzz-cnc.com/machined-parts/machining-examples/five-axis-machining-multi-face-parts/) muestra un montaje en mesa giratoria y el espacio que necesitan los elementos cercanos cuando gira la pieza.

Puede haber holgura en la posición de corte con el husillo cerca de una cara y, aun así, la herramienta puede atravesar otra zona del utillaje durante la aproximación. El programa necesita una posición segura de retirada antes de cada giro de indexación o cambio de herramienta. Al revisar el montaje se comprueban esas transiciones y las trayectorias de corte. Cuando hay poco espacio, la verificación de la holgura del utillaje en el mecanizado de 5 ejes determina si se pueden mecanizar ambas caras sin soltar la pieza.

Envíe juntos el modelo del material en bruto, el utillaje y la envolvente de la herramienta para que podamos comprobar el espacio libre en el ángulo de giro máximo. Debería recibir una vista anotada con las holguras de la herramienta y del husillo en el ángulo más desfavorable, o una lista escrita de las zonas que requieren otro montaje. Para una pieza alta, por ejemplo, podemos comparar un utillaje de perfil bajo con dos montajes en una mesa basculante y presupuestar la configuración viable.

## Por qué una sección delgada necesita apoyo después del desbaste

Una sección delgada cambia a medida que se retira material. Al llegar a la pasada de acabado ya se ha eliminado el material que le daba rigidez al principio. En un álabe estrecho o una pared alta, la fuerza de corte desplaza la superficie durante el mecanizado. La presión de una brida también puede deformar la pieza respecto a su estado libre. Ambos efectos alteran la dimensión local y el posicionamiento de la pieza en la siguiente operación.

Al mecanizar secciones delgadas en 5 ejes, solemos conservar sobrematerial en una zona protegida hasta una fase avanzada, sujetar el bloque por su parte más rígida o retirar material por etapas. La elección depende del material en bruto, la geometría y la superficie. Indique dónde se puede dejar una lengüeta de sujeción, qué superficies admiten contacto con el utillaje y cuáles quedarán visibles tras el montaje. Si la lengüeta se corta al final, el plan debe incluir su retirada y el estado admisible del borde.

Los álabes delgados con caras opuestas plantean otra decisión. Si se acaba una cara mientras la otra aún conserva mucho espesor, la forma cambia al mecanizar la segunda. Para limitar la deformación de las paredes en el mecanizado de 5 ejes, trabajamos por etapas para mantener el apoyo alrededor del perfil funcional. El plano debe indicar si la comprobación final se realiza en estado libre o sobre apoyos. La inspección debe respetar esa condición aunque durante el corte haya resultado más cómodo sujetar la pieza de otra manera. Esto es especialmente importante cuando la pieza asienta sobre otros componentes y se deforma bajo la carga que ejercen.

Nuestro [estudio de una carcasa de pantalla](https://www.lzz-cnc.com/machined-parts/machining-examples/29-inch-display-housing-cnc-machining/) muestra una amplia superficie de apoyo bajo un panel mecanizado desde arriba. En una pared curva y delgada cambian la carga y la dirección de la herramienta, pero se plantean las mismas preguntas. ¿Qué zonas sostienen la pieza a medida que se retira material y qué observará el inspector al quitar los apoyos? Si hay dudas, prevea en la revisión del diseño una prueba con mediciones o una modificación aprobada antes de fabricar el lote.

## Cómo especificar el acabado de una cara curva

En una cara curva, la indicación de acabado superficial para mecanizado de 5 ejes debe especificar tanto el perfil global como la textura superficial. El conducto de un rodete o una guía de forma pueden cumplir la tolerancia de perfil y presentar crestas transversales a la dirección de trabajo. Una pieza pulida uniformemente puede quedar fuera de la tolerancia de contorno. Marque en el plano la zona funcional y especifique la forma, la rugosidad y la orientación de las estrías que requiere.

El paso lateral entre trayectorias contiguas de una fresa de punta esférica deja una pequeña cresta. La curvatura local, la orientación de la herramienta y el punto de contacto influyen en el resultado real. La sujeción y las vibraciones también afectan a la lectura del instrumento. La altura de cresta prevista en el mecanizado de 5 ejes ayuda a decidir dónde reducir el paso entre pasadas. El informe final debe recoger los valores medidos de la característica especificada en los puntos indicados en el plano.

**Ejemplo:** Para una punta esférica ideal sobre una zona plana, la altura de cresta es h = R − √[R² − (s/2)²], donde R es el radio de la esfera y s es el paso lateral. Con R = 5 mm y s = 1 mm, h es de aproximadamente 0,0251 mm. Con un paso de 0,5 mm, h es de aproximadamente 0,0063 mm. Son valores geométricos para una zona plana. No predicen Ra ni demuestran el acabado de una pieza curva. Reducir el paso a la mitad duplica las pasadas en esa zona. Compare el tiempo de máquina adicional con la textura que necesita la superficie funcional.

El lugar de medición condiciona lo que se puede especificar. En una superficie exterior amplia se puede realizar un trazado de rugosidad en la dirección acordada en el plano. Un conducto interno estrecho requiere otro instrumento, una réplica de la superficie si se autoriza o una verificación alternativa en una zona accesible. La [guía de textura superficial ASME B46.1](https://www.asme.org/getmedia/f22128e5-acad-429d-bc75-0ac4bdffdf44/b46-1-2019-11x17-poster.pdf#page=1) distingue la rugosidad, la ondulación y la orientación de las estrías. Una cara funcional mecanizada suele exigir el control de varias de estas características.

Los tratamientos posteriores vuelven a modificar la superficie. El suavizado de transiciones o el pulido retiran material del perfil, y un recubrimiento modifica la cota final de contacto. Revisamos el plano teniendo en cuenta el estado en el que se aceptarán la forma y la textura. Así evitamos dedicar tiempo de máquina a conseguir una superficie lisa que después se modificará sin límites acordados.

Cuando dos perfiles mecanizados con distintas orientaciones de la herramienta se unen en una superficie funcional, conviene examinar la transición. Una textura uniforme puede terminar en un escalón o en marcas de herramienta orientadas en otra dirección. Señale en el plano dónde se permite suavizar la unión y qué perfil debe respetarse en toda la transición. El informe deberá incluir mediciones en la propia unión además de las zonas de fácil acceso a ambos lados. En una banda de contacto, esto determina si las zonas medidas representan las condiciones de uso de la pieza.

## ¿Qué aleación y qué estado deben figurar en el pedido?

Indique la designación completa del grado, la forma del producto y el estado de suministro. Un bloque de aluminio de alta resistencia, el Ti-6Al-4V y la aleación de níquel 718 se mecanizan de forma muy distinta y requieren diferentes materiales de partida, herramientas y secuencias. Especifique la aleación que exige el diseño antes de pedir al taller que proponga un proceso o una alternativa.

Para el mecanizado de titanio en 5 ejes, identifique primero la variante. La [ficha técnica del Ti-6Al-4V de TIMET](https://www.timet.com/documents/datasheets/alpha-and-beta-alloys/timetal-6-4.pdf) presenta el 6-4 estándar junto con la variante ELI (ASTM grado 23) para piezas críticas frente a la fractura. Indica resistencias mínimas distintas para barras recocidas adquiridas según ASTM B348 o ASTM F136 y señala que la aleación solo se puede endurecer en secciones de hasta 1,0 pulgada de espesor. Para el mecanizado de Inconel en 5 ejes, el [boletín de Special Metals sobre la aleación 718](https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-718.pdf) indica que el 718 destinado al mecanizado suele adquirirse recocido en fábrica o con alivio de tensiones. El material recocido se mecaniza con mayor facilidad y prolonga la vida de la herramienta, mientras que el endurecido por envejecimiento ofrece un acabado algo mejor. Las fichas técnicas describen los estados del material. La especificación del producto y el certificado del lote determinan qué material requiere el pedido.

Aplicar el tratamiento térmico antes o después del mecanizado de 5 ejes afecta a las dimensiones finales. Uno de los tratamientos estándar del boletín comienza con un recocido de solubilización a 1700-1850°F, seguido de un envejecimiento a 1325°F durante 8 horas y un enfriamiento en horno hasta 1150°F, con un tiempo total de envejecimiento de 18 horas. Una pieza acabada antes del envejecimiento pasa por ese ciclo con sus dimensiones finales. Si el tratamiento deforma la pieza, el plano puede prever sobrematerial en las zonas funcionales para una pasada de acabado posterior. Si se exige una dureza final o un resultado de tratamiento determinado, especifique quién entrega el informe y qué inspección se realiza después. Toda confirmación sobre disponibilidad del material o idoneidad de la herramienta se limita al material, la geometría y la operación ofertados.

Revisamos las piezas complejas teniendo en cuenta todas las condiciones del pedido. Para una pieza de titanio o de aleación de níquel, envíenos el grado, la especificación de compra, los datos del material en bruto, los requisitos de dureza o tratamiento, las zonas con tolerancia de perfil y la aplicación. Durante la [revisión del plano](https://www.lzz-cnc.com/quote/) comprobamos la disponibilidad del material y el acceso de las herramientas y los instrumentos de inspección para esa configuración. En el presupuesto confirmamos qué materiales podemos suministrar y qué ensayos especiales podemos realizar.

## Preguntas frecuentes

### ¿Los taladros inclinados siempre requieren movimiento simultáneo de cinco ejes?

No. Los taladros de ángulo fijo suelen realizarse mediante mecanizado indexado 3+2, con una orientación bloqueada por taladro, siempre que la herramienta y el portaherramientas tengan espacio para entrar y salir y el utillaje no interfiera en esa posición. El movimiento simultáneo se utiliza en superficies que exigen cambiar la orientación de la herramienta durante el corte, como los álabes y los conductos curvos. Determine las direcciones que exige cada elemento y elija el movimiento más sencillo que permita alcanzarlo.

### ¿Basta con inclinar la herramienta para acceder a cualquier socavado?

No. La herramienta inclinada solo alcanza un socavado si el filo, el cuello, el portaherramientas y el husillo pueden recorrer toda la trayectoria de aproximación, corte y salida. La inclinación puede apartar el portaherramientas de una zona, pero la herramienta aún necesita pasar por la abertura y disponer de espacio durante todo el corte. Incluya el utillaje y el material en bruto en el modelo. Si la geometría impide el paso, evalúe si un rebaje, otra orientación o un proceso distinto son compatibles con la función de la pieza.

### ¿Cómo indico al proveedor qué apoyo necesita una pieza delgada mecanizada en cinco ejes?

Especifique el espesor mínimo de pared, las superficies que admiten contacto con el utillaje o las lengüetas y el estado en que se inspeccionará la pieza. El taller planificará cómo sostener el material en bruto antes y después de retirar gran parte de él. La verificación del perfil acabado debe indicar si la pieza está libre o sobre apoyos. En este último caso, los apoyos y los límites deben poder reproducirse en la inspección de recepción.

### ¿Puedo especificar la altura de cresta en lugar de un límite de rugosidad?

No. La altura de cresta es la altura geométrica prevista del resalte entre pasadas, calculada a partir del radio de la herramienta, el paso lateral y la geometría. El límite de rugosidad se aplica a la textura de la pieza entregada, medida en el lugar y la dirección acordados. Utilice la altura de cresta para planificar la trayectoria y el límite de rugosidad para aceptar la pieza. Muchas superficies funcionales curvas requieren ambos parámetros, además del perfil global y la indicación de las marcas de herramienta admisibles.

### ¿Basta con indicar la aleación para presupuestar el mecanizado de cinco ejes?

No. El presupuesto requiere el grado exacto, la forma del material de partida, el estado de tratamiento térmico y la certificación exigida. Estos datos condicionan las herramientas, los apoyos, la secuencia y la inspección final. El Ti-6Al-4V y su variante ELI requieren distintas condiciones de mecanizado y verificación, al igual que el 718 recocido y el envejecido. Si un proveedor propone otro grado o estado de suministro, solicite la aprobación del responsable del diseño antes de convertir el presupuesto en pedido.

## Fuentes

- [Ayuda de Autodesk Fusion: mecanizado 3+2](https://help.autodesk.com/cloudhelp/ENU/Fusion-CAM/files/MFG-3-PLUS-2-READ.htm)
- [Protolabs: directrices de diseño para fresado CNC](https://www.protolabs.com/services/cnc-machining/cnc-milling/design-guidelines/)
- [LZZ Precision: mecanizado CNC de 5 ejes](https://www.lzz-cnc.com/capabilities/5-axis-cnc-machining/)
- [Ayuda de Autodesk Fusion: prevención de colisiones en zonas de pendiente fuerte y suave](https://help.autodesk.com/cloudhelp/ENU/Fusion-CAM/files/MFG-REF-3D-STEEP-SHALLOW-COLLISION-AVOIDANCE.htm)
- [LZZ Precision: mecanizado de piezas de varias caras en cinco ejes](https://www.lzz-cnc.com/machined-parts/machining-examples/five-axis-machining-multi-face-parts/)
- [LZZ Precision: mecanizado CNC de una carcasa de pantalla de 29 pulgadas](https://www.lzz-cnc.com/machined-parts/machining-examples/29-inch-display-housing-cnc-machining/)
- [ASME: lámina sobre textura superficial B46.1-2019](https://www.asme.org/getmedia/f22128e5-acad-429d-bc75-0ac4bdffdf44/b46-1-2019-11x17-poster.pdf#page=1)
- [TIMET: ficha técnica de TIMETAL 6-4](https://www.timet.com/documents/datasheets/alpha-and-beta-alloys/timetal-6-4.pdf)
- [Special Metals: boletín técnico de la aleación INCONEL 718](https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-718.pdf)
- [LZZ Precision: solicitar presupuesto](https://www.lzz-cnc.com/quote/)
