## Empiece por las superficies que posicionan la pieza

El torneado suele ser la primera opción para mecanizar diámetros coaxiales, como los dos asientos de rodamiento de un eje. El fresado se presta a mecanizar planos, ranuras y cajeras que determinan el ajuste y a los que se accede desde una o más direcciones. Muchas piezas requieren ambas operaciones. Pensemos en una pieza cilíndrica con tres ranuras laterales. Se puede tornear primero y fresar las ranuras después. El plano debe indicar la posición de las ranuras respecto al agujero de centrado y la cara de apoyo. Reserve las tolerancias estrechas para las cotas que afectan al ajuste, elija el material según la carga, la temperatura y la humedad e indique hasta dónde llega cada acabado. En el informe de inspección deben figurar la revisión del plano y los resultados de las mediciones en las condiciones de entrega especificadas.

Volvamos a la pieza de tres ranuras. El agujero fija el eje de trabajo y la cara de apoyo hace de tope axial. Para orientar una ranura en una dirección concreta hace falta otra referencia angular en el plano. Se puede sujetar la pieza por una cara exterior de acabado decorativo sin utilizarla como origen del agujero de centrado. Si hay que recuperar una referencia al darle la vuelta a la pieza, elija una superficie que siga existiendo en esa fase.

## ¿Qué detalles de la pieza conviene fresar y cuáles tornear?

¿Cuántas superficies críticas se pueden mecanizar sin soltar la pieza? Si los diámetros críticos son coaxiales, lo habitual es empezar por el torno. Las ranuras y los planos determinarán qué operaciones pasan a la fresadora. El agujero y el resalte pueden mecanizarse en una misma sujeción. Para cada ranura hay que determinar cómo tomar esas dos superficies como referencia. En LZZ definimos de antemano cómo posicionar la pieza al sacarla de la primera máquina, porque de ello dependen el segundo útil y su costo.

El caso más sencillo es un eje. En el torno gira la pieza y la herramienta mecaniza un diámetro, un resalte, un agujero u otra superficie coaxial. En cambio, un bloque con una cajera rectangular, dos patas de apoyo y cuatro agujeros de fijación se suele fresar. Con el bloque sujeto, la fresa penetra en la cajera y recorre las caras. Que el bloque lleve también un agujero circular no obliga a tornearlo.

