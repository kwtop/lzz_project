## ¿Qué se puede aprobar con una sola muestra?

La placa electrónica cabe en la carcasa sin anodizar. ¿Se puede autorizar ya la fabricación del lote? No. Mida la holgura de la placa. Si cumple lo indicado en el plano y el anodizado no la modifica, puede aprobar esa holgura por separado. Quizá todavía tenga que medir el encaje de la tapa y el alojamiento de centrado después del anodizado. Defina los criterios de aceptación del prototipo CNC para cada decisión. Conserve juntos el plano, el identificador de la muestra, las piezas de acoplamiento y el método de ensayo. Si hubo que retocar el ajuste a mano, repita la prueba con una pieza representativa de la serie. Para los ensayos de presión, eléctricos u otros ensayos funcionales, acuerde de antemano el utillaje, el responsable de la prueba y los límites de aceptación.

## ¿Cuándo conviene mecanizar el prototipo y cuándo basta con imprimirlo en 3D?

Si el soporte queda alineado pero no se puede acceder a un tornillo con la llave de vaso, estrechar la tolerancia de posición no solucionará el problema. Pruebe la llave con la tapa y las piezas contiguas montadas. Un modelo impreso puede bastar para comprobar el espacio disponible. Con una muestra mecanizada a partir del material especificado podrá averiguar si el rodamiento sigue encajando después del acabado. Anote la configuración y las condiciones de cada prueba.

Al elegir entre mecanizado CNC e impresión 3D, piense en lo que costaría equivocarse. Para decidir dónde colocar un conector o cuánto espacio dejar al destornillador, suele bastar un modelo sencillo. Si se va a montar un rodamiento o una junta en el material definitivo, por lo general conviene emplear el mismo semiproducto y la misma secuencia de mecanizado previstos para la serie.

