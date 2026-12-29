El peso y el coste adicionales del cobre se justifican cuando al calor le cuesta propagarse por el metal, sobre todo por la base. Si el disipador de aluminio mantiene el componente dentro del límite de temperatura en servicio, queda más margen de peso y de presupuesto para el resto del conjunto.

Si toda la base y las aletas están casi igual de calientes, el problema puede estar en otra parte. Es posible que el metal ya distribuya bien el calor y que el aire circundante disipe muy poco. En ese caso, pasar al cobre apenas cambiaría la temperatura del componente.

Para comparar un disipador de cobre con uno de aluminio, siga el recorrido del calor desde el componente hasta el aire.

- ¿Qué parte del aumento de temperatura se debe a la resistencia a la propagación del calor en la base?
- ¿Qué parte de la resistencia térmica se debe al contacto entre la fuente de calor y la base?
- ¿Con qué eficacia evacúa el calor el aire circundante?

Los valores de conductividad ayudan a responder a la primera pregunta. Las otras dos determinan en qué medida influye esa respuesta en el rendimiento del conjunto una vez montado.

## ¿En cuánto supera la conductividad térmica del cobre a la del aluminio?

A 68 °F (20 °C), la conductividad térmica del cobre C11000 es de aproximadamente **391 W/(m·K)**, frente a **167 W/(m·K)** para el aluminio 6061-T6, según los datos publicados que se citan a continuación. En esta comparación concreta, la conductividad térmica del cobre es unas 2,34 veces la del aluminio.

La diferencia de peso es aún mayor. Si ambas piezas terminadas contienen el mismo volumen de metal, la de cobre pesa aproximadamente 3,3 veces lo que pesa la de aluminio.

| Propiedad a 68 °F (20 °C) | Cobre C11000 | Aluminio 6061-T6 |
|---|---:|---:|
| Conductividad térmica | Aproximadamente 391 W/(m·K) | 167 W/(m·K) |
| Densidad | 0,322 lb/in³ | 0,098 lb/in³ |
| Conductividad relativa | 2,34 | 1,00 |
| Peso relativo a igual volumen | 3,29 | 1,00 |

