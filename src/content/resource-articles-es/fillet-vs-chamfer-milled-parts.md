Quien levanta una carcasa por el borde necesita un agarre cómodo. El inserto que encaja en la carcasa necesita holgura en todas las esquinas. Para una arista que se toca con frecuencia, elija un radio si conviene una curva continua o un chaflán si basta un bisel plano. Para dos piezas que encajan entre sí, compare los perfiles en sección.

El chaflán de entrada de una cavidad fresada puede guiar el inserto y, aun así, este puede atascarse a mitad de camino. La fresa de mango deja un radio en la unión de las paredes verticales a lo largo de toda la cavidad.

Por tanto, la elección entre redondeo y chaflán depende de **dónde se encuentra la arista, qué pieza debe pasar sin interferir con ella y cuánto material puede quedar en esa zona después del acabado**.

El inserto limita el radio máximo de las esquinas de la cavidad. En el otro extremo, una fresa lo bastante pequeña para mecanizar el radio mínimo debe alcanzar el fondo. El plano ha de ser viable en ambos límites.

## Cuándo especificar un redondeo o un chaflán y cuándo basta con matar la arista

Un redondeo crea una transición curva entre dos superficies. En una esquina exterior, este elemento también se conoce como redondeo exterior o radio de arista. Un chaflán sustituye la esquina por una cara plana inclinada.

La distinción es importante porque, a igualdad de cota nominal, cada geometría elimina una cantidad distinta de material.

Considere una esquina exterior de 90°. Tanto un redondeo de 0,060 pulgadas de radio como un chaflán de 0,060 pulgadas × 45° se unen a las caras adyacentes a 0,060 pulgadas del vértice original. Entre esos dos puntos, el redondeo conserva más material. De esa diferencia puede depender que quede holgura entre la esquina y la otra pieza.

| Función de la arista | Qué indicar en el plano | Qué comprobar |
|---|---|---|
| Evitar interferencias con una esquina interior redondeada de la cavidad | Radio exterior o chaflán acotado en la esquina | Holgura a lo largo de todo el perfil de acoplamiento |
| Guiar la pieza al introducirla en la cavidad | Chaflán de entrada | Holgura de entrada y longitud de acoplamiento que queda en el tramo recto |
| Ofrecer un canto suave al tacto en zonas de contacto frecuente con las manos | Radio exterior | Límites del radio y transición hacia ambas caras |
| Eliminar una arista que quedaría viva tras la fabricación | Matar la arista dentro de los límites indicados | Cantidad de material que se permite retirar y superficie funcional restante |
| Mantener el contacto cerca de una arista | Tratamiento de arista de dimensiones reducidas y controladas | Ancho mínimo de la superficie de contacto |

Una nota general de desbarbado puede bastar para las aristas comunes cuyo perfil exacto apenas influye en el funcionamiento. Dé una indicación específica para cada arista funcional cuando un cambio de forma pueda afectar al asiento, a la alineación o a la manipulación.

### Cuándo basta un chaflán

El chaflán resulta útil cuando se necesita una entrada de geometría definida o un bisel sencillo que elimine la arista viva original. Su ancho y su ángulo pueden acotarse directamente en una vista en sección.

Por ejemplo, un plano hipotético podría indicar `0,020 × 45°` en todo el contorno de la entrada de una cavidad mecanizada y definir en el propio plano las tolerancias dimensionales y angulares aplicables.

Compruebe qué altura de pared recta queda por debajo del bisel. Si el desbarbado agranda el chaflán de entrada, un elemento de posicionamiento poco profundo puede perder una parte importante de su longitud de acoplamiento.

### Cuándo se necesita un radio en la arista

Elija un radio cuando la propia curvatura cumpla una función. Un ejemplo es el canto de una carcasa que un técnico sujeta con frecuencia. El chaflán crea dos transiciones, una en cada extremo de la cara plana, que aún pueden percibirse al tacto.

Un radio exterior también permite prever la holgura frente a una esquina redondeada de la cavidad. Su idoneidad depende de la geometría de acoplamiento y de las tolerancias.

