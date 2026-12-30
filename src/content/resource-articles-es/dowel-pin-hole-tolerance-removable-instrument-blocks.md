Al levantar el bloque portainstrumentos, ¿en qué pieza deben quedar los pasadores de centrado? Si permanecen en la base, especifique allí un ajuste que los retenga y en el bloque un ajuste deslizante con holgura controlada. Para fijar la tolerancia de los agujeros, calcule la holgura mínima restando el diámetro máximo del pasador al diámetro mínimo del agujero acabado.

El límite superior de la holgura depende de la desalineación que admita el instrumento tras el montaje. Aunque el bloque se deslice con facilidad sobre los pasadores, puede tener demasiado juego para que un sensor o un alojamiento óptico vuelva a la posición requerida.

**Si los pasadores salen con el bloque desmontable, invierta la asignación de los ajustes.** Si un elemento de centrado independiente o un resalte ya determina la posición del bloque, revise qué función de posicionamiento cumple cada pasador antes de especificar ajustes estrechos en ambos agujeros.

Antes de autorizar el mecanizado de los agujeros con las cotas propuestas, el ingeniero de diseño debe confirmar la norma aplicable a los pasadores, el método de desmontaje y el desplazamiento admisible.

## ¿Qué agujero retiene el pasador y cuál guía el bloque?

Piense en un bloque desmontable que sostiene un sensor sobre la base mecanizada de un instrumento. El técnico levanta el bloque para realizar el mantenimiento y vuelve a colocarlo sin mover la base.

Una vista en corte que pase por el eje de uno de los pasadores debe mostrar con claridad tres relaciones.

| Elementos en contacto | Función prevista | Qué debe definir el plano |
|---|---|---|
| Pasador y agujero de la base | Retener el pasador en la base al retirar el bloque | Método de retención, diámetros límite del agujero acabado y profundidad de inserción |
| Tramo saliente del pasador y agujero del bloque | Guiar el bloque hasta su posición y permitir su extracción | Diámetros límite del agujero acabado, longitud efectiva de guiado y geometría de entrada |
| Cara del bloque y cara de la base | Determinar la altura y la orientación del bloque una vez asentado | Superficies de contacto, tolerancias geométricas aplicables y espacio libre alrededor de los extremos de los pasadores |

Ambos agujeros contribuyen a posicionar el bloque. El agujero de fijación determina la posición del pasador respecto a la base. El agujero del bloque desmontable determina cómo se ajusta el bloque al pasador.