La [ficha del cobre C11000 de la Copper Development Association](https://alloys.copper.org/alloy/C11000) expresa la conductividad térmica en unidades del sistema estadounidense. La tabla convierte el valor de 226 Btu/(h·ft·°F) a unidades del SI. La [ficha técnica del aluminio 6061 de Kaiser Aluminum, página 13](https://online.kaiseraluminum.com/depot/PublicProductInformation/Document/1011/Kaiser_Aluminum_Soft_Alloy_Tube.pdf#page=13) aporta los valores del aluminio para el estado de tratamiento especificado.

Son valores de referencia para los materiales indicados. El documento de Kaiser se refiere a tubos y tuberías. Si el disipador se mecaniza a partir de una placa o una barra, confirme qué especificación de material y qué valores de las propiedades corresponden a ese formato de suministro.

Esta distinción importa cuando en el plano solo figura «aluminio» o «cobre». La conductividad puede variar según la aleación y el estado de tratamiento. Por ejemplo, una comparación basada en aluminio puro puede dar una estimación engañosa para una pieza que finalmente se mecanice en 6061-T6.

La relación entre las conductividades también tiene un significado físico concreto. Para un tramo de metal de sección uniforme en el que el calor fluye en una sola dirección, la resistencia térmica se puede estimar mediante la expresión

**R = L / (k × A)**

donde *L* es la distancia que recorre el calor en metros, *k* es la conductividad térmica en W/(m·K) y *A* es el área de la sección transversal en metros cuadrados.

A igualdad de dimensiones, la resistencia térmica por conducción del tramo de cobre de este ejemplo equivale aproximadamente al 43 % de la del tramo de aluminio. Esta relación solo se aplica al tramo considerado. Por sí sola, no permite determinar cuánto bajará la temperatura con el disipador ya montado.

## ¿Dónde se produce el aumento de temperatura?

Piense en un componente montado sobre un disipador mecanizado con un material de interfaz térmica entre ambos. El calor atraviesa la capa de contacto, recorre el espesor del metal, se distribuye lateralmente y, por último, se disipa por las superficies expuestas.

Cada etapa puede limitar el rendimiento. El cambio de material resulta más útil cuando mejora una etapa responsable de buena parte del aumento de temperatura.

### Distribución del calor en la base

Una fuente de calor pequeña situada cerca del centro de una base ancha plantea una dificultad específica. El calor debe propagarse lateralmente para llegar a las superficies de disipación más alejadas de la fuente.

La temperatura justo encima de la fuente puede ser considerablemente mayor que cerca de los bordes. En esas condiciones, una base de mayor conductividad térmica puede ayudar a distribuir el calor por toda la superficie disponible.

El tamaño de la fuente influye mucho en esta decisión. En su análisis de la [resistencia a la propagación lateral del calor en los disipadores](https://www.electronics-cooling.com/1998/01/calculating-spreading-resistance-in-heat-sinks/), Seri Lee muestra que, si se mantienen las demás condiciones, cuanto menor es el área de la fuente, mayor es la distancia que debe recorrer el calor en sentido lateral.

Conviene estudiar más a fondo la opción del cobre cuando coinciden varias de las siguientes condiciones.

- La fuente de calor ocupa una pequeña fracción de la base.
- El espesor admisible de la base es limitado.
- Las superficies de disipación se extienden mucho más allá del área que ocupa la fuente.
- Al repetir las mediciones en la base, se observa de forma sistemática una diferencia de temperatura entre la zona próxima a la fuente y las zonas más alejadas.

El caso de una fuente de calor amplia que cubre casi toda la base es distinto. El calor tiene que recorrer menos distancia en sentido lateral, por lo que el aluminio puede distribuirlo de forma adecuada con un peso considerablemente menor.

La posición de la fuente también importa. Si el componente está descentrado, cambian las trayectorias que puede seguir el calor a través del metal. Un ensayo con un calentador centrado puede no ser representativo de un conjunto de serie en el que el componente esté cerca de un borde.

### Contacto entre el componente y el disipador

La interfaz de montaje puede consumir parte del margen térmico antes de que el calor llegue al metal, tanto si se utiliza cobre como si se utiliza aluminio.

Una vez montado el conjunto, la resistencia térmica de la interfaz depende del área de contacto, del estado de las superficies, de la presión de montaje y del tipo y espesor del material de interfaz. El modelo de resistencia térmica del artículo [Cómo seleccionar un disipador de calor](https://www.electronics-cooling.com/1995/06/how-to-select-a-heat-sink/) analiza estos factores.

Suponga que la carcasa del componente está caliente, mientras que la base se mantiene relativamente fría justo al lado de la zona de montaje. En ese caso, conviene comprobar la interfaz antes de especificar el cobre.

Revise si las dos superficies hacen contacto según lo previsto. Compruebe el espesor del material de interfaz una vez instalado, el procedimiento de montaje y cualquier recubrimiento presente en la zona de contacto. Si la almohadilla térmica se comprime en distinta medida en dos muestras, el resultado puede variar aunque ambas utilicen almohadillas con la misma especificación nominal.

La temperatura medida junto al componente es solo un indicio. El sensor puede estar a cierta distancia de la superficie real de contacto. Para cuantificar la resistencia térmica de la interfaz, el método de medición debe tener en cuenta la ubicación de los sensores y el flujo de calor que atraviesa esa interfaz.

### Transferencia de calor del metal al aire

Una vez que el calor llega a las superficies expuestas, el aire circundante debe evacuarlo.

Si gran parte de la base y de las aletas ya está a una temperatura elevada y bastante uniforme, mejorar la evacuación del calor puede beneficiar más al conjunto que aumentar la conductividad del metal. Compruebe las condiciones reales del aire que entra en el disipador y si circula por la zona de refrigeración prevista.

Esto es especialmente importante al comparar una muestra en un banco de ensayo con una pieza instalada. El mismo disipador puede estar expuesto a distintas temperaturas de entrada y caudales de aire en un banco abierto y en el interior de una carcasa cerrada.

El cobre también puede mejorar la conducción a lo largo de una aleta cuando existe un gradiente de temperatura importante entre la raíz y el extremo de la aleta. La utilidad de esa mejora depende de la geometría y de las condiciones de refrigeración. Un único valor de conductividad no basta para determinar con qué eficacia disipará el calor toda la superficie expuesta.

## Ejemplo de cálculo para comparar dos materiales en un disipador mecanizado

**Ejemplo hipotético.** Las dimensiones y los límites de peso que se indican a continuación ilustran cómo hacer una selección preliminar del material. Los valores son supuestos de diseño y el ejemplo no incluye mediciones del rendimiento térmico.

Considere un disipador mecanizado con una base de 3 × 3 in, una fuente de calor centrada de 0,5 × 0,5 in y un volumen de metal de 4,0 in³ en la pieza terminada, incluidos los elementos de disipación. El espacio disponible para el montaje es fijo. El límite de peso inicial para el disipador por sí solo es de 1,5 lb.

El comprador quiere decidir si conviene someter a evaluación térmica una muestra de aluminio, una de cobre o ambas.

### Paso 1. Compare el área que ocupa la fuente con la de la base

La fuente ocupa 0,25 in² de una base de 9 in².

**Porcentaje de la base que ocupa la fuente = 0,25 ÷ 9 × 100 = 2,8 %**

Como la fuente ocupa tan poco espacio, el calor debe recorrer una distancia considerable para llegar a las zonas periféricas de la base. Por eso conviene estudiar la resistencia a la propagación lateral del calor.

El porcentaje sirve de referencia para la selección preliminar. No existe un umbral universal de cobertura de la base a partir del cual sea necesario utilizar cobre. El espesor de la base, la posición de la fuente y la forma en que se disipa el calor por las superficies también influyen en el resultado.

### Paso 2. Calcule el peso de la pieza terminada

Utilice el volumen neto de metal que indica el modelo CAD de la pieza terminada. Si multiplicara las dimensiones exteriores máximas de la pieza, contaría los huecos entre los elementos de disipación como si fueran de metal macizo.

| Cálculo | Aluminio 6061-T6 | Cobre C11000 |
|---|---:|---:|
| Volumen de metal en la pieza terminada | 4,0 in³ | 4,0 in³ |
| Densidad utilizada | 0,098 lb/in³ | 0,322 lb/in³ |
| Peso calculado de la pieza | 0,392 lb | 1,288 lb |
| Margen restante hasta el límite de 1,5 lb | 1,108 lb | 0,212 lb |

Ambas opciones cumplen el límite de peso supuesto. El uso de cobre añade 0,896 lb, unas 14,3 oz, al peso de este componente.

En esta fase sigue siendo razonable considerar un prototipo de cobre. El reducido tamaño de la fuente justifica estudiar la propagación lateral del calor y ambos materiales cumplen el límite de peso.

La siguiente decisión depende de la distribución de temperaturas en la muestra de aluminio y del margen que quede respecto al límite de temperatura de funcionamiento.

### Paso 3. Modifique una sola restricción

Reduzca ahora el peso máximo permitido del disipador a 1,0 lb y mantenga sin cambios la geometría y todos los demás supuestos.

El diseño de aluminio sigue cumpliendo el requisito. El de cobre supera el límite en 0,288 lb. El comprador puede descartar la opción de cobre con esa misma geometría antes de incurrir en el coste de un ensayo térmico comparativo.

Se podría rediseñar la pieza de cobre para utilizar menos material, pero eso modificaría las trayectorias de conducción del calor y podría cambiar la superficie de disipación disponible. Haría falta una comparación independiente.

Este ejemplo también ilustra por qué las comparaciones a igual volumen y a igual peso responden a preguntas distintas. Mantener el volumen constante ayuda a aislar el efecto del material. Mantener el peso constante permite evaluar qué se puede conseguir con cada material dentro de una restricción mecánica.

## Cómo comparar muestras de cobre y de aluminio en condiciones equivalentes

Un informe de ensayo útil permite determinar si el cambio de material reduce la temperatura que se utiliza como criterio de aceptación. Una imagen térmica en la que la superficie exterior parece estar más fría no basta para responder a esa pregunta.

Comience por los requisitos de funcionamiento. Determine qué temperatura del componente se debe controlar, su valor máximo admisible, la carga térmica prevista y las condiciones aplicables al aire de entrada.

Para aislar el efecto de la conductividad térmica del material, mantenga las siguientes condiciones iguales en ambos ensayos.

| Aspecto del ensayo | Parámetros que deben mantenerse constantes o registrarse |
|---|---|
| Fuente de calor | Carga térmica aplicada, área que ocupa la fuente, posición y ciclo de trabajo |
| Disipador de calor | Geometría final, espesor de la base y orientación |
| Interfaz de montaje | Material de interfaz, espesor una vez instalado, área de contacto y procedimiento de sujeción |
| Condiciones de refrigeración | Temperatura del aire de entrada, configuración del flujo de aire y obstáculos del entorno que restringen la circulación |
| Medición de temperatura | Tipo de sensor, método de fijación y puntos de medición equivalentes |
| Duración del ensayo | Mismo criterio de estabilización o, en régimen transitorio, la misma evolución temporal de las condiciones de funcionamiento |

Registre la temperatura en el punto de control del componente, en la base del disipador cerca de la fuente y en varios puntos seleccionados de la base más alejados de la fuente. Incluya la temperatura del aire de entrada en cada ensayo.

Para comparar los resultados en régimen estacionario, calcule el aumento de temperatura del componente respecto al aire de entrada.

**Aumento de temperatura = temperatura del componente − temperatura del aire de entrada**

Si se conoce el flujo de calor que recorre el trayecto evaluado, al dividir el aumento de temperatura correspondiente entre ese flujo se obtiene una resistencia térmica efectiva en °C/W.

Utilice los mismos puntos de referencia para las mediciones en ambas muestras. Una medición de la carcasa al aire y otra de la base al aire abarcan tramos distintos del recorrido del calor.

Repita el montaje para comprobar si el resultado se mantiene pese a las variaciones normales del proceso. Si la diferencia observada entre los dos materiales es comparable a la dispersión de los resultados entre montajes sucesivos, el ensayo ofrece poca justificación para pagar el sobrecoste del cobre.

Las mediciones de superficie también requieren cuidado. El cobre y el aluminio sin recubrimiento, así como las superficies recubiertas, pueden mostrar temperaturas aparentes distintas en una imagen infrarroja. Utilice un método de medición adecuado para cada superficie y compruebe que las lecturas de los puntos equivalentes sean comparables.

## ¿Cuándo se justifica el coste adicional del cobre?

La elección del cobre se justifica especialmente cuando resulta difícil cumplir el requisito térmico con aluminio y hay pruebas de que la resistencia térmica del metal explica una parte importante del aumento de temperatura.

Utilice los resultados de los ensayos de las muestras para decidir qué costes conviene comparar.

| Resultado observado | Decisión sobre el material |
|---|---|
| El aluminio cumple el límite de temperatura con el margen exigido | Mantenga el aluminio si también cumple los requisitos mecánicos y de coste. |
| La base de aluminio presenta un gradiente de temperatura pronunciado y se supera el límite térmico | Evalúe el cobre en las mismas condiciones y compruebe si la mejora basta para cumplir el límite. |
| En ambas muestras se observa una caída de temperatura considerable a través de la interfaz de montaje | Investigue la interfaz antes de atribuir el problema al material de la base. |
| Ambas muestras distribuyen bien el calor, pero superan el límite de temperatura | Revise las condiciones en las que se evacúa el calor de las superficies expuestas. |
| El cobre cumple el límite térmico, pero supera el peso permitido | Descarte la geometría actual de la pieza de cobre y vuelva a evaluar las opciones de diseño disponibles. |

Compare ofertas que se basen en la misma revisión del plano y coincidan en las características de la pieza terminada, la cantidad y los requisitos de inspección. La relación entre las densidades no basta para predecir la diferencia de precio. El material de partida, el volumen de material que se debe retirar, las operaciones de mecanizado y los requisitos de acabado influyen en el precio ofertado por pieza.

Para una pieza a medida destinada a la transferencia de calor, la [página de LZZ Precision sobre mecanizado de cobre y latón](https://www.lzz-cnc.com/capabilities/copper-brass-cnc-parts/) señala que conviene definir la aleación, las superficies de contacto y los requisitos de los ensayos funcionales. Esta distinción ayuda a separar lo que puede especificarse en un plano de mecanizado de lo que debe demostrarse mediante un ensayo térmico del conjunto montado.

Antes de aprobar la especificación del material, revise junto con el plano vigente el área que ocupa la fuente de calor, el límite de peso de la pieza terminada y el criterio de aceptación de la temperatura. Si el aluminio ya cumple los requisitos en condiciones representativas, conserve la opción más ligera. Si la base presenta un problema importante de distribución lateral del calor y el cobre cumple el límite de peso, compare muestras en condiciones equivalentes y tome la decisión final en función del aumento de temperatura registrado en el componente y del precio real ofertado.
