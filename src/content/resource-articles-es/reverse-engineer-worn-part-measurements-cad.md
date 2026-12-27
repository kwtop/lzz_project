## Respuesta rápida

Usa el palpador para los ajustes, el escáner para la forma y distingue lo que has medido de lo que apruebas. Una máquina de medición por coordenadas (CMM) mide los elementos de ajuste accesibles según una alineación acordada. El escaneo óptico captura la forma exterior donde las superficies son visibles y adecuadas para el instrumento. Para reconstruir una pieza desgastada, combina la medición con CMM y el escaneo 3D cuando aporten datos distintos. Acuerda otro método para medir un agujero o conducto oculto, o verifica su geometría con documentación fiable. La malla registra la superficie tal como está hoy. El plano aprobado para fabricación fija las medidas nominales y tolerancias aceptadas después de revisar el desgaste, el material y el conjunto de acoplamiento. Si necesitas CAD editable, acuerda el formato nativo y la revisión antes de hacer el pedido.

## Cuándo conviene más un palpador que un escáner

Si comparas la CMM con el escaneo 3D para hacer ingeniería inversa, usa el palpador para los elementos que requieren ajuste y el escáner para los que solo deben tener el aspecto y la holgura adecuados. Al hacer ingeniería inversa de una pieza desgastada debes determinar qué forma tiene ahora y cuál debería tener la pieza nueva. Para responder a la segunda pregunta, mide alrededor de la zona de contacto, compara con la pieza de acoplamiento conocida y aprueba la medida de diseño resultante. Si omites ese paso, el repuesto reproducirá el desgaste en metal nuevo.

El escaneo óptico recoge muchos puntos de una superficie curva visible y permite representar bien la forma general de una pieza fundida o una cubierta. Para un asiento de rodamiento, un escalón coaxial o la posición de un agujero, conviene más una CMM o un calibre específico, siempre que el montaje permita llegar al elemento y la incertidumbre sea adecuada para la tolerancia. El tamaño, el material, el estado superficial y la forma de apoyar la pieza afectan a ambos métodos y, por tanto, a la precisión de medición que puedes esperar en ingeniería inversa.

El palpado da resultados claros para un plano, un cilindro o un diámetro. El informe debe indicar qué puntos se tomaron y dónde quedan a lo largo de la longitud funcional. En un agujero profundo, el palpador quizá solo alcance un extremo. Si el tramo central del agujero es el que posiciona la pieza, no uses la medida tomada en la entrada para acotar ese tramo en el plano, aunque sea más fácil medir allí. Un instrumento de interiores permite medir la sección a la que la CMM no llega en ese montaje.