La [guía de diseño de pasadores de centrado de WM Berg](https://www.wmberg.com/resources/blogs/dowel-pin-design-guide) distingue entre los pasadores que se montan a presión y los que, gracias a un ajuste deslizante, se pueden insertar y extraer sin herramientas. Un mismo pasador recto puede cumplir ambas funciones si los dos agujeros que lo reciben tienen distintos límites dimensionales.

Si el desmontaje manual es habitual, especifique si el técnico debe poder retirar el bloque de los pasadores con solo levantarlo o si se permite usar un extractor. Un ajuste adecuado para tareas de mantenimiento ocasionales puede resultar inadecuado si hay que retirar el bloque varias veces por turno.

Compruebe también qué componente sería más fácil de sustituir si se desgastaran las superficies de centrado. Esto puede influir en la elección de la pieza que retendrá los pasadores y en la conveniencia de incorporar un elemento de centrado sustituible.

## ¿Qué holgura debe tener el agujero del bloque desmontable?

Parta de los diámetros límite del pasador que vaya a utilizar. Saber únicamente que el pasador tiene un diámetro nominal de 1/4 de pulgada no basta para dimensionar el agujero.

Obtenga la referencia del fabricante y la especificación dimensional del pasador, o identifique la norma y la serie aplicables. Confirme si los mismos diámetros límite rigen en toda la longitud útil. Por ejemplo, en un pasador de centrado con cabeza, las dimensiones del vástago de fijación pueden diferir de las de la cabeza de centrado.

Para un pasador cilíndrico recto, utilice los siguientes cálculos. Todas las cotas deben corresponder a las piezas acabadas.

| Comprobación | Cálculo | Qué indica el resultado |
|---|---|---|
| Holgura diametral mínima | Diámetro mínimo del agujero − diámetro máximo del pasador | Si queda margen para el deslizamiento con la combinación de diámetros admisibles más ajustada |
| Holgura diametral máxima | Diámetro máximo del agujero − diámetro mínimo del pasador | Qué diferencia de diámetros permite la combinación más holgada |
| Apriete mínimo en el extremo fijo | Diámetro mínimo del pasador − diámetro máximo del agujero de fijación | Si todas las combinaciones de diámetros admisibles producen apriete |
| Apriete máximo en el extremo fijo | Diámetro máximo del pasador − diámetro mínimo del agujero de fijación | El mayor apriete que debe admitirse durante el montaje |

Una holgura mínima positiva deja un margen dimensional para el desmontaje. La posición de los agujeros, la alineación de los ejes, el estado de las superficies y la longitud de acoplamiento también influyen en la facilidad con que las piezas se deslizan una sobre otra.

Si el pasador se fija a presión, el ingeniero de diseño debe evaluar además si el intervalo de apriete es adecuado para los materiales, el espesor de pared alrededor del agujero y la profundidad de inserción. El cálculo dimensional por sí solo no permite determinar la fuerza de retención ni prever la deformación en torno a una sección delgada.

### Ejemplo de cálculo con un pasador de centrado de 1/4 de pulgada

A continuación se presenta un **ejemplo hipotético de revisión de un plano**. Todas las cotas y los límites de aceptación son supuestos del ejemplo. No proceden de recomendaciones de catálogo ni de mediciones realizadas en producción.

Supongamos que en la base del instrumento se fijan dos pasadores cilíndricos rectos. El bloque desmontable tiene un alojamiento para el sensor. Tras el mantenimiento hay que comprobar la posición de ese alojamiento.

El plano propuesto especifica los siguientes diámetros finales.

| Elemento | Diámetro mínimo | Diámetro máximo |
|---|---:|---:|
| Pasador de centrado | 0.2501 in | 0.2502 in |
| Agujero de fijación en la base | 0.2498 in | 0.2499 in |
| Agujero de guiado en el bloque desmontable | 0.2504 in | 0.2506 in |

En la base, el apriete mínimo es de 0.2501 − 0.2499 = **0.0002 in**. El máximo es de 0.2502 − 0.2498 = **0.0004 in**.

En el bloque desmontable, la holgura diametral mínima es de 0.2504 − 0.2502 = **0.0002 in**. La máxima es de 0.2506 − 0.2501 = **0.0005 in**.

Con la combinación de diámetros más holgada, un agujero perfectamente circular y centrado respecto al pasador tiene una holgura radial de 0.00025 in. Su centro podría recorrer 0.0005 in de un extremo al opuesto si ningún otro elemento limitara ese desplazamiento.

Esta distinción es importante cuando el plano fija un desplazamiento admisible entre dos montajes cualesquiera del ensayo. Si se tomara la mitad de la holgura diametral como desplazamiento total posible entre montajes, se subestimaría el recorrido disponible.

Supongamos que el diseñador solo admite una variación de 0.0003 in en la coordenada X del centro del alojamiento del sensor en el conjunto de los montajes. El intervalo de holgura calculado no garantiza el cumplimiento de este requisito. En el resultado influyen el segundo elemento de centrado, las condiciones de apoyo y la distancia entre el alojamiento del sensor y los pasadores.

En la siguiente revisión del plano conviene determinar cómo actúan juntos los dos pasadores antes de reducir las tolerancias de los agujeros.

## ¿Por qué puede atascarse el bloque aunque los diámetros de ambos agujeros estén dentro de tolerancia?

Cuando se utilizan dos pasadores cilíndricos, los dos agujeros del bloque desmontable deben admitir simultáneamente sus respectivos pasadores. Si la distancia entre centros de los pasadores difiere de la de los agujeros, esa diferencia consume parte de la holgura disponible.

Volvamos al bloque del ejemplo hipotético. Para simplificar la comprobación, supongamos que se cumplen las siguientes condiciones.

- Ambos pasadores tienen el diámetro máximo de 0.2502 in.
- Ambos agujeros del bloque desmontable tienen el diámetro mínimo de 0.2504 in.
- Los ejes de los pasadores y de los agujeros son paralelos y todas las secciones transversales son perfectamente circulares.
- La única desviación se produce en la dirección de la recta que une los dos centros.

Cada agujero tiene una holgura radial de 0.0001 in. En estas condiciones ideales, los dos agujeros juntos pueden absorber una discrepancia de hasta 0.0002 in en la distancia entre centros.

Si la distancia entre centros es de 2.0000 in en los pasadores instalados y de 2.0003 in en los agujeros del bloque, la diferencia es de 0.0003 in. Este valor supera en 0.0001 in el margen disponible.

**Todos los diámetros pueden superar la inspección y, aun así, puede resultar imposible montar el bloque.**

Cambiemos una sola condición. Si la distancia entre los centros de los agujeros del bloque es de 2.0001 in, la diferencia se reduce a 0.0001 in. En este caso ideal, la holgura conjunta ya permite el montaje, aunque se ha consumido parte del margen.

Este cálculo solo permite detectar errores en una dirección. Al revisar un plano real también hay que considerar el desplazamiento transversal, el error angular a lo largo del acoplamiento, la forma de los elementos y las referencias geométricas aplicables. El diámetro de la zona de tolerancia de posición no puede utilizarse directamente en lugar de la discrepancia en la distancia entre centros del ejemplo.

### Cuándo conviene combinar un pasador cilíndrico con uno romboidal

Si el primer pasador cilíndrico determina la posición del bloque en el plano de apoyo y la función principal del segundo es limitar el giro, el diseñador puede considerar el uso de un pasador de centrado romboidal con rebajes laterales en la segunda posición.

La [ficha técnica de los pasadores de centrado de Carr Lane](https://www.carrlane.com/product/locating-pins/locating-pins) describe un pasador cilíndrico que posiciona la pieza en dos ejes y un pasador romboidal que la posiciona en uno. Los rebajes permiten que el conjunto absorba las variaciones de distancia entre centros sin perder el control del movimiento en la dirección que determina la orientación de la pieza.

En el bloque del ejemplo, los rebajes permitirían absorber las variaciones en la dirección de la recta que une los centros de los pasadores. Las superficies de contacto efectivas limitarían el movimiento perpendicular a esa recta en el plano del bloque.

Esta disposición cambia la geometría del elemento de centrado y los requisitos de inspección. El diseñador debe especificar la orientación del pasador romboidal, su ancho efectivo y los diámetros límite del agujero correspondiente. Si se utiliza un pasador cilíndrico estándar y se amplía el segundo agujero, aumenta la libertad de movimiento en ambas direcciones y puede aumentar el juego angular.

Si el sensor se encuentra mucho más allá del segundo pasador, incluso una pequeña variación del ángulo del bloque puede provocar un desplazamiento apreciable en el sensor. Tenga en cuenta la ubicación del sensor al revisar el diseño antes de elegir entre ambas disposiciones.

## ¿Qué debe mostrar el plano del bloque portainstrumentos?

Un informe de inspección puede confirmar que los diámetros de dos agujeros están dentro de los límites sin indicar si los agujeros posicionan correctamente el instrumento. Facilite al operario de mecanizado y al inspector información suficiente para relacionar esos agujeros con los elementos funcionales.

### Indique la cara de apoyo real

Identifique la cara que queda en contacto con la base del instrumento tras el montaje. Si el bloque se asienta sobre una superficie elevada o un resalte estrecho, señale esa superficie en la vista en corte.

Si el agujero de centrado es ciego, compare su profundidad útil con la longitud máxima del tramo saliente del pasador. Tenga en cuenta la geometría del extremo del pasador y la del fondo del agujero. El bloque debe asentarse sobre la cara prevista sin llegar a apoyarse en la punta del pasador.

La [galería de bloques y soportes fresados para instrumentos de LZZ](https://www.lzz-cnc.com/es/piezas/galeria/bloques-y-soportes-para-instrumentacion/) muestra un bloque mecanizado con agujeros y señala las superficies de contacto y las referencias de alineación como aspectos que deben revisarse en el plano. Una fotografía de una pieza similar puede ayudar a mostrar la forma general. La vista en corte del acoplamiento aporta las cotas necesarias para evaluar el sistema de centrado.

### Relacione los agujeros de centrado con el elemento funcional

En el bloque del sensor, indique la posición del centro del alojamiento del sensor respecto a la cara de apoyo y a la disposición de los elementos de centrado. Incluya las referencias correspondientes en el plano de la base o en un plano aprobado de la interfaz de montaje.

Especifique qué cotas deben cumplirse después de aplicar el recubrimiento o de realizar otras operaciones de acabado. Si se prevé un acabado en el agujero, indique el diámetro final requerido y si se permite ese acabado en la superficie funcional.

Cuando la alineación de los pasadores sea crítica, defina las condiciones en las que deben inspeccionarse una vez instalados. Si solo se miden los agujeros de la base antes de instalar los pasadores, puede quedar sin verificar la posición real de las superficies de centrado que sobresalen de la base.

### Defina qué componentes deben ser intercambiables

Los criterios de aceptación para un bloque que siempre se vuelve a montar en su base original difieren de los que se aplican a un bloque de repuesto que debe encajar en cualquier base en servicio.

En conjuntos emparejados, identifique en el registro de inspección qué componentes se montan juntos. Para bloques intercambiables, establezca la variación admisible considerando los planos de ambas piezas y defina cómo se comprobará la compatibilidad mediante combinaciones representativas o calibres funcionales.

Una prueba satisfactoria con una sola pareja de piezas elegida expresamente no demuestra la intercambiabilidad de todas las piezas del pedido.

## ¿Cómo se comprueba la alineación después de varios desmontajes?

Mida el elemento cuya posición sea importante para el funcionamiento del instrumento. En el bloque del ejemplo, esto implica registrar la posición del centro del alojamiento del sensor respecto a una referencia que permanezca fija en la base durante toda la prueba.

La prueba debe distinguir entre la alineación inicial y la repetibilidad. El bloque puede volver siempre a una posición incorrecta o partir de la posición correcta y desplazarse después de cada desmontaje.

Para comprobar la posición tras cada montaje, puede seguir este procedimiento.

1. Compruebe que las dimensiones finales de los agujeros y las posiciones de los pasadores instalados se ajustan a los planos aprobados.
2. Asiente el bloque mediante el método de montaje especificado y registre las coordenadas iniciales del centro del alojamiento del sensor.
3. Retire el bloque por completo y deje los pasadores en la pieza designada.
4. Vuelva a montar el bloque siguiendo el mismo procedimiento acordado y mida de nuevo la posición del alojamiento sin modificar la referencia de la base.
5. Repita el proceso durante el número de ciclos especificado y anote cualquier atasco, asiento incompleto o desplazamiento de los pasadores.
6. Compare las posiciones registradas tanto con el requisito de alineación absoluta como con la variación admisible entre montajes.

Para el requisito hipotético de 0.0003 in en la dirección X, defina el resultado como la diferencia entre la mayor y la menor coordenada X registradas en los montajes acordados. Incluya el montaje inicial si así lo exige el plan de aceptación.

La siguiente plantilla de registro muestra qué información se podría exigir en el acuerdo de inspección.

| Campo del registro | Información que se debe conservar |
|---|---|
| Identificación del conjunto | Identificadores del bloque, de la base y de los pasadores, y revisiones de los planos |
| Condiciones de ensayo | Referencia de medición, temperatura, equipos y procedimiento de montaje |
| Cada montaje | Número de ciclo, coordenadas X e Y, estado del asiento y observaciones durante el desmontaje |
| Resultado calculado | Valor máximo menos valor mínimo de cada coordenada controlada |
| Aceptación | Límites aprobados, regla de decisión para las mediciones y decisión sobre el conjunto |

Acuerde una incertidumbre de medición adecuada al límite de aceptación. Si el método de inspección no permite distinguir de forma fiable el desplazamiento admisible de la variación propia de la medición, la prueba no permite determinar si el bloque cumple el requisito.

Para instrumentos que requieren mantenimiento frecuente, especifique si la aceptación abarca el montaje posterior al primer desmontaje, un ensayo con un número definido de ciclos de mantenimiento o ambos. Una prueba inicial breve solo aporta información limitada sobre el ajuste en el estado de entrega. Para comprobar el desgaste a lo largo del intervalo de mantenimiento previsto hay que definir condiciones de verificación específicas.

## Qué incluir en una solicitud de cotización de mecanizado

LZZ ofrece [piezas mecanizadas a medida según los planos del cliente](https://www.lzz-cnc.com/es/piezas/), incluidos bloques con caras de posicionamiento, alojamientos y patrones de agujeros. Si adjunta al plano del bloque los detalles de su acoplamiento con la base, el equipo de mecanizado podrá evaluar qué elementos requieren un control estricto y qué resultados de inspección exige el pedido.

Incluya la especificación aprobada de los pasadores, los diámetros límite de los agujeros de fijación y de guiado, una vista en corte por el eje del pasador montado, la disposición de los elementos de centrado y el desplazamiento admisible del elemento funcional del instrumento. Indique quién suministra los pasadores y la base correspondiente, y si el pedido incluye una prueba de desmontaje y montaje del conjunto.

Si solo se dispone del bloque para la inspección, acuerde qué comprobaciones dimensionales pueden realizarse en esa pieza por separado y deje la evaluación de la repetibilidad del montaje a cargo de quien disponga de los componentes de acoplamiento.

Antes de autorizar el uso del plano para la fabricación, pida al diseñador que confirme **en qué pieza quedan los pasadores, cómo se retira el bloque y cuánto puede desplazarse su elemento funcional al volver a montarlo**. De estas tres decisiones depende que las tolerancias propuestas para los agujeros sean adecuadas para las condiciones de servicio.
