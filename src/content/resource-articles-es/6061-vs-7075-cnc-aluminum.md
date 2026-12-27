## Cuándo elegir 6061 o 7075 para una pieza mecanizada por CNC

Elija en principio 6061-T6 si el material disponible cumple los requisitos de carga, ajuste, exposición y acabado. Si un pasador deja una huella permanente en el soporte y no hay espacio para engrosar la sección, estudie la opción de usar 7075. Si la tapa se comba entre tornillos y recupera su forma al retirar la carga, pruebe primero a añadir un nervio o a reducir la distancia entre apoyos. Los módulos de elasticidad típicos de las varillas y barras de aluminio 6061 y 7075 difieren apenas un 4%. Especifique la aleación, el estado metalúrgico y el formato de suministro e indique qué ajustes hay que proteger y dónde apoyar las paredes delgadas durante la inspección.

## ¿Cuánto aumenta la resistencia con el 7075 y cuánto disminuye la flecha?

Siga la carga desde el pasador hasta la cara de montaje, pasando por el metal que queda junto al agujero. La sección más estrecha puede sufrir deformación permanente aunque el resto del soporte parezca robusto. Compruebe la presión de contacto entre el pasador y el agujero y si el ajuste distribuye la carga según lo previsto. En una unión roscada importan la longitud de rosca en contacto, el perfil, el material de la otra pieza y la precarga. En un collarín de eje, la fatiga o la corrosión pueden determinar la elección.