La [guía de Protolabs sobre redondeos y chaflanes](https://www.protolabs.com/resources/blog/fillets-and-chamfers/) explica cómo influyen ambas geometrías en el mecanizado. Especificar perfiles redondeados en todas las aristas expuestas puede exigir operaciones de mecanizado adicionales. Reserve las tolerancias estrechas de radio para las zonas donde la forma sea importante.

## Compruebe en sección las esquinas de ambas piezas antes de elegir la cota

El siguiente ejemplo hipotético utiliza una carcasa de aluminio y un inserto rectangular desmontable. Todas las cotas se expresan en pulgadas. El ejemplo ilustra cómo revisar un plano y no corresponde a una pieza fabricada ni a un resultado de inspección.

Supongamos que la carcasa tiene una cavidad y que el conjunto debe cumplir los siguientes requisitos.

| Característica | Requisito del ejemplo |
|---|---:|
| Ancho de la cavidad después del acabado | 2,000 ±0,002 |
| Longitud de la cavidad después del acabado | 3,000 ±0,002 |
| Profundidad de la cavidad | 0,625 ±0,005 |
| Radios interiores de las cuatro esquinas verticales | R0,175 ±0,005 |
| Ancho del inserto después del acabado | 1,986 ±0,002 |
| Longitud del inserto después del acabado | 2,986 ±0,002 |

Al restar el ancho máximo admisible del inserto al ancho mínimo admisible de la cavidad, se obtiene la holgura total en sentido transversal.

`1,998 − 1,988 = 0,010 in.`

Con el inserto centrado, quedan 0,005 pulgadas entre cada par de paredes enfrentadas. El cálculo en sentido longitudinal da el mismo resultado.

Si solo se comprobaran el ancho y la longitud, parecería que el inserto encaja. Queda por verificar por separado lo que ocurre en las esquinas interiores.

### Opción A — Redondear las esquinas del inserto

Trace una sección horizontal de la cavidad por debajo del chaflán de entrada. El radio máximo admisible en la esquina de la carcasa es R0,180. Supongamos que el plano del inserto especifica R0,190 ±0,005 en las cuatro esquinas exteriores.

El radio mínimo admisible del inserto es R0,185. En estos perfiles a 90° con arcos tangentes a las caras, ese redondeo elimina más material de la esquina que uno exterior de R0,180. Con el inserto centrado y la holgura entre paredes rectas que se ha supuesto, queda espacio libre en la esquina de la cavidad.

El cálculo también explica por qué importan ambos límites. Cuanto mayor es el radio interior, más material queda dentro de la carcasa. Cuanto menor es el radio exterior, más material queda en el inserto. Combine esas dos condiciones al comprobar si hay interferencias.

Si otro elemento sitúa el inserto fuera del centro, repita la comprobación en sección en la posición admisible más desfavorable. Antes de aprobar el ajuste, tenga en cuenta también el giro y las variaciones de perfil que se permitan.

### Opción B — Achaflanar las esquinas del inserto

Supongamos que el diseñador prefiere caras planas en las esquinas del inserto. Un chaflán de 45° puede proporcionar la holgura necesaria, pero elegir su tamaño copiando el valor numérico de la cota del radio resulta poco fiable.

En el mismo ejemplo, considere un chaflán de 0,100 pulgadas × 45° en cada esquina vertical del inserto.

En la sección horizontal, mida ambas coordenadas desde el vértice teórico de la esquina viva de la cavidad. El arco de R0,180 de la cavidad tiene su centro en `(0,180; 0,180)`. Con el inserto centrado, uno de los extremos del chaflán se encuentra en `(0,005; 0,105)`.

La distancia aproximada entre ese extremo y el centro del arco se calcula así.

`√[(0,180 − 0,005)² + (0,180 − 0,105)²] = 0,1904 in.`

Ese punto queda fuera del arco de 0,180 pulgadas de radio, dentro del material que permanece en la carcasa. **El inserto interfiere con la carcasa aunque haya holgura en los lados rectos.**

Cambie ahora la cota del chaflán del inserto a 0,180 ±0,005 pulgadas y suponga un ángulo exacto de 45°. Con la cota mínima admisible, el mismo extremo pasa a `(0,005; 0,180)`. Su distancia al centro del arco es de 0,175 pulgadas. El extremo opuesto también queda libre y el bisel que une ambos extremos cabe dentro de la cavidad.

El chaflán mayor funciona en las condiciones supuestas. También elimina más material del inserto, lo que podría reducir una superficie de contacto cercana.

Para revisar un plano real, superponga en CAD los perfiles límite de las dos piezas. Incluya la tolerancia angular del chaflán, las restricciones de posicionamiento del inserto y la holgura mínima que se exija. El ejemplo supone paredes perfectamente rectas y arcos tangentes a ellas.

## ¿Cuál es el radio de esquina mínimo que se puede fresar por CNC?

En el fresado habitual con una fresa de mango que entra desde arriba, el radio de la herramienta fija el límite geométrico inferior del radio de una esquina interior vertical. Una fresa de mango de 1/4 de pulgada de diámetro tiene un radio de corte nominal de 0,125 pulgadas.

Si la esquina de la cavidad mide exactamente R0,125, el centro de esa fresa no tiene espacio para describir una trayectoria curva al pasar por la esquina. Al iniciar el giro aumenta la porción de la fresa en contacto con el material, lo que puede afectar a las fuerzas de corte y a la superficie acabada.

Para las pasadas de acabado, la [guía de Sandvik Coromant sobre el fresado de esquinas interiores](https://www.sandvik.coromant.com/en-us/knowledge/milling/milling-inside-corners) recomienda que el diámetro de la fresa no supere 1,5 veces el radio de la esquina de la pieza.

Si despeja el radio en esa relación, obtendrá un valor de partida práctico.

`Radio de esquina recomendado ≥ diámetro de la fresa ÷ 1,5`

| Diámetro nominal de la fresa de mango | Radio de la fresa | Radio mínimo recomendado para la esquina de la cavidad en el acabado, redondeado al alza |
|---|---:|---:|
| 1/8 in. | 0,0625 in. | 0,084 in. |
| 3/16 in. | 0,09375 in. | 0,125 in. |
| 1/4 in. | 0,1250 in. | 0,167 in. |
| 3/8 in. | 0,1875 in. | 0,250 in. |
| 1/2 in. | 0,2500 in. | 0,334 in. |

Estos valores son recomendaciones de mecanizado. El proveedor puede proponer otra fresa u otra trayectoria tras evaluar el material, las condiciones de corte y la calidad superficial exigida.

Volvamos al ejemplo de la carcasa. El radio mínimo admisible en la esquina de la cavidad es R0,170. Al aplicar la recomendación para el acabado, se obtiene el siguiente diámetro máximo de fresa.

`1,5 × 0,170 = 0,255 in.`

Una fresa de 0,250 pulgadas de diámetro nominal cumple esa recomendación. Con el radio de esquina mínimo admisible, el centro de la fresa puede seguir una trayectoria de 0,045 pulgadas de radio al pasar por la esquina.

Ya se dispone de un intervalo útil para acotar el plano. R0,170 permite aplicar la estrategia de acabado propuesta y R0,180 es el mayor radio de esquina que se ha verificado con el inserto.

## Cómo influyen la profundidad de la cavidad y el voladizo de la herramienta

Una fresa que cabe en la esquina en la vista en planta puede carecer de la longitud de corte o del alcance necesarios. Para el fresado CNC de cavidades, compruebe por separado tres dimensiones.

- La **longitud de corte** es la longitud axial de los filos de corte.
- El **alcance** indica hasta dónde puede llegar la herramienta para mecanizar una zona sin que sus partes no cortantes rocen la pieza.
- El **voladizo** es la distancia desde la salida del portaherramientas hasta la punta de la herramienta en el montaje real.

La longitud total que figura en el catálogo incluye el tramo sujeto dentro del portaherramientas. Ese dato por sí solo no permite determinar el voladizo útil.

Las especificaciones publicadas de dos fresas de mango ilustran la diferencia.

| Fabricante y herramienta | Diámetro de la fresa | Longitud de corte | Longitud total |
|---|---:|---:|---:|
| [Helical Tool 03167](https://www.helicaltool.com/products/tool-details-03167) | 0,250 in. | 0,750 in. | 2,500 in. |
| [Helical Tool 01182](https://www.helicaltool.com/products/tool-details-01182) | 0,250 in. | 1,000 in. | 3,000 in. |

Ambas son fresas de extremo plano para aleaciones de aluminio y materiales no ferrosos. En planta, las dos tienen un radio de corte nominal de 0,125 pulgadas. Difieren en la longitud de las ranuras y en el ángulo de hélice, por lo que permiten comparar el acceso por sus dimensiones sin que ello implique un rendimiento de corte equivalente.

### Con una profundidad de 0,625 pulgadas

La profundidad máxima de la cavidad del ejemplo es de 0,630 pulgadas. La longitud de corte de 0,750 pulgadas supera esa profundidad en 0,120 pulgadas.

Supongamos que el portaherramientas debe quedar a 0,100 pulgadas por encima de la cara superior de la carcasa. En este montaje simplificado, el voladizo mínimo se calcula sumando esa separación a la profundidad máxima.

`0,630 + 0,100 = 0,730 in.`

Ese voladizo equivale a unas 2,9 veces el diámetro de la fresa. En principio, la longitud de las ranuras de la herramienta más corta basta para cubrir la altura de la pared. El taller aún debe confirmar la holgura del portaherramientas, la longitud de sujeción y las pasadas de corte previstas.

### Con una profundidad de 0,875 pulgadas

Mantenga la cota del radio de esquina y aumente la profundidad de la cavidad a 0,875 ±0,005 pulgadas.

Con la nueva profundidad máxima de 0,880 pulgadas, las ranuras de 0,750 pulgadas se quedan 0,130 pulgadas por debajo de la altura total de la pared. La longitud de corte de 1,000 pulgadas sí cubre la pared, siempre que lo permita el resto del montaje.

Si se mantiene la misma holgura prevista para el portaherramientas, el voladizo mínimo aumenta a 0,980 pulgadas, lo que equivale a unas 3,9 veces el diámetro de la fresa.

El voladizo mínimo calculado solo para que el portaherramientas no roce la pieza aumenta aproximadamente un 34 %. En ambos montajes, el voladizo real debe permitir que el portaherramientas sujete el mango liso sin tocar las ranuras. Al aumentar el voladizo, cobra mayor importancia la flexión de la herramienta. El [artículo de Harvey Performance sobre la flexión de las herramientas](https://www.harveyperformance.com/in-the-loupe/tool-deflection-remedies/) explica por qué reducir el alcance y la longitud de corte siempre que sea posible mejora la rigidez.

Aumentar el radio de la cavidad podría permitir el uso de una fresa de mayor diámetro. Por ejemplo, para una fresa de 3/8 de pulgada, la misma recomendación de acabado daría un radio de aproximadamente R0,250. Ese valor supera el límite de montaje de R0,180 que ya se ha comprobado.

En estas condiciones, modificar solo el plano de la carcasa podría generar interferencias. Revise también las esquinas del inserto o pida al proveedor que evalúe una herramienta de mayor alcance y una estrategia de acabado adecuada dentro de los límites de radio actuales.

## Distinga el radio de acuerdo del fondo del radio de las esquinas verticales

La vista en planta muestra el radio entre dos paredes de la cavidad. Una sección vertical muestra la transición entre una pared y el fondo de la cavidad. Cada elemento depende de una zona distinta de la fresa.

Una fresa de extremo plano puede generar un redondeo en la esquina vertical que se ve en planta y dejar al mismo tiempo una arista relativamente viva en la unión de la pared con el fondo. Con una fresa de filo redondeado se puede mecanizar un radio de acuerdo en el fondo cuando así se desee.

Si el inserto debe apoyar en plano, muestre en una misma sección su arista inferior y el fondo de la cavidad de la carcasa. El radio de acuerdo del fondo puede impedir que el inserto llegue a su asiento aunque todas las esquinas cumplan la holgura exigida en la sección horizontal.

Especifique el radio de acuerdo máximo admisible en el fondo allí donde lo requiera el asiento. Otra posibilidad es prever un alivio suficiente en la arista inferior del inserto y acotar la superficie plana de asiento restante. Compruebe todo el intervalo de tolerancias antes de elegir una de las dos soluciones.

## Indique qué cotas se aplican después del acabado

El anodizado puede modificar las dimensiones de una pieza de aluminio. En sus [preguntas técnicas frecuentes](https://www.anodizing.org/anodized-aluminum-faq/), el Aluminum Anodizers Council explica que el óxido ocupa más volumen que el aluminio consumido durante el anodizado.

Cuando se recubren tanto la cavidad como el inserto, los cambios dimensionales de ambas superficies de acoplamiento pueden acumularse. En el ejemplo, con las dimensiones límite y el inserto centrado, la holgura es de solo 0,005 pulgadas por lado. Por ello importa precisar en qué estado se inspeccionan las piezas.

Si el ajuste del conjunto determina la aceptación, identifique expresamente las cotas que deben cumplirse después del acabado. Para la carcasa del ejemplo podría incluirse en el plano una nota como la siguiente.

> Todas las cotas se expresan en pulgadas. El ancho, la longitud y los radios interiores de las esquinas verticales de la cavidad se aplican después del anodizado. Mantener 4X R0,175 ±0,005 en toda la altura del tramo recto de las paredes. Se excluyen el chaflán de entrada y la transición al fondo, acotados por separado.

Especifique las cotas finales correspondientes del inserto. Identifique por separado las superficies que deben enmascararse y la especificación de acabado aplicable. Determine el margen de mecanizado a partir del proceso de acabado acordado, ya que el espesor del recubrimiento por sí solo no permite conocer el cambio dimensional en cada superficie.

Para la inspección de la primera pieza, acuerde con el proveedor cómo comprobará los perfiles de las esquinas a las alturas accesibles cerca de la abertura y del fondo. Medir el ancho entre las paredes rectas no permite detectar un exceso de material en una esquina. Una prueba de montaje satisfactoria con un solo inserto tampoco permite verificar la combinación de tolerancias más desfavorable.

## Qué incluir en la documentación del plano

El [servicio de fresado CNC de LZZ](https://www.lzz-cnc.com/capabilities/cnc-milling-service/) abarca el mecanizado de cavidades y elementos de montaje en carcasas y soportes a medida. En la página del servicio se indican los datos necesarios para evaluar el mecanizado, entre ellos la profundidad de la cavidad, los radios interiores, el acceso de la herramienta y las cotas que dependen del acabado.

Para una carcasa como la del ejemplo, incluya los siguientes elementos junto con el modelo y el plano.

- Una vista en planta que identifique todos los radios sujetos a control en las esquinas verticales de la cavidad y sus límites.
- Una sección del acoplamiento que muestre el perfil límite de la esquina del inserto y la holgura requerida.
- Una sección vertical que muestre la profundidad de la cavidad, el chaflán de entrada, la transición al fondo y la superficie de asiento.
- Notas separadas para las aristas en contacto con las manos, el desbarbado general y las superficies donde se limita la retirada de material.
- Las cotas exigidas después del acabado, los detalles del enmascarado y los puntos de inspección acordados.

Antes de aprobar el plano para fabricación, compruebe el radio interior máximo frente a la esquina de la pieza de acoplamiento que conserve más material. Indique después al proveedor el radio mínimo admisible de la cavidad junto con su profundidad máxima. Pídale que confirme que la fresa y el portaherramientas propuestos permiten mecanizar toda la altura de la pared y que es posible verificar si el perfil acabado de la esquina cumple los límites especificados.