Las nubes de puntos ópticas también tienen zonas ciegas. En un mismo escaneo, las superficies brillantes, oscuras o muy inclinadas devuelven datos distintos de los de una superficie mate. En bordes, cavidades y caras en sombra faltan puntos. El software de mallado rellena algunos huecos por interpolación, algo válido para estudiar la forma. Si el plano necesita una dimensión medida en esa zona, mantén identificadas las áreas interpoladas. El [estudio del NIST sobre errores de los escáneres de luz estructurada](https://www.nist.gov/publications/sources-errors-structured-light-3d-scanners) explica cómo la geometría y las condiciones de medición óptica cambian los resultados.

Al combinar CMM y escaneo 3D en ingeniería inversa, lo habitual es escanear la forma exterior y palpar el asiento de ajuste, la rosca o el patrón de montaje con una misma alineación acordada. El informe recoge las referencias usadas para alinear ambos conjuntos de datos y las superficies que quedaron sin medir. Nuestra planta de 1500 m² en Hangzhou dispone de CMM, medidores de altura y equipos de medición óptica, como muestra nuestra página de [fábrica y calidad](https://www.lzz-cnc.com/factory/). Para cada pedido acordamos los métodos y el alcance del informe. Comprueba que los métodos con los que cuentas figuren en la cotización.

| Elemento de la muestra | Método inicial | Qué queda por verificar |
| --- | --- | --- |
| Carcasa abierta de formas curvas | Escaneo óptico y elementos de referencia | Zonas sin datos, alineación e interpretación de los daños |
| Asiento de rodamiento o cara de posicionamiento | Medición por contacto o instrumento calibrado | Longitud funcional, apoyo e incertidumbre de la medición del elemento |
| Conducto ciego o ranura interior profunda | Instrumento de interiores con acceso, documentación o revisión especializada | Alcance real, posición y confianza en la geometría inferida |
| Zona recubierta o con desgaste visible | Datos independientes de la contraparte, una zona sin desgaste o un ensayo aprobado | Diferencia entre la medida actual y el diseño previsto |

## Cómo abordar los agujeros y conductos que no puedes ver

Para hacer ingeniería inversa de elementos ocultos necesitas un plan de medición específico. En un agujero escalonado puedes ver el extremo, pero el hombro, la ranura y la intersección con un agujero transversal suelen quedar fuera del alcance de un palpador desde el exterior. Una sección de un plano anterior, la junta correspondiente o una cota de la pieza de acoplamiento orientan la reconstrucción. El ingeniero señala qué partes del modelo se conocen y cuáles siguen siendo propuestas.

En la ingeniería inversa de agujeros de difícil acceso, un instrumento de interiores o un palpador mide los diámetros y profundidades que alcanza. Una ranura es más difícil. El instrumento debe entrar y después alcanzar los flancos o el fondo. Al escanear desde la abertura, esas paredes y el extremo suelen quedar en sombra. Define de antemano en el plan de medición qué hacer si el instrumento no llega, para que ninguna incógnita reciba por defecto una cota definitiva en el plano nuevo.

En algunas piezas, un proveedor especializado puede usar tomografía computarizada de rayos X para ver el interior. En un [estudio del NIST sobre elementos integrados](https://www.nist.gov/publications/inspection-embedded-internal-features-additively-manufactured-metal-parts-using) se utilizó tomografía de rayos X (CT) para inspeccionar elementos internos de piezas metálicas de fabricación aditiva. Ese caso no demuestra que se pueda medir cualquier muestra usada de la misma forma. El [trabajo del NIST sobre el espesor del material en la medición por CT](https://www.nist.gov/publications/evaluating-ct-metrology-influence-material-thickness-measurements) muestra cómo influyen el material y el espesor de pared en los resultados. Acuerda de antemano qué detalles podrá distinguir el proveedor en tu pieza y cómo se comprobará el resultado.

Desmontar o seccionar la pieza deja el conducto a la vista, pero también modifica o destruye el original. Como propietario del equipo, tú autorizas qué muestra cortar y hasta dónde. Una segunda pieza averiada o un repuesto son mejores candidatos que la única referencia funcional. Registra la posición del corte respecto a la alineación original y conserva los fragmentos necesarios para interpretar la forma. Si la pieza debe volver intacta, indícalo en la consulta.

Si sigue sin conocerse un elemento oculto crítico, señálalo en la documentación del plano y deja pendiente la aprobación. Una medida de conducto tomada de un catálogo o de una pieza relacionada sigue siendo una propuesta hasta que la apruebes. El plano afectado queda en espera mientras estén pendientes el ajuste y las condiciones de servicio. El nuevo plano distingue ese valor de diseño de las mediciones observadas. Resolvemos esas cuestiones antes de mecanizar a partir de una [muestra física existente](https://www.lzz-cnc.com/capabilities/starting-with-a-sample/).

## Qué puedes averiguar de un material desconocido

Para identificar un material mediante ingeniería inversa, empieza por la documentación. Un plano original, un certificado de fábrica, un número de repuesto o una pieza de acoplamiento original conocida suelen acotar el grado y el estado más rápido que cualquier ensayo. Un recubrimiento antiguo o el color no identifican el material. Si las características metalúrgicas influyen en el funcionamiento de la pieza, recurre a un especialista independiente en materiales y acuerda qué superficies deben permanecer intactas.

La fluorescencia de rayos X portátil identifica los principales elementos de aleación dentro del intervalo del instrumento. El fabricante [Evident describe las limitaciones de la XRF portátil para detectar carbono](https://ims.evidentscientific.com/en/insights/considerations-using-xrf-pmi) y otros elementos ligeros. Una lectura de los elementos principales no distingue grados que difieren sobre todo en el contenido de carbono o de otro elemento que el equipo no detecte. Para esos grados se necesita un método de laboratorio, con la preparación superficial y la toma de muestras que exija el método.

La composición química y el estado de suministro son conclusiones distintas. Una composición coincidente no permite asegurar el tratamiento térmico, la dureza, la estructura de grano o el endurecimiento superficial. Un ingeniero de materiales puede indicarte qué mediciones adicionales importan para el servicio y dónde realizarlas en la pieza. Si la pieza interviene en la seguridad o sustituirla resulta caro, los datos deben ser suficientemente sólidos para quien firme la decisión de ingeniería. Hasta entonces, el requisito queda pendiente en el plano.

Decide dónde se tomarán las lecturas antes de calificar un ensayo como no destructivo. Si la superficie terminada tiene pintura, un recubrimiento metálico o contaminación, el instrumento los lee junto con el metal base. Para caracterizar el material subyacente, el especialista suele preferir una zona preparada o una muestra de referencia sin usar. Si el único original tiene un recubrimiento funcional o debe volver al servicio, indica por escrito qué zonas se pueden preparar. El informe del ensayo debe señalar dónde se midió la muestra y qué demuestra esa lectura sobre la pieza.

Si necesitas sustituir el material de un repuesto, la propuesta debe identificar el nuevo grado y estado y compararlos con el original en función de las exigencias del servicio, como carga, temperatura, desgaste por contacto, corrosión y modo de mecanizar y acabar la pieza. La comparación también debe incluir la pieza de acoplamiento y los lubricantes utilizados. Mantener la geometría y cambiar de aleación supone un cambio de diseño siempre que el material intervenga en el funcionamiento del componente.

Cotizamos según una definición acordada del material de partida. Nuestra [lista de comprobación de materiales y acabados](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/) vincula el grado y el estado con las caras funcionales y los registros de material que conservamos de la fabricación. Si no se puede verificar el grado original, tú, como responsable del diseño, apruebas un grado nuevo junto con un plan de control. Esa decisión queda vinculada al plano reconstruido.

## ¿Qué superficies aún conservan la geometría original?

Para compensar el desgaste en ingeniería inversa, empieza por buscar las superficies que el desgaste nunca alcanzó. Un casquillo suele tener una banda pulida donde giraba el eje y una sección menos afectada junto a un hombro. Un soporte dañado puede tener una esquina doblada y conservar intacta la planitud de su amplia cara de asiento. Medir ambos extremos, zonas simétricas y otros ejemplares de la pieza ayuda a determinar si una conicidad aparente pertenece a la forma original o se debe a daños.

Identifica la referencia en el estado que te interesa. Un eje viejo puede mostrar una banda central desgastada, mientras que la medida de un rodamiento nuevo describe el ajuste instalado. Si tanto el eje como la contraparte están desgastados, la holgura de funcionamiento medida solo describe esa pareja actual. Obtén las dimensiones de acoplamiento de la ingeniería inversa a partir de una contraparte conocida o de una especificación de servicio. El ingeniero fija el intervalo de tolerancia a partir de esa fuente e indica qué zona de la muestra lo respalda.

**Ejemplo.** En tres posiciones, un eje antiguo mide 19,98, 19,82 y 19,97 mm. La lectura central es 0,16 mm inferior a la de un extremo y 0,15 mm inferior a la del otro, lo que apunta a desgaste localizado. Esto no demuestra que la medida nominal original fuera de 20 mm. Un asiento conservado, el rodamiento de acoplamiento especificado o el plano original ofrecen una base más firme. El objetivo del repuesto se incorpora al plano una vez que el responsable de ingeniería ha evaluado en conjunto el tamaño, la forma y el ajuste instalado.

En una pieza deformada también hay que registrar el estado. La manera de apoyarla o sujetarla cambia lo que detectan el palpador o el escáner. Si la carcasa original solo funcionaba atornillada a un soporte montado, define qué mediciones representan esa configuración instalada. Una malla de un panel flexible en estado libre documenta bien los daños. La geometría montada sigue necesitando una definición propia.

Conserva dos modelos, el modelo medido de la pieza desgastada y el modelo aprobado del repuesto, cada uno con su propio identificador. Para cada elemento del plano que difiera del escaneo, registra una razón y un requisito aceptado, como recuperar la simetría anterior al desgaste o acoplar con una contraparte nueva. Años después, el siguiente ingeniero entenderá la diferencia y evitará «corregirla» para volver al escaneo.

## ¿Qué archivos CAD y planos deberías recibir?

Cada archivo cumple una función distinta. Un archivo de escaneo contiene puntos o formas superficiales. Un modelo CAD nativo contiene elementos editables e historial de diseño solo si se creó y entregó de esa forma. Un archivo STEP transmite la geometría y, según los datos, cierta información de fabricación. El plano aprobado o la definición basada en el modelo establecen las tolerancias, el material, el acabado y los criterios de aceptación que rigen. La cotización debe enumerar cuáles de estos archivos de ingeniería inversa recibirás y quién puede modificarlos.

Un modelo editable compensa si prevés revisiones posteriores. Indica el formato nativo, la versión del programa y si los cambios de ajuste deben conservar un historial paramétrico. También merece la pena disponer de un archivo STEP. Pasar de una muestra a un modelo STEP te proporciona una geometría que puedes importar en otros sistemas CAD. La [documentación del analizador de archivos STEP del NIST](https://www.nist.gov/services-resources/software/step-file-analyzer-and-viewer) explica qué tipos de información puede contener un archivo STEP. Comprueba cuáles incluirá el tuyo.

La documentación del plano señala qué cotas proceden de mediciones y cuáles son requisitos de ingeniería derivados de ellas. Una tabla de coordenadas o un informe de la pieza observada pueden acompañar a los datos de fabricación. Un agujero o un estriado deducido de otra pieza debe llevar su fuente y aprobación. Sin esas notas, quien revise una representación limpia del modelo sólido supondrá que se midieron todos los elementos.

El control de archivos cobra especial importancia cuando circulan dos o tres versiones. El modelo y el plano deben llevar el mismo número de pieza de control y la misma revisión aprobada. Anota qué archivo prevalece en caso de conflicto y marca los planos o informes adicionales como documentos de consulta. La [lista de comprobación de LZZ para solicitar una cotización](https://www.lzz-cnc.com/resources/ordering/rfq-checklist/) explica cómo vincular los archivos con la revisión, las unidades y la inspección requerida. Acuerda en qué etapa se entregarán los archivos.

Al [pedir un repuesto a partir de una muestra desgastada](/resources/ordering/reproduce-obsolete-machined-parts-from-sample/), distingue en el plano las cotas reconstruidas de las que has medido directamente. Así se puede aprobar el ajuste previsto antes del primer corte.

## ¿Quién responde de los requisitos reconstruidos?

Tú o quien tenga autorización para aprobar el diseño de tu equipo. Esa persona decide las referencias funcionales, las tolerancias del plano obtenido por ingeniería inversa y los cambios permitidos. Nosotros asesoramos sobre qué superficies se pueden sujetar y verificar, y entregamos las mediciones. El plano con tolerancias convierte esa conversación en una instrucción para autorizar la fabricación. También indica quién puede aprobar una desviación, a qué revisión afecta y dónde se guarda el informe de prueba aceptado.

Al reconstruir las referencias mediante ingeniería inversa, elígelas en función de cómo trabajará la pieza nueva en el conjunto real, sin dejar que la postura accidental de la muestra desgastada determine la elección. Escoge un asiento, agujero o cara que puedan usar tanto el operario como el inspector. Un exterior rayado quizá sea la referencia más fácil de localizar en la malla, aunque la pieza instalada se posicione mediante dos elementos conservados. Nuestra [guía de planos y referencias](https://www.lzz-cnc.com/resources/technical-guides/critical-features-cnc-drawing/) explica qué controles dependen del montaje y cuáles definen un elemento o una superficie individual.

Cada límite del plano debe tener una razón. Si hay que mantener una holgura a lo largo de una guía de deslizamiento, indica la longitud, el intervalo de medidas de la contraparte y las condiciones de apoyo. Una cota copiada de la zona más desgastada de la muestra incorpora una holgura incorrecta a cada pieza nueva. Si el diseño nuevo también cambia el material o el estado superficial, la documentación identifica la prueba o comprobación funcional necesaria antes de autorizar la producción.

Antes de que apruebes la documentación del plano, la contrastaremos con la pieza medida, la contraparte y los elementos sin resolver. Usa nuestra [consulta de planos](https://www.lzz-cnc.com/quote/) para indicarnos qué se debe poder reproducir, qué archivos necesitas y quién aprueba la reconstrucción. Los documentos aprobados y la identificación de la muestra quedan entonces vinculados al pedido de mecanizado.

## Preguntas frecuentes

### ¿Conviene escanear una muestra desgastada o medirla en una CMM?

En la mayoría de los casos, ambas cosas. La CMM mide los elementos de ajuste y referencias accesibles. El escaneo óptico captura las superficies visibles de forma libre y el contorno exterior. Para los ajustes estrechos y referencias controladas, usa el palpador o un calibre adecuado. Antes de empezar, averigua a qué llega cada montaje y si su incertidumbre es adecuada para la tolerancia del elemento. El informe debe identificar todas las zonas que queden sin resolver.

### ¿Cómo puedo verificar un agujero al que nadie llega desde la abertura?

Medir la muestra desde fuera no basta. Un agujero oculto necesita una medición interior adecuada, un plano aprobado o una referencia intacta aceptada. Un especialista en medición puede evaluar si un instrumento de interiores o una técnica de CT permitirá distinguirlo. Los controles destructivos requieren permiso del propietario y a menudo otra muestra. Hasta que se acepte una decisión de diseño o medición, mantén el elemento crítico marcado como pendiente.

### ¿La XRF portátil permite identificar el material exacto de una pieza antigua?

Por sí sola, no. La XRF portátil identifica muchos elementos de aleación dentro de los límites del equipo, pero los grados que se diferencian sobre todo por el contenido de carbono exigen un método de laboratorio, ya que la XRF portátil no mide directamente el carbono. El tratamiento térmico y el endurecimiento superficial requieren otros ensayos. Si un grado bajo en carbono o una superficie endurecida influyen en el servicio, acuerda una identificación adicional con un proveedor cualificado antes de especificar el repuesto.

### ¿Puedo basar la tolerancia del repuesto solo en las medidas antiguas?

No. Básala en la función y en una geometría nominal aprobada. Conserva las dimensiones antiguas como datos de la muestra. Una superficie desgastada puede medir fuera del ajuste previsto. La contraparte, los datos de servicio, los elementos sin desgaste o un cálculo de ingeniería dan un objetivo más fiable. El informe debe mostrar cómo se eligió el límite aprobado y qué prueba o inspección demostrará que funciona.

### ¿Se incluirá un archivo CAD editable con la pieza nueva?

Solo si figura en la cotización. Para incluir CAD editable, la cotización debe indicar el formato nativo, la revisión y cualquier historial paramétrico necesario. Algunos trabajos entregan un modelo neutro o un plano con informes separados. Otros incluyen archivos nativos con elementos editables. Fija el formato, la revisión, los derechos y el momento de aprobación de cada archivo. Después confirma qué documento rige la producción y mantenlo vinculado a las mediciones que sustentan la reconstrucción.

## Fuentes

- [NIST, fuentes de error en escáneres 3D de luz estructurada](https://www.nist.gov/publications/sources-errors-structured-light-3d-scanners)
- [LZZ Precision, fábrica y calidad](https://www.lzz-cnc.com/factory/)
- [NIST, inspección de elementos internos integrados en piezas metálicas de fabricación aditiva](https://www.nist.gov/publications/inspection-embedded-internal-features-additively-manufactured-metal-parts-using)
- [NIST, evaluación de la metrología por CT y de la influencia del espesor del material en las mediciones](https://www.nist.gov/publications/evaluating-ct-metrology-influence-material-thickness-measurements)
- [LZZ Precision, cómo empezar a partir de una muestra](https://www.lzz-cnc.com/capabilities/starting-with-a-sample/)
- [Evident, consideraciones sobre el uso de XRF para la identificación positiva de materiales (PMI)](https://ims.evidentscientific.com/en/insights/considerations-using-xrf-pmi)
- [LZZ Precision, lista de comprobación de materiales y acabados](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/)
- [NIST, analizador y visor de archivos STEP](https://www.nist.gov/services-resources/software/step-file-analyzer-and-viewer)
- [LZZ Precision, lista de comprobación para solicitar una cotización de mecanizado CNC](https://www.lzz-cnc.com/resources/ordering/rfq-checklist/)
- [LZZ Precision, elementos críticos en un plano de mecanizado CNC](https://www.lzz-cnc.com/resources/technical-guides/critical-features-cnc-drawing/)
- [LZZ Precision, solicitar una cotización](https://www.lzz-cnc.com/quote/)