Una carcasa cilíndrica con un taladro transversal plantea otra cuestión. El alojamiento define el eje de trabajo y puede que el taladro solo comunique con un conducto si se sitúa en una posición angular concreta. Un centro de torneado con herramienta motorizada permite hacer algunos de esos taladros sin soltar la pieza. En una fresadora aparte quizá se pueda acceder mejor o usar una herramienta más adecuada. Pero el útil debe reproducir el eje y el origen angular del plano. De lo contrario, el taladro puede quedar desviado unos grados. En nuestra página de [torneado CNC](https://www.lzz-cnc.com/es/capacidades/torneado-cnc/) explicamos cómo se sitúan los taladros transversales, los planos y las ranuras respecto al eje de referencia torneado en ambas opciones.

| Geometría de la pieza | Proceso que conviene estudiar | Qué puede cambiar la decisión |
| --- | --- | --- |
| Agujero, asiento y resalte coaxiales | Torneado respecto a un eje común | Profundidad del agujero, apoyos y superficie que define el eje en el montaje |
| Bloque con cajera y agujeros de fijación | Fresado tomando como referencia la cara de montaje | Espacio para la herramienta, radio de esquina y relación con las demás caras |
| Cuerpo torneado con taladros transversales o descentrados, o caras planas | Torneado con herramienta motorizada o fresado posterior | Posición angular, acceso del palpador y referencias disponibles en la siguiente sujeción |
| Cara inclinada o contorno continuo | Posicionamiento indexado o mecanizado simultáneo en 5 ejes | Necesidad de variar la orientación durante el corte y espacio para el portaherramientas |

En el mecanizado indexado, la pieza o la herramienta gira hasta un ángulo fijo antes de cortar. En el simultáneo, el ángulo varía durante el corte. Un taladro inclinado suele poder hacerse desde una posición fija. Para un conducto curvo o una superficie de difícil acceso, hay que estudiar en conjunto la herramienta, el portaherramientas y el útil de sujeción. Además del filo, deben pasar el portaherramientas y el husillo. En [nuestra fábrica de Hangzhou](https://www.lzz-cnc.com/es/taller/) disponemos de 8 máquinas de cinco ejes y 10 tornos CNC. Este [ejemplo de mecanizado de varias caras](https://www.lzz-cnc.com/es/piezas/ejemplos-de-mecanizado/pieza-de-varias-caras-en-cinco-ejes/) muestra cómo se aprovecha una sujeción giratoria para acceder a la pieza.

<div id="tool-access-and-support" style="scroll-margin-top:120px"></div>

### ¿Se puede hacer el taladro transversal sin cambiar la sujeción?

En el [ejemplo de LZZ](https://www.lzz-cnc.com/es/piezas/ejemplos-de-mecanizado/torneado-y-fresado-de-pieza-cilindrica/), la pieza cilíndrica se tornea primero y después se fresa en una segunda sujeción. El [servicio de torneado CNC de Protolabs](https://www.protolabs.com/services/cnc-machining/cnc-turning/) emplea herramientas motorizadas para mecanizar, entre otros detalles, taladros radiales y planos. En un eje con un taladro transversal orientado respecto a una cara plana, una herramienta motorizada puede ahorrar un cambio de sujeción si tiene acceso a ambos. Si la cara plana ya está mecanizada, puede servir para orientar el eje en la segunda sujeción. En ambos casos, el pasador debe poder atravesar el taladro sin obstáculos. Acote su posición respecto al resalte y su ángulo respecto a esa cara. Incluya el desbarbado en la salida de la broca al interior del agujero longitudinal.

### ¿Cuándo hay que inclinar la herramienta?

En el [mecanizado 3+2](https://help.autodesk.com/cloudhelp/ENU/Fusion-CAM/files/MFG-3-PLUS-2-READ.htm), dos ejes giratorios fijan el ángulo antes de que avancen los ejes lineales. En una fresadora de cuatro ejes, el eje giratorio puede situar un casquillo en cuatro posiciones para taladrarlo o girar mientras se mecaniza un perfil continuo. Un [canal entre álabes](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/modelo-de-impulsor-para-cinco-ejes/) puede exigir el movimiento coordinado de cinco ejes. Incluya las mordazas en el modelo. Aunque la fresa pase entre los álabes, las mordazas pueden tapar la cara inferior de la pieza.

En una [cajera profunda](https://www.sandvik.coromant.com/en-gb/knowledge/milling/milling-holes-cavities-pockets/closed-pockets-or-angles), la anchura de la abertura y el radio de esquina limitan el diámetro de la fresa. Incluso en una máquina de cinco ejes, una fresa cilíndrica deja un radio interior. Si la esquina viva de la pieza que encaja en la cajera tropieza con ese radio, se puede proponer un alivio local, previa aprobación del responsable del diseño. Para series cortas, una [segunda sujeción de fresado](https://www.lzz-cnc.com/es/piezas/ejemplos-de-mecanizado/fresado-cnc-en-dos-montajes/) puede costar menos que fabricar un útil específico.

## ¿En qué cotas compensa pagar por una tolerancia más estrecha?

Conviene ajustar la tolerancia de una cota cuando su variación altera el funcionamiento. Para las demás suele bastar la tolerancia general. Un agujero de centrado fija el eje de la pieza montada. Un resalte sitúa otra pieza a lo largo de ese eje. En una cajera de paso, quizá solo importe el ancho en el punto por donde pasa un cable. Dedique el presupuesto de medición a las cotas que deciden si el conjunto se puede montar y si funciona.

En una carcasa fresada, la tapa puede atascarse si el rebaje de centrado es demasiado pequeño para el saliente de la tapa o si se deforma la cara de apoyo. Compruebe por separado el diámetro del rebaje y la planitud de la cara de apoyo según el plano. El diámetro exterior de la carcasa suele admitir más variación que el rebaje poco profundo donde encaja la tapa. El mecanizado y la inspección de cada superficie deben responder a su función. En la [guía de requisitos del plano](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/cotas-criticas-en-un-plano-cnc/) explicamos cómo asignar los límites a las superficies que centran y sostienen la pieza.

**Ejemplo.** Un agujero acabado admite entre 20,020 y 20,040 mm y el pasador correspondiente, entre 19,985 y 20,005 mm. Si solo se consideran los diámetros, la holgura diametral mínima es de 20,020 − 20,005 = 0,015 mm. La máxima es de 20,040 − 19,985 = 0,055 mm. Esos son los extremos que permiten las cotas aceptadas. Que un pasador largo se deslice libremente por varios apoyos dependerá también de la posición, la rectitud, la forma, la temperatura y el acabado.

Con ese cálculo se puede afinar más el presupuesto que pidiendo «mecanizado CNC de tolerancias estrechas» para toda la pieza. Si necesita 0,015 mm de holgura a lo largo de la zona de trabajo, el inspector debe saber en qué secciones medir el agujero y si la cota se exige después del tratamiento. Medir solo en la boca más accesible no permite saber cuánto mide el agujero donde trabaja el pasador.

El costo de estrechar las tolerancias se reparte entre cambios de herramienta, operaciones más lentas, manipulaciones adicionales y más tiempo de medición. Si se tornea el agujero y se fresa la ranura en otra sujeción, mantener la posición relativa suele costar más que controlar una cota mecanizada en una sola operación. Una pared flexible requiere apoyo durante el corte y un acuerdo sobre si se mide libre o apoyada después. Como referencia, en [nuestra fábrica](https://www.lzz-cnc.com/es/taller/) trabajamos con ±0,01 mm en determinadas cotas y ±0,005 mm en dimensiones críticas tras estudiar su viabilidad. Añadir un decimal no aclara qué ajuste se busca. Si nos explica cómo deben encajar las piezas, podemos presupuestar las operaciones necesarias.

## ¿Cuándo conviene elegir metal y cuándo plástico?

Para posicionar un conjunto de precisión bajo carga sostenida, empiece por estudiar un metal, sobre todo cuando importan la rigidez, la temperatura y la estabilidad dimensional. Un plástico técnico puede ser preferible en piezas deslizantes, aislantes o expuestas a la corrosión si el grado se adapta al servicio. Para seleccionar el material de una pieza mecanizada por CNC, tenga en cuenta las cargas reales, los productos químicos, las temperaturas y las limitaciones del montaje hasta poder especificar en el plano un grado y un estado de suministro.

En una carcasa de equipo, el peso puede inclinar la balanza hacia el aluminio y los lavados frecuentes o un ambiente muy corrosivo, hacia el acero inoxidable. La resistencia del aluminio, su respuesta al tratamiento y la disponibilidad de material varían con la aleación y el estado metalúrgico. La idoneidad del inoxidable depende de la aleación, el acabado y los agentes de limpieza. En nuestra página de [torneado CNC](https://www.lzz-cnc.com/es/capacidades/torneado-cnc/) figuran los aluminios 6061 y 7075 con el estado metalúrgico especificado y los inoxidables 303, 304 y 316L. Mecanizamos ambos grupos. La [guía de materiales y acabados](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/material-y-acabado-de-piezas/) explica qué revisar en el material de partida, los tratamientos y las superficies de contacto.

Un polímero mecanizado puede proporcionar aislamiento eléctrico o una superficie de deslizamiento de baja fricción. El acetal, el nailon y el PTFE difieren en rigidez, absorción de humedad y comportamiento bajo carga. La temperatura afecta al ajuste en todos ellos. Si el material absorbe agua, también influye la humedad. En la [guía de medición de plásticos](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/condiciones-de-medicion-en-plasticos/) usamos un coeficiente de dilatación supuesto de 100 × 10⁻⁶ /°C. Con un aumento de 10 °C, una longitud de 100 mm crece unos 0,10 mm y una de 400 mm, unos 0,40 mm. Especifique el formato de suministro, el grado y el acondicionamiento. Una pieza que cumple las cotas al salir caliente de la máquina puede quedar fuera de tolerancia al enfriarse en recepción.

Las secciones largas y delgadas requieren atención en cualquier material. Retirar material de una sola cara de un bloque grande puede alterar cómo apoya la sección restante. Al apretar un casquillo de plástico, la mordaza modifica el diámetro interior que se mide mientras está sujeto. El taller puede identificar las zonas vulnerables. El responsable del plano decide si la exigencia se aplica a la pieza libre, apoyada o montada. La decisión afecta tanto al precio como a la comprobación en recepción.

Antes de aceptar otro material, valore los cambios de estado metalúrgico, carga de refuerzo, limpieza, tratamiento y estabilidad dimensional, además de los requisitos normativos vinculados al grado. La indicación «plástico equivalente» no da al proveedor un criterio para demostrar que se mantiene el ajuste. Si admite alternativas, indique qué propiedades son imprescindibles y cotizaremos cada opción por separado.

## ¿Dónde debe terminar el tratamiento superficial?

Un panel puede necesitar tres acabados distintos. En la cara exterior texturizada importan la uniformidad del color y el aspecto. En un alojamiento de ajuste hay que controlar el diámetro después del tratamiento o delimitar la zona de enmascarado. Una superficie de puesta a tierra puede requerir metal desnudo y protección durante el embalaje. Para el aplicador sería sencillo tratar toda la pieza por igual, pero así no se cumplirían las tres funciones.

El anodizado del aluminio ilustra por qué hay que dibujar los límites. La capa crece también en los agujeros y las roscas donde debe encajar otra pieza. Nuestra [guía de anodizado y enmascarado](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/enmascarar-antes-del-anodizado/) explica cómo delimitar el acabado en agujeros, zonas de contacto, roscas y caras de apoyo. Supongamos que la capa sobresale 8 micrómetros de la superficie original por cada lado de un agujero. El diámetro útil se reduce unos 16 micrómetros. La reducción supera la holgura mínima de 0,015 mm del ejemplo anterior. Un agujero mecanizado a 20,020 mm antes del tratamiento quedaría en unos 20,004 mm y ya no admitiría un pasador de 20,005 mm. El agujero acabado queda 0,016 mm por debajo del límite inferior y presenta una interferencia diametral de 0,001 mm con el pasador de mayor diámetro.

Marque en el plano las zonas que deben enmascararse. Indique en el pedido el tipo de anodizado, el espesor de la capa y cualquier otro requisito de enmascarado. Para conservar el ajuste, se puede medir la cota final después del tratamiento o enmascarar la superficie y definir cómo se aceptará. En acero inoxidable, la elección entre pasivado y electropulido depende del grado y del entorno. El cepillado determina el aspecto y la dirección de la veta. La rugosidad especifica la textura que se medirá en una superficie concreta. La dirección del cepillado exterior sirve de poco a una junta que necesita una zona de asiento limpia para sellar.

Marque en el plano de acabados las zonas visibles y reserve una superficie oculta para los puntos de contacto inevitables. Si hay que colgar la pieza o sujetarla durante el tratamiento, acuerde esos puntos antes de fabricar. En un panel con junta perimetral continua, basta con desplazar unos milímetros una marca de contacto hasta la banda de sellado para que el conjunto falle.

Cuando el mecanizado y el acabado forman parte del mismo pedido, los presupuestamos juntos. Si se subcontrata el acabado, acuerde qué empresa lo aplicará y quién comprobará las cotas finales. Ambos informes deben identificar la operación y el estado de la pieza en el momento de la inspección.

## ¿Qué archivo indica al taller qué debe fabricar?

Envíe el modelo STEP y un plano con revisión controlada, salvo que su empresa apruebe las piezas mediante una definición basada en el modelo. El modelo STEP muestra superficies y espacios libres en tres dimensiones y puede incluir el volumen del material de partida. El plano establece tolerancias, roscas, referencias, acabados, procesos especiales y condiciones de inspección. Con un archivo que solo contiene la geometría, el taller tendría que suponer las tolerancias. Algunos proyectos incorporan al modelo información de fabricación del producto (PMI) sujeta a control de versiones. La documentación del [analizador y visor STEP del NIST](https://www.nist.gov/services-resources/software/step-file-analyzer-and-viewer) explica cómo se tratan esos datos geométricos y de fabricación. En ambos casos, le corresponde indicar qué archivo o conjunto de datos aprobado prevalece.

En la lista de archivos, vincule cada referencia de pieza a la versión de su modelo y su plano. Indique las unidades, qué documento prevalece en caso de discrepancia, la cantidad y qué se ha aprobado solo para pruebas. Una captura de pantalla sirve para señalar una duda, pero puede omitir cotas. Si el PDF permite una ranura de 8 mm y el modelo más reciente indica 9 mm, hay que decidir cuál se fabrica. Sin esa decisión, cada proveedor podría cotizar una ranura distinta.

Una vez iniciado el mecanizado CNC, el control de revisiones del plano afecta directamente al taller. Hay que identificar qué piezas en bruto se cortaron con la revisión anterior, qué versión se montará y si se pueden aprovechar las piezas en curso. Cambiar un requisito de sellado o de rosca puede afectar a la herramienta, el material y la documentación de inspección. El pedido debe precisar a partir de qué pieza o lote se aplica la revisión y si hace falta otra muestra. Nuestra [lista para solicitar presupuesto](https://www.lzz-cnc.com/es/recursos/pedidos/lista-de-datos-para-cotizar/) recoge estos datos.

El primer plano puede dejar pendientes algunas cuestiones comerciales. Lo importante es distinguir los requisitos abiertos de los límites aprobados. Por ejemplo, el responsable de ingeniería puede marcar un radio de cajera o un detalle de enmascarado como pendiente de revisión y pedirnos que valoremos su viabilidad.

## ¿Qué debe poder rastrearse en el informe de inspección de una pieza CNC?

¿Podría el inspector de recepción llegar a la misma decisión con solo leer el informe? Para un agujero crítico necesita la identificación de la cota, los límites especificados, el valor medido, el método y las condiciones de medición. El muestreo merece un apartado propio. Inspeccionar la primera pieza y medir el 100 % de las piezas enviadas son trabajos distintos. Ambos pueden especificarse en el pedido. En la página de [inspección en fábrica](https://www.lzz-cnc.com/es/taller/) detallamos el uso de máquinas de medición por coordenadas, medidores de altura y equipos ópticos, y cómo acordamos qué medir, cuántas unidades examinar y qué documentar para cada pieza.

La trazabilidad del material vincula cada pieza con el material recibido y cortado. Si necesita el número de lote o de colada, defina cómo se conservará esa relación al cortar el material, combinar partidas en una serie o enviar piezas a un proveedor de acabados. El certificado debe identificar el grado, el estado de suministro y el lote. La documentación del envío debe permitir relacionarlos con las piezas de cada caja. El certificado de acabado identifica el tratamiento y el lote al que se aplica.

El plan de inspección de la primera pieza distingue las mediciones que permiten aprobarla de las pruebas que aún requiere el equipo montado. Una máquina de medición por coordenadas permite medir la posición de un elemento respecto a una referencia. La compresión de una junta o el movimiento libre bajo carga se comprueban por separado. Incluimos en el presupuesto los informes dimensionales acordados. Para reproducir las condiciones de montaje necesitamos las piezas que acoplan con la suya y un método definido.

Cuando quiera que estudiemos la pieza, envíenos el modelo, los requisitos aprobados, el material previsto y las superficies de contacto que determinan la aceptación mediante el [formulario de solicitud de presupuesto](https://www.lzz-cnc.com/es/cotizacion/). Adjunte una vista anotada de las dos piezas acopladas y un ejemplo del informe que necesita. Le indicaremos el costo y qué operación de fresado o torneado CNC requiere un estudio más detallado. Una vez fijados el proceso y los controles finales, todos los proveedores podrán cotizar con el mismo plano y las mismas condiciones de entrega. La guía para [comparar presupuestos de mecanizado CNC](https://www.lzz-cnc.com/es/recursos/pedidos/comparar-cotizaciones-cnc/) explica cómo revisar cada partida.

## Preguntas frecuentes

### ¿Un agujero circular obliga a tornear toda la pieza?

No. El torneado suele ser adecuado cuando las superficies importantes comparten eje, como en un eje o un casquillo. Una pieza cilíndrica con un agujero de centrado y ranuras laterales puede pasar del torno a la fresadora si el torno no tiene acceso a las ranuras. Un bloque con apoyos planos, una cajera y un agujero circular se puede fresar y acabar el agujero a la medida y en la posición especificadas. Defina una referencia angular si una cara plana o un taladro transversal debe quedar orientado respecto a otro elemento.

### ¿A qué cotas se les puede aplicar la tolerancia general del plano?

En una cara con holgura suele bastar la tolerancia general si se puede montar la pieza incluso en el caso más desfavorable. Reserve los límites más estrechos para los ajustes, los contactos móviles, el sellado o la alineación. Cada límite más estrecho puede añadir operaciones y tiempo de medición. En las cotas críticas, indique la referencia, el tamaño o la posición admisibles y las condiciones de inspección final. Así el proveedor sabe dónde concentrar el trabajo adicional.

### ¿Se puede sustituir una pieza de aluminio por otra de plástico mecanizado?

No directamente. El plástico tiene que soportar la carga y el entorno de la pieza de aluminio y cumplir sus requisitos dimensionales. La rigidez, el calor, la humedad, el desgaste y los apoyos pueden alterar el ajuste o la carga de montaje. Especifique el grado del polímero y el estado del material de partida. Acuerde la temperatura y los apoyos para medir la pieza acabada. Que las cotas coincidan en el banco de trabajo solo permite superar la primera comprobación.

### ¿Puedo dejar sin anodizar un alojamiento de ajuste y anodizar el exterior?

Sí, si el proceso admite enmascarar el alojamiento y el plano indica la medida final y el límite de la máscara. Señale qué superficie debe protegerse, dónde se admite una transición y qué límites debe cumplir el diámetro tras el acabado. Un rebaje profundo, una rosca pequeña o una zona de contacto requieren un estudio específico. Fije las condiciones de inspección antes de pedir precio para que todos los talleres presupuesten el mismo alojamiento.

### ¿Recibiré un informe dimensional si envío un archivo STEP?

No por el mero hecho de enviarlo. El modelo STEP contiene la geometría y, en ocasiones, información de fabricación aprobada. El informe dimensional recoge los resultados medidos frente a los requisitos aplicables. Para prepararlo, el proveedor necesita conocer las tolerancias, las características que debe medir, el muestreo y la identificación de la pieza o muestra. Vincule los resultados a la revisión y al lote del pedido para que recepción pueda comprobar que corresponden a la versión entregada.

## Fuentes

- [LZZ Precision: servicio de torneado CNC](https://www.lzz-cnc.com/es/capacidades/torneado-cnc/)
- [LZZ Precision: fábrica y control de calidad](https://www.lzz-cnc.com/es/taller/)
- [LZZ Precision: mecanizado de varias caras en cinco ejes](https://www.lzz-cnc.com/es/piezas/ejemplos-de-mecanizado/pieza-de-varias-caras-en-cinco-ejes/)
- [LZZ Precision: características críticas en un plano de mecanizado CNC](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/cotas-criticas-en-un-plano-cnc/)
- [LZZ Precision: selección del material y el acabado](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/material-y-acabado-de-piezas/)
- [LZZ Precision: condiciones de medición de las piezas de plástico mecanizadas](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/condiciones-de-medicion-en-plasticos/)
- [LZZ Precision: superficies de aluminio que conviene enmascarar antes del anodizado](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/enmascarar-antes-del-anodizado/)
- [NIST: analizador y visor de archivos STEP](https://www.nist.gov/services-resources/software/step-file-analyzer-and-viewer)
- [LZZ Precision: datos para solicitar un presupuesto de mecanizado CNC](https://www.lzz-cnc.com/es/recursos/pedidos/lista-de-datos-para-cotizar/)
- [LZZ Precision: solicitar presupuesto](https://www.lzz-cnc.com/es/cotizacion/)
- [LZZ Precision: cómo comparar presupuestos de mecanizado CNC en China](https://www.lzz-cnc.com/es/recursos/pedidos/comparar-cotizaciones-cnc/)