Kaiser indica un límite elástico típico de 276 MPa y un módulo de elasticidad de 68.3 GPa para las [varillas y barras de 6061-T6/T651](https://online.kaiseraluminum.com/depot/PublicProductInformation/Document/1025/Kaiser_Aluminum_6061_Rod_and_Bar.pdf). Para las [varillas y barras de 7075-T6/T651](https://online.kaiseraluminum.com/depot/PublicProductInformation/Document/1028/Kaiser_Aluminum_7075_Rod_and_Bar.pdf), las cifras son 503 MPa y 71.0 GPa. La relación entre los límites elásticos es 503 ÷ 276 ≈ 1.82 y la de los módulos es 71.0 ÷ 68.3 ≈ 1.04. Estos valores típicos ilustran la diferencia. Para el cálculo de la pieza utilice los mínimos de la especificación de suministro aplicable y los valores admisibles de diseño aprobados.

**Ejemplo.** Supongamos que una pieza de 6061 presenta una flecha de 1.00 mm bajo carga. Mantengamos la misma geometría, carga y disposición de apoyos y supongamos que la flecha elástica es inversamente proporcional al módulo. Con 7075 se obtiene 1.00 mm × 68.3 ÷ 71.0 ≈ 0.96 mm. En este modelo la flecha solo disminuye 0.04 mm. Si la tapa sigue tocando los componentes electrónicos, revise el canto de la sección, el espacio para los nervios y la distancia entre tornillos. Cada carcasa requiere su propio análisis.

| Aspecto del diseño | Qué conviene revisar antes de elegir |
| --- | --- |
| Deformación permanente | Resistencia mínima especificada para el formato, las dimensiones y el estado del material |
| Flexión en servicio | Sección, apoyos en el montaje y módulo en la dirección considerada en el modelo |
| Contacto y acabado | Carga de contacto, tratamiento, límites del enmascarado y dimensiones finales |
| Suministro y aprobación | Disponibilidad, norma de compra, documentación del material y alternativas aprobadas |

### ¿Cómo influyen la humedad y la soldadura?

Kaiser atribuye al 7075-T73 y T7351 mayor resistencia a la corrosión bajo tensión que a los estados T6 y T651. Según la misma ficha de varillas y barras, el límite elástico típico baja a 434 MPa desde 503 MPa. Para cargas sostenidas, revise la orientación del grano, la humedad, los agentes químicos y el contacto con otros metales. Una unión atornillada puede necesitar protección local contra la corrosión que permita mantener el contacto eléctrico.

El 6061 suele ser adecuado para conjuntos soldados. La [ficha del 6061 de Hydro](https://www.hydro.com/Document/Index?id=560718&name=Alloy+6061.pdf) advierte que la soldadura puede reducir la resistencia local del material en estado T6. Especifique el proceso y valide la unión para las cargas previstas. Si cambia a 7075, revise el método de unión, sobre todo si preveía utilizar soldadura por fusión convencional.

## ¿Qué significan T5, T6 y T651 en el pedido?

Para pedir una guía mecanizada hay que identificar el perfil extruido exacto. Según la [ficha del 6063 de Hydro](https://www.hydro.com/globalassets/08-about-hydro/hydro-worldwide/austria/nenzing/alloy-data-sheets/hydro-en-aw-6063.pdf#page=1), el estado T5 se obtiene por enfriamiento tras el conformado en caliente y posterior envejecimiento artificial. El T6 requiere un tratamiento de solubilización seguido de envejecimiento artificial. Las tablas de propiedades dependen del perfil y del espesor de pared. Si una sección abarca varios intervalos de espesor, Hydro indica que se apliquen los valores más bajos que correspondan a esa sección.

Para el mecanizado CNC de 6063 T5, facilite la sección aprobada, las tolerancias y el espesor mínimo de pared que debe quedar tras mecanizar el extremo. Un ensayo realizado solo en una base gruesa de montaje no permite determinar la resistencia de un reborde delgado ya mecanizado. El estado elegido para el aluminio también condiciona lo que el proveedor podrá certificar tras otro tratamiento térmico. Distinga el estado de recepción del material del que se exige al entregar la pieza.

La [guía de estados metalúrgicos de BIKAR](https://www.bikar.com/fileadmin/Unterlagen_BIKAR/Unterlagen_BIKAR_eng/2024-complete-en.pdf#page=4) describe el alivio de tensiones por estirado después del temple para el estado T651. Una oferta de T651 para un plano que exige T6 requiere aprobación. Para un casquillo, compruebe el intervalo de diámetros de la barra. Para una carcasa mecanizada a partir de placa, consulte el espesor y la dirección de ensayo que correspondan en la especificación de compra. Kaiser publica fichas distintas para los [productos planos de 6061](https://online.kaiseraluminum.com/depot/PublicProductInformation/Document/1015/Kaiser_Aluminum_6061_Sheet_Coil_and_Plate.pdf) y los [productos planos de 7075](https://online.kaiseraluminum.com/depot/PublicProductInformation/Document/1017/Kaiser_Aluminum_7075_Sheet_Coil_and_Plate.pdf).

En LZZ revisamos los [pedidos de mecanizado de aluminio](https://www.lzz-cnc.com/es/capacidades/mecanizado-de-aluminio/) en 6061, 7075, 2024 y otras aleaciones según el plano. Pida que el certificado identifique el formato y el estado aprobados. Conserve con el lote la documentación del material y de los tratamientos para que los pedidos posteriores se ajusten a la misma revisión.

## Mecanizar una carcasa con cavidades a partir de un bloque o de una pieza fundida

Para un prototipo de aluminio mecanizado por CNC suele resultar práctico partir de una placa laminada o una barra extruida. Tanto el 6061 como el 7075 se suministran en placa y en barra. Si cambia de sitio un agujero de montaje, a menudo basta con modificar el programa y usar el mismo bloque. Fresar una cajera abierta en una placa gruesa facilita el acceso, aunque buena parte del material puede acabar en viruta.

Una pieza fundida puede tener nervios, resaltes y cavidades de forma casi definitiva. Si se desplaza el macho de fundición, al mecanizar un alojamiento hasta dejar toda la superficie limpia puede quedar muy poco metal en la pared opuesta. Superponga los planos de la pieza en bruto y acabada según las referencias previstas y compruebe el sobremetal en cada asiento. Nuestra [guía sobre carcasas fundidas](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/revisar-carcasa-de-fundicion/) explica esta comprobación previa al mecanizado.

Para fabricar por fundición una pieza cuyo prototipo se mecanizó en bloque, hay que elegir una aleación de moldeo, revisar sus propiedades y acordar los límites de porosidad en las zonas mecanizadas. Vuelva a comprobar las cargas de servicio y los ensayos de aceptación. Compare las dos versiones con los mismos ajustes, recubrimientos y controles. Una carcasa de paredes delgadas fresada en bloque puede exigir un útil costoso. En fundición hay que contar con el utillaje, la validación de la primera pieza y el coste de modificar el modelo si cambia el diseño.

### ¿Pueden ambos proveedores presupuestar la carcasa tal como figura en el plano?

En las [carcasas de aluminio con cavidades de LZZ](https://www.lzz-cnc.com/es/piezas/galeria/carcasas-de-aluminio-con-cavidades/), los componentes descansan sobre apoyos interiores y la tapa o su junta se asienta en el borde. Un apoyo demasiado alto puede hacer que un componente toque la tapa aunque el borde sea plano. Acote la altura de los apoyos respecto al asiento de la tapa, distinga los alojamientos de ajuste a presión de los deslizantes y los de paso con holgura e indique cómo se comprobará la estanqueidad si se exige.

La [tabla de fresado de Protolabs para EE. UU.](https://www.protolabs.com/services/cnc-machining/cnc-machining-maximum-extents/) indica las mismas dimensiones máximas de bloque estándar, 558.8 × 355.6 × 95.3 mm, para 6061-T651, 7075-T651 y 7075-T7351. Cambiar de una opción a otra no amplía el espacio disponible en ese servicio. Compruebe primero las dimensiones en la tabla. Luego pregunte a cada taller cómo accederá a los apoyos, cómo sujetará el borde y cómo comprobará la altura de los apoyos respecto al asiento de la tapa tras el acabado. Ni la foto de una pieza ni el tamaño del bloque acreditan que se pueda cumplir esa tolerancia.

## ¿Por qué se deforma el fondo delgado de una carcasa de aluminio al soltar las bridas?

Una brida puede flexionar el fondo antes del primer corte. Si se fresa hasta dejarlo plano en esa posición, la recuperación elástica al soltarlo puede alterar la planitud. En el mecanizado de aluminio interviene además otro fenómeno. Las tensiones residuales del material se redistribuyen al retirar metal de forma desigual, sobre todo al abrir una cajera profunda por una sola cara. El fondo puede quedar combado incluso con poca fuerza de sujeción.

En la primera pieza, mida los mismos puntos con las mismas referencias de alineación, primero con la pieza apoyada y después de soltarla. Las diferencias indican cuánto se desplazó cada punto al pasar de una condición a la otra. Para distinguir la deformación por sujeción del efecto del material y de la secuencia de corte, repita la comprobación cambiando una sola variable cada vez. Anote la ubicación de los apoyos y la fuerza del palpador si el fondo se flexiona con facilidad.

El [ejemplo de la carcasa para una pantalla de 29 pulgadas](https://www.lzz-cnc.com/es/piezas/ejemplos-de-mecanizado/carcasa-pantalla-29-pulgadas/) muestra cómo se reparte el apoyo bajo el panel. Las 29 pulgadas corresponden a la pantalla. Para decidir dónde sujetar la carcasa y cómo acceder con la fresa necesitamos sus dimensiones reales y un corte por la zona más delgada. El [ejemplo de fresado de una cavidad](https://www.lzz-cnc.com/es/piezas/ejemplos-de-mecanizado/fresado-de-cavidades-en-carcasa/) muestra cómo la profundidad de la cavidad limita el acceso de la fresa. A medida que se reduce el espesor del fondo, las paredes y el útil soportan una mayor parte de la carga de corte. En un [segundo montaje de fresado](https://www.lzz-cnc.com/es/piezas/ejemplos-de-mecanizado/fresado-cnc-en-dos-montajes/), el útil también debe reproducir las referencias de posicionamiento originales.

La placa T651 con alivio de tensiones y un desbaste más equilibrado pueden reducir la deformación. Antes de añadir nervios o aumentar un espesor, respete el asiento del rodamiento y el espacio de los demás componentes. Nuestra [guía de diseño de carcasas](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/disenar-carcasas-de-aluminio/) trata el ajuste de la tapa y su [apartado sobre paredes y cavidades](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/disenar-carcasas-de-aluminio/#pockets-and-walls) ayuda a identificar qué cambios puede autorizar el diseñador. Indique si se exige la planitud en estado libre, sobre apoyos definidos o con la pieza atornillada en sus fijaciones.

## Microgranallado o pulido del aluminio en las caras visibles

El microgranallado dispersa la luz y puede disimular las marcas de manipulación. El pulido da un reflejo más brillante que deja ver hasta una raya fina. Apruebe el acabado estético del aluminio mecanizado por CNC en una pieza representativa, con la iluminación, el ángulo y la distancia de observación acordados. Una muestra plana puede reproducir el centro de un panel y pasar por alto el cambio de textura en el rincón interior al que llegan las microesferas.

Delimite las zonas visibles e indique las marcas de manipulación admisibles y los puntos donde puede tocar el embalaje. Proteja las caras de apoyo y las roscas durante el microgranallado. El pulido elimina metal y puede redondear una arista. Especifique por separado la orientación admisible de las marcas de pulido, la cota final, la rugosidad y la planitud de la superficie de sellado. El brillo de espejo no indica cómo sellará la junta.

La [guía del Aluminum Anodizers Council](https://www.anodizing.org/specifying-anodized-aluminum/) distingue entre preparación mecánica, pretratamiento químico y anodizado. Desglose cada operación en la oferta y apruebe el aspecto tras la última. El anodizado negro del 6061 y el del 7075 pueden presentar tonalidades distintas aun con la misma preparación. Conserve una muestra acabada de cada aleación.

### ¿Qué margen necesita un alojamiento anodizado?

Parte del óxido crece por encima de la superficie original y reduce la holgura a ambos lados del alojamiento. Acuerde el margen según la aleación y el proceso. El anodizado de tipo II y el anodizado duro pueden producir crecimientos distintos. Consulte las [preguntas frecuentes del Consejo](https://members.anodizing.org/page/anodized-aluminum-faq) y su [guía de anodizado duro](https://www.anodizing.org/wp-content/uploads/2024/05/Guideline-Hardcoat-Anodizing.pdf#page=1). Marque el límite del enmascarado en el chaflán y el escalón e indique el [diámetro final del alojamiento](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/material-y-acabado-de-piezas/#interfaces-and-dimensions) que se debe comprobar.

## ¿Dónde conviene aplicar un recubrimiento de conversión o pintura en polvo?

Un recubrimiento de conversión para piezas de aluminio mecanizadas puede proteger la superficie de la corrosión, prepararla para pintar o satisfacer un requisito de conexión equipotencial. La composición y el ensayo de aceptación dependen del uso. En una zona de puesta a tierra defina la superficie de contacto, el límite eléctrico, el método de ensayo y los registros necesarios. Un tratamiento aprobado como base de pintura puede ser inadecuado para ese contacto.

La especificación [MIL-DTL-5541](https://quicksearch.dla.mil/qaDocDetails.aspx?ident_number=5499) cubre los recubrimientos que se forman por reacción química sobre el aluminio y sus aleaciones. Cítela cuando el pedido adopte sus requisitos. Un fabricante de equipos comerciales puede tener su propio sistema aprobado. Identifique las superficies a las que se aplica la especificación e incluya en el precio los ensayos de corrosión o eléctricos que se exijan.

En piezas de aluminio mecanizadas por CNC y pintadas en polvo, la película curada aporta color y protección, pero reduce la holgura en un rebaje de centrado o un agujero roscado ciego. Acuerde con el aplicador el pretratamiento, el espesor de película, las condiciones de curado y la protección de los bordes del enmascarado. Nuestra [guía de enmascarado de piezas de aluminio](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/enmascarar-antes-del-anodizado/) explica cómo indicar dónde termina un tratamiento y empieza el siguiente.

Indique en el mismo plano de la carcasa, con su revisión vigente, el exterior pintado en polvo, el alojamiento enmascarado del pasador y la zona de puesta a tierra. Tras el curado y el enfriamiento, compruebe la planitud del asiento de la tapa y verifique los ajustes con los apoyos especificados. La aprobación de una muestra de color puede dejar sin detectar un reborde de pintura junto a un contacto.

## Cómo comparar los costes del mecanizado CNC de 6061 y 7075

Si ambas aleaciones sirven, el 6061 suele ser más fácil y económico de conseguir. Pida dos precios para el mismo plano de pieza acabada. El [coste de mecanizado](https://www.lzz-cnc.com/es/recursos/pedidos/factores-de-coste-del-mecanizado/) depende del espesor del bloque, el volumen de material retirado, los montajes, el acabado y la inspección. Si el 7075 permite reducir una pared, compare ambos diseños completos, incluidos los apoyos adicionales de la pared delgada y cualquier cambio en la [secuencia de mecanizado](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/elegir-proceso-de-mecanizado/).

| Observación | Qué comparar | Datos para la aprobación |
| --- | --- | --- |
| La tapa se comba entre tornillos | Distancia entre apoyos, sección y sujeción | Flecha admisible en el montaje |
| Queda poco metal junto al pasador | Cargas en la unión y resistencia especificada | Evaluación técnica del material propuesto |
| La oferta en 7075 es más cara | Bloque, montajes, acabado e inspección | Precios desglosados para los mismos requisitos |
| Otro estado se entrega antes | Propiedades y acabado en ese estado | Especificación exacta y autorización del cambio |

En nuestros [ejemplos de piezas con varios elementos mecanizados](https://www.lzz-cnc.com/es/piezas/ejemplos-de-mecanizado/lotes-de-piezas-metalicas/) se aprecia por qué los diámetros de los ejes y las caras de las carcasas requieren controles distintos. En un [colector de admisión mecanizado en bloque](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/plano-de-colector-de-admision/) hay que comprobar por separado la alineación de las bridas, el acceso a los conductos y la unión si el cuerpo se fabrica en dos partes. Especifique aparte las pruebas de funcionamiento. En el [ejemplo de plano e inspección](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/cotas-criticas-en-un-plano-cnc/#teaching-example) de EX-MOUNT-01 se emplea 6061-T6 y se retiene la muestra por su espesor. Este ejemplo didáctico ilustra el control dimensional. No aporta resultados de ensayos de carga.

Si aún no ha elegido la aleación, envíe el modelo actual, la revisión del plano, las cargas, el entorno, las piezas acopladas y los límites de los cambios permitidos. Utilice la [lista de materiales y acabados](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/material-y-acabado-de-piezas/) para identificar el material de partida, los enmascarados, las cotas finales y la documentación. Indique en su [solicitud de presupuesto](https://www.lzz-cnc.com/es/cotizacion/) la cantidad inicial y la de los pedidos posteriores. Podemos presupuestar alternativas antes de cerrar el diseño y señalar qué supuestos requieren aprobación antes de fabricar.

## Preguntas frecuentes

### ¿Son mucho más rígidas las piezas mecanizadas de 7075 T6 que las de 6061 T6?

No. Los módulos publicados para varillas y barras, de 71.0 y 68.3 GPa, difieren alrededor de un 4%. Si la pieza se mantiene en el régimen elástico, aumentar el canto de la sección o desplazar un apoyo puede reducir más la flecha. Verifique los valores de diseño del material concreto antes de contar con el mayor límite elástico del 7075.

### ¿Puedo aceptar una guía de 6063-T5 en lugar de 6063-T6?

Solo tras revisarlo. Ambos estados incluyen envejecimiento artificial. En T5 se realiza tras el enfriamiento que sigue al conformado en caliente, mientras que T6 requiere antes una solubilización. Compruebe las dimensiones y propiedades del perfil para la carga en el extremo mecanizado. Apruebe cualquier cambio en el plano y confirme que el proveedor pueda documentar ese estado para el lote.

### ¿Conviene siempre mecanizar una carcasa de aluminio en bloque en vez de fundirla?

No. Partir de un bloque facilita los cambios en series cortas. Una vez fijado el diseño, los nervios y cavidades de fundición pueden ahorrar suficiente mecanizado para justificar el utillaje. Revise la aleación propuesta, los límites de porosidad y el metal aprovechable junto a cada alojamiento tras la alineación. Incluya la inspección de la primera pieza y las pruebas de estanqueidad al comparar precios para el volumen de producción previsto.

### ¿Conviene especificar un acabado mate o pulido?

El microgranallado da al panel un aspecto mate y difuso. Púlalo si busca un reflejo brillante y puede proteger la cara durante el montaje. En ambos casos, apruebe una muestra después de todos los tratamientos y bajo la iluminación que verá el usuario. Delimite las zonas visibles y establezca requisitos distintos para juntas, ajustes y contactos eléctricos.

### ¿Puede la pintura en polvo cubrir las roscas de una pieza mecanizada?

Solo donde el plano lo permita y la rosca terminada supere el control especificado. La película en los flancos puede atascar el tornillo antes de que alcance la profundidad de trabajo. Acuerde el enmascarado o la comprobación con calibre después de pintar, incluida la profundidad útil en un agujero ciego. Pida al aplicador que confirme si puede enmascarar hasta el primer filete completo.

### ¿El cambio a 7075 garantiza una tolerancia más estrecha?

No. La precisión que puede conseguir el taller en un alojamiento depende de la pared restante, la sujeción, el acabado y el método de medición. Indique los límites dimensionales del pasador, la longitud de trabajo y la holgura requerida. Pregunte cómo se comprobará el alojamiento tras soltar la pieza y después del último tratamiento.

### ¿Qué acredita el certificado de material?

Identifica el material y respalda las declaraciones de conformidad o los resultados de ensayo que recoge. Compruebe que el lote corresponde al material utilizado. Para aceptar las dimensiones finales aún hacen falta los [requisitos del plano](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/cotas-criticas-en-un-plano-cnc/) y los resultados de inspección. La resistencia del conjunto o su estanqueidad requieren comprobaciones propias.

### ¿Puedo pedir precio antes de cerrar el plano?

Sí. Indique a nuestro [taller de Hangzhou](https://www.lzz-cnc.com/es/taller/#workshop) qué elementos son definitivos y si la disponibilidad del material, el precio o el plazo pueden influir en las decisiones pendientes. Pida que cada alternativa indique el estado metalúrgico completo y el formato de suministro. Designe a la persona que puede aprobar sustituciones e incorpore la decisión a la revisión del plano para producción.

## Fuentes

- [Kaiser Aluminum: varillas y barras de 6061](https://online.kaiseraluminum.com/depot/PublicProductInformation/Document/1025/Kaiser_Aluminum_6061_Rod_and_Bar.pdf)
- [Kaiser Aluminum: varillas y barras de 7075](https://online.kaiseraluminum.com/depot/PublicProductInformation/Document/1028/Kaiser_Aluminum_7075_Rod_and_Bar.pdf)
- [Hydro: ficha técnica de la aleación EN AW-6063](https://www.hydro.com/globalassets/08-about-hydro/hydro-worldwide/austria/nenzing/alloy-data-sheets/hydro-en-aw-6063.pdf#page=1)
- [LZZ Precision: mecanizado CNC de aluminio](https://www.lzz-cnc.com/es/capacidades/mecanizado-de-aluminio/)
- [LZZ Precision: revisión de una carcasa de fundición antes del mecanizado](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/revisar-carcasa-de-fundicion/)
- [LZZ Precision: carcasas de aluminio con cavidades](https://www.lzz-cnc.com/es/piezas/galeria/carcasas-de-aluminio-con-cavidades/)
- [Protolabs: dimensiones máximas de fresado y torneado CNC](https://www.protolabs.com/services/cnc-machining/cnc-machining-maximum-extents/)
- [LZZ Precision: mecanizado CNC de una carcasa para pantalla de 29 pulgadas](https://www.lzz-cnc.com/es/piezas/ejemplos-de-mecanizado/carcasa-pantalla-29-pulgadas/)
- [Aluminum Anodizers Council: especificación del aluminio anodizado](https://www.anodizing.org/specifying-anodized-aluminum/)
- [DLA ASSIST: MIL-DTL-5541, recubrimientos de conversión química sobre aluminio y sus aleaciones](https://quicksearch.dla.mil/qaDocDetails.aspx?ident_number=5499)
- [LZZ Precision: zonas que deben enmascararse antes del anodizado](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/enmascarar-antes-del-anodizado/)
- [LZZ Precision: lista de comprobación de materiales y acabados](https://www.lzz-cnc.com/es/recursos/guias-tecnicas/material-y-acabado-de-piezas/)