La fabricación aditiva forma la pieza por capas mediante la deposición o la fusión del material. El [resumen de tecnologías de fabricación aditiva del NIST](https://www.nist.gov/additive-manufacturing/research-areas/technologies) describe varios procesos. El material, la orientación de impresión y las operaciones posteriores influyen tanto en las dimensiones como en el comportamiento de la pieza. La [hoja de ruta del NIST sobre fabricación aditiva con polímeros](https://www.nist.gov/publications/measurement-science-roadmap-polymer-based-additive-manufacturing) distingue los problemas de medición y control del proceso de los puramente geométricos. Si la muestra impresa va a servir para algo más que comprobar la forma, documente el material y el proceso.

En el mecanizado se parte de un material especificado y se elimina material hasta obtener la geometría deseada. Es una opción adecuada cuando se necesita reproducir el ajuste o el acabado de una pieza metálica. Sin embargo, las herramientas de corte no llegan a todas las superficies de una cavidad cerrada. La fabricación aditiva permite formar algunas de esas cavidades, siempre que sea posible gestionar los soportes, limpiar la pieza e inspeccionarla. Un conducto interno impreso puede requerir la retirada de soportes o una operación de acabado antes de usarse. Conviene que el responsable del ensayo determine cuánto influye el proceso de fabricación antes de pedir presupuestos.

| Pregunta que debe resolver el prototipo | Proceso inicial que conviene valorar | Qué queda por demostrar |
| --- | --- | --- |
| ¿Hay espacio para el cable o la herramienta? | Prueba geométrica con modelo impreso o mecanizado | Qué piezas de acoplamiento, revisión y límites reproduce la prueba |
| ¿Encaja el rodamiento o la junta en su alojamiento? | Asiento mecanizado representativo o proceso equivalente ya evaluado | Dimensiones finales, estado de las superficies de contacto y ajuste con la pieza prevista |
| ¿Se comporta la pieza como la de serie? | Mismo material, proceso y estado cuando influyan en el comportamiento | Cargas representativas acordadas y resultados del ensayo |
| ¿Se puede fabricar e inspeccionar una geometría interna? | Estudio del acceso y de la medición antes de elegir el proceso | Geometría obtenida, posibles restos de soportes u operaciones posteriores y método de medición utilizado |

Algunos diseños requieren dos etapas. Mientras estudiamos la primera pieza mecanizada, el equipo puede resolver dudas de geometría con un modelo rápido. Indique qué se podrá decidir en cada etapa. En la página de [mecanizado de prototipos](https://www.lzz-cnc.com/es/capacidades/prototipos-cnc/) detallamos qué información necesitamos sobre el plano, la geometría y las condiciones de prueba. La misma distinción se aplica cuando nos envía una pieza impresa como referencia visual y la muestra mecanizada debe cumplir otros requisitos de material o tolerancia.

## Qué se puede averiguar con un material más económico

Un material más económico sirve si reproduce las características que intervienen en la prueba. Para comprobar a temperatura ambiente el espacio que ocupan los cables en una carcasa, basta con reproducir la geometría y disponer de rigidez suficiente para mantener los componentes en su sitio. En un soporte sometido a carga, una unión roscada o una junta dinámica influyen la calidad del material, su estado, la superficie y el tiempo bajo carga. En esos casos, mecanice la muestra con el material de serie o con otro que reproduzca las propiedades que se van a ensayar.

Si está valorando sustituir el metal por plástico en un prototipo CNC, tenga en cuenta que cambiarán la rigidez, el desgaste, la respuesta a la temperatura y, a veces, el comportamiento al apretar un tornillo. Incluso dentro de una misma familia de plásticos influyen el grado, las cargas de refuerzo y el contenido de humedad. Nuestra [guía de medición de piezas de plástico](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/condiciones-de-medicion-en-plasticos/) explica cómo afectan el apoyo, la temperatura y el estado del material a las dimensiones finales. Una muestra económica puede confirmar una posición sin resolver las dudas sobre el ajuste en servicio o la capacidad de carga.

Una muestra metálica rígida puede ocultar un problema de montaje en un encaje a presión de plástico. Puede comprobar que hay espacio, pero seguir sin saber qué fuerza hace falta para insertar la pieza o si quedará bien sujeta. Indique en el informe qué material se utilizó y qué resultado se considera válido para la serie. Antes de comprar el lote, identifique las pruebas que deban repetirse con la configuración definitiva.

Si sustituye el material de un prototipo CNC, documente la desviación respecto al plano para una muestra identificada, con su finalidad y sus límites. Pida por separado el precio en el material previsto para la serie y el plazo para realizar un ensayo representativo. Mantenga la especificación original en el pedido de producción mientras revisamos la disponibilidad y el acabado. En la [guía de materiales y acabados](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/material-y-acabado-de-piezas/) explicamos cómo comparar calidades, estados de suministro y superficies funcionales.

## ¿Qué cotas importan al montar el conjunto definitivo?

Aunque los tornillos pasen sin dificultad por los agujeros de la pieza montada en el útil, la pieza puede quedar desalineada respecto a la tapa. ¿Qué superficies determinan la posición de ambas piezas en servicio? Identifique las dos piezas y especifique en los planos un sistema de referencias común. Acote los agujeros desde esas referencias e indique las superficies que sirven de apoyo, garantizan la estanqueidad o determinan la holgura.

Un agujero de 10,20 mm con un pasador de 10,00 mm deja una holgura diametral de 0,20 mm, es decir, 0,10 mm por lado si está centrado. Es posible atornillar una brida aunque uno de los agujeros esté desplazado. Mida por separado el [diámetro de los agujeros, la posición del patrón y su orientación angular](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/referencias-y-posicion-de-agujeros/).

**Ejemplo de una tapa.** Estos límites solo se aplican al ejemplo. El ancho admisible de la lengüeta de centrado es de 9,90 a 10,00 mm. Tras el acabado, la ranura debe medir entre 10,05 y 10,20 mm de ancho en la zona de contacto. Si solo se consideran los anchos, la holgura varía entre 0,05 mm (10,05 − 10,00) y 0,30 mm (10,20 − 9,90). Una tapa que entra con facilidad podría estar en el extremo de 0,30 mm. Antes de aceptar el intervalo completo, tenga en cuenta la posición, la forma, las condiciones de montaje y los efectos de la temperatura y del acabado. Anote ambos anchos e indique en qué punto del intervalo se hizo la prueba.

El plano también incluye espacios libres, bordes en bruto y perfiles exteriores. Destaque las características que posicionan la pieza sin omitir las demás comprobaciones exigidas. Al especificar las tolerancias del prototipo CNC, indique en qué sección hay que medir. El diámetro y la forma a la entrada de un agujero pueden diferir de los que presenta a la altura del asiento del rodamiento.

El prototipo también permite detectar requisitos ausentes del plano. Cuando un cable comercial pasa junto a una arista interior viva, puede que el límite lo imponga el espacio necesario para curvarlo, aunque la abertura tenga el tamaño previsto. Describa la nueva restricción y las cotas próximas a las que afecta. Defina una medición o una prueba de montaje con un criterio objetivo en lugar de pedir simplemente que el cable «quepa».

En el [informe de inspección de la primera pieza](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/cotas-criticas-en-un-plano-cnc/), vincule cada número de característica del plano con el límite, el valor medido, el método, la etapa de inspección y el resultado de conformidad. Anote la identificación de la muestra y la revisión. Para cada ajuste, incluya el número de la pieza de acoplamiento y la referencia del plano que define ese ajuste. Una foto de la placa montada documenta la prueba, pero no acredita la posición de los agujeros. Si necesita un formato o una norma de inspección de primera pieza (FAI) concretos, envíelos con la solicitud de oferta para acordar el alcance. Si falta un resultado, la comprobación sigue pendiente.

## Cuándo debe coincidir el acabado del prototipo con el de serie

Utilice el acabado definitivo siempre que el resultado dependa de él. En una junta influyen la textura final y el estado de los bordes. Un recubrimiento puede modificar el diámetro útil de un agujero. Si el plano exige aluminio sin anodizar en un punto de puesta a tierra, delimite la zona que debe enmascararse antes del anodizado. Para evaluar el aspecto se necesita el acabado real o una muestra representativa aceptada. Puede prescindir del acabado para comprobar el espacio que ocupa la pieza si deja registradas las verificaciones pendientes.

En una carcasa de aluminio pueden coincidir una cara vista, un encaje de centrado y un contacto conductor. Evalúe el aspecto por separado de la cota de centrado y del límite de enmascarado que determinan si la tapa asienta y si el contacto funciona. La [guía de enmascarado antes del anodizado](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/enmascarar-antes-del-anodizado/) explica cómo indicar en el plano qué zonas se protegen y qué límites deben cumplirse después del tratamiento.

El proveedor del acabado necesita sujetar o colgar la pieza. Marque dónde se admiten huellas de sujeción y qué caras deben quedar libres de marcas. Especifique cómo evaluar las rebabas, la eliminación de aristas vivas y las marcas de manipulación en cada zona. Si después se va a sellar o pintar la pieza, indique si se comprueba el ajuste antes o después de esa operación.

Un informe dimensional previo al pulido o al tratamiento puede ayudar a detectar problemas de material de partida o de geometría. El ajuste final sigue pendiente. Relacione esas primeras mediciones con los resultados necesarios después del acabado. Acuerde en la oferta qué registros del acabado y de la inspección dimensional acompañarán a la muestra.

## ¿Quién realiza el ensayo funcional y cómo se decide si la pieza cumple?

Un ensayo de presión, una prueba de estanqueidad y una prueba de funcionamiento responden a preguntas distintas. Si el pedido solo dice «comprobación funcional», el proveedor no sabe qué comprobar. Antes de realizar cualquier ensayo funcional deben acordarse por escrito el procedimiento, el responsable y los criterios de aceptación. Para un ensayo de presión de un prototipo CNC, identifique también la muestra, la configuración de montaje y el informe exigido. El proveedor indicado en la oferta realiza el ensayo acordado.

En un cuerpo mecanizado, el agujero, la cara de sellado y las conexiones roscadas pueden estar dentro de tolerancia y, aun así, el resultado del conjunto dependerá de los tornillos, racores y juntas utilizados y de la preparación del montaje. La prueba debe reproducir la configuración aprobada y cumplir los requisitos técnicos de servicio. Si su equipo define la especificación y el procedimiento de laboratorio, podemos suministrar el componente medido para que ustedes ensayen el conjunto. Asigne por escrito la responsabilidad de la prueba funcional antes de fabricar el prototipo. Si interviene un laboratorio externo cualificado, la oferta debe identificarlo y especificar los requisitos que regirán su trabajo.

En un pasador con resorte hay que comprobar si entra y sale del alojamiento en el soporte real. ¿Debe quedar retraído al soltarlo? El [posicionador GN 617 de Elesa+Ganter](https://www.elesa-ganter.com/siteassets/PDF/EN/GN%20617.pdf) no tiene posición de reposo con el pasador retraído. Es una opción si las dimensiones se adaptan al soporte y el pasador no necesita quedar retraído. Para un [posicionador de LZZ a medida](https://www.lzz-cnc.com/es/piezas/galeria/pasadores-de-indexado-y-bloqueo/), especifique la distancia desde la punta hasta el hombro de apoyo, la carrera y los requisitos del resorte. En ambos casos, [pruebe la entrada y la retirada del pasador](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/pedir-pasador-de-indexado-a-medida/) en las condiciones acordadas y documente el montaje.

El plan de aprobación debe indicar si la muestra se podrá seguir utilizando tras el ensayo y qué mediciones se harán primero. La prueba puede marcar o alterar una superficie que después habría que comparar con el plano. Prevea el costo de una segunda pieza o reserve otra muestra para esa revisión. Archive las fotos y lecturas previas al ensayo como constancia del estado inicial de la pieza.

Nuestro [proceso de pedido e inspección](https://www.lzz-cnc.com/es/empresa/como-trabajamos/) contempla los registros de material y de dimensiones acordados. Para un ensayo funcional, indique en la solicitud el procedimiento, el lugar, los resultados exigidos, el informe y la persona responsable de aceptarlo. Especifique cuándo debe revisarlo. El certificado de un componente por sí solo no acredita el funcionamiento del conjunto.

## Cuándo se puede autorizar la serie a partir de la primera pieza

Si el prototipo se ajustó a mano, repita la comprobación del ajuste crítico en una pieza representativa de la serie antes de extender la aprobación al lote. La primera pieza debe demostrar que el proceso de producción reproduce el ajuste corregido sin retoques manuales ajenos al proceso acordado. La inspección incluye las mediciones dimensionales y las pruebas de montaje o ensayos especiales que exija la configuración. Resuelva las cuestiones pendientes antes de que la persona responsable autorice el lote. Si la autorización es parcial, indique qué operaciones pueden continuar, dónde debe detenerse el trabajo y quién puede autorizar el siguiente paso.

Distinga los resultados obtenidos con el prototipo de los que cabe esperar del proceso de serie. Una pieza con aristas repasadas a mano permite probar el montaje, pero no demuestra cómo quedarán esas aristas al repetir el mecanizado. Un cambio de material de partida o de proceso también puede restar validez a los resultados anteriores. En nuestra [guía de planificación de series cortas](https://www.lzz-cnc.com/es/recursos/pedidos/prototipo-o-serie-corta/) explicamos cómo pasar de una prueba inicial a una inspección repetible.

El primer lote debe respetar las condiciones validadas. Identifique la revisión de fabricación, los materiales permitidos y la muestra utilizada en la prueba aceptada. El pedido y la documentación de inspección deben coincidir, incluidas las características que se verifican por muestreo y las que se miden en todas las piezas. Si un cambio de diseño afecta al ajuste entre dos piezas, indique quién puede autorizarlo y revise las versiones de ambas antes de continuar la serie.

Si el pedido establece que LZZ debe conservar la muestra aprobada, la guardamos junto con el informe y el plano. El registro debe recoger cualquier incumplimiento, su corrección y las diferencias entre la muestra modificada y la revisión de serie. Quien repita el pedido seis meses después debe poder identificar la configuración aprobada. Incluya la cantidad, el embalaje y los plazos en la autorización escrita.

Una aprobación condicionada podría decir «Holgura de la placa aceptada. Pendientes el diámetro final del alojamiento y el ajuste de la tapa». Indique qué piezas se pueden mecanizar mientras se evalúa la muestra de acabado, en qué punto se debe parar antes del tratamiento y quién puede autorizar la continuación. Cuando en LZZ retenemos un lote a la espera de autorización para aplicar el acabado, lo identificamos y vinculamos las mediciones previas con los resultados finales.

Si una lectura plantea dudas, repita la medición comprobando la referencia, el estado de la pieza y el método. Si se confirma que el resultado está fuera de tolerancia, identifique la muestra y detenga las operaciones afectadas hasta que quede documentada la decisión de corregirla, sustituirla o aceptarla tal como está. Para cerrar un ensayo pendiente, aporte el resultado o la modificación aprobada del requisito.

Envíenos la revisión de serie, los registros de la prueba, las condiciones que deben reproducirse y las decisiones pendientes a través del [formulario de consulta sobre prototipos](https://www.lzz-cnc.com/es/cotizacion/). Así podremos indicar en la oferta y en la lista de verificación para autorizar la producción qué aprobación requiere cada operación.

## Antes de aprobar el prototipo

### ¿Cuándo conviene mecanizar un prototipo en vez de imprimirlo?

Cuando el ensayo dependa del material de partida, las superficies de ajuste o un acabado equivalente al de serie, como ocurre con el asiento de un rodamiento, una cara de sellado o una unión roscada. Una pieza impresa suele bastar para comprobar la forma, el paso de cables o el acceso de herramientas. En ambos casos, registre el material y el proceso empleados e indique qué decisiones quedan pendientes de una muestra más representativa.

### ¿Puedo usar plástico para la primera versión de una pieza metálica?

Sí, para comprobar holguras y posiciones que no dependan de la rigidez del metal, la transferencia de calor u otras propiedades del material. Si la unión metálica debe mantener su rigidez o soportar una carga, los resultados obtenidos con plástico no se pueden extrapolar. Identifique la muestra y su material real. Determine después qué pruebas de ajuste, funcionamiento o acabado deben repetirse en la pieza metálica antes de autorizar la producción.

### ¿Puedo aprobar un prototipo sin su acabado final?

Sí, solo en cuanto a la geometría y siempre que la ausencia del acabado no altere el resultado. Para evaluar el ajuste entre superficies recubiertas, el desgaste, la estanqueidad, el aspecto o el contacto eléctrico, utilice el acabado de serie. El recubrimiento o la textura pueden afectar a todos ellos. Anote en el informe la geometría comprobada y la operación omitida para que producción sepa qué falta por aprobar.

### ¿El taller somete automáticamente el prototipo mecanizado a una prueba de presión?

No. La prueba de presión solo forma parte del pedido cuando se acuerdan por escrito el método, el utillaje, el proveedor cualificado y los criterios de aceptación. El informe dimensional del taller tiene otra finalidad. Defina la prueba, la configuración de montaje y el informe que necesita. Acuerde después si la realizaremos nosotros, un laboratorio externo o su propio laboratorio, y si la muestra es representativa de la serie.

### ¿Qué debe incluir la documentación de aprobación del prototipo?

Incluya la revisión aceptada, el identificador de la muestra, el material, el acabado, las lecturas obtenidas y los resultados aprobados de los ensayos funcionales que correspondan. Si hubo cambios, especifique qué debe volver a comprobarse y en qué revisión. Identifique también a la persona que autoriza la producción y cualquier asunto pendiente que impida iniciar el siguiente lote. Así el taller sabrá cuándo puede empezar a mecanizar.

## Fuentes

- [NIST. Tecnologías de fabricación aditiva](https://www.nist.gov/additive-manufacturing/research-areas/technologies)
- [NIST. Hoja de ruta de metrología para la fabricación aditiva con polímeros](https://www.nist.gov/publications/measurement-science-roadmap-polymer-based-additive-manufacturing)
- [LZZ Precision. Mecanizado de prototipos](https://www.lzz-cnc.com/es/capacidades/prototipos-cnc/)
- [LZZ Precision. Condiciones de medición de las piezas de plástico mecanizadas](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/condiciones-de-medicion-en-plasticos/)
- [LZZ Precision. Material y acabado de las piezas](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/material-y-acabado-de-piezas/)
- [LZZ Precision. Cotas críticas en un plano CNC](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/cotas-criticas-en-un-plano-cnc/)
- [LZZ Precision. Zonas que deben enmascararse antes del anodizado](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/enmascarar-antes-del-anodizado/)
- [LZZ Precision. Cómo trabajamos](https://www.lzz-cnc.com/es/empresa/como-trabajamos/)
- [LZZ Precision. Prototipo o serie corta](https://www.lzz-cnc.com/es/recursos/pedidos/prototipo-o-serie-corta/)
- [LZZ Precision. Solicitar una cotización](https://www.lzz-cnc.com/es/cotizacion/)
- [Elesa+Ganter. Posicionadores GN 617](https://www.elesa-ganter.com/siteassets/PDF/EN/GN%20617.pdf)
- [LZZ Precision. Posicionadores y pasadores de bloqueo](https://www.lzz-cnc.com/es/piezas/galeria/pasadores-de-indexado-y-bloqueo/)
