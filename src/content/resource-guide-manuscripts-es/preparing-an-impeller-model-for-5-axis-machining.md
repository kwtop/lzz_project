# Cómo preparar el modelo de un impulsor para mecanizarlo en cinco ejes

## Respuesta rápida

La punta de la fresa puede alcanzar la raíz del álabe aunque el portaherramientas tropiece con el álabe vecino. Antes de elegir el mecanizado simultáneo en cinco ejes para el impulsor, seguimos el recorrido de todo el conjunto de corte por el tramo más estrecho. La fresa y el portaherramientas tienen que pasar sin tocar el bruto ni el útil de sujeción, tanto al entrar como al salir. Para la inspección, el agujero y el asiento que posicionan el rotor proporcionan referencias repetibles. Si el plano lo exige, se añade una referencia angular. Las secciones de espesor y las zonas de perfil de la pieza acabada se miden en ese mismo montaje. Si la cubierta oculta una superficie que hay que mecanizar o medir, acuerda el proceso y la fase de inspección antes de comprar el material.

## ¿Pasan la fresa y el portaherramientas hasta la raíz del álabe?

En CAD, la punta de la fresa puede llegar a la raíz mientras el portaherramientas roza el álabe siguiente. Para estudiar el mecanizado simultáneo en cinco ejes de un impulsor, colocamos en el modelo la parte cortante de la fresa, su vástago, el portaherramientas, la pieza en bruto y la sujeción que se usarán en taller. Comprobamos si hay espacio durante la entrada, el corte y la retirada. Una captura desde un solo ángulo no demuestra que la herramienta pueda llegar a la raíz del álabe. En nuestra [revisión de mecanizado en cinco ejes](https://www.lzz-cnc.com/capabilities/5-axis-cnc-machining/) comprobamos el recorrido de la máquina, las herramientas y la sujeción durante todo el movimiento que exige la pieza.

La raíz más profunda es un buen punto para empezar a comprobar el paso de la fresa por el impulsor. Un álabe intermedio más corto puede estrechar la zona superior del canal, y una cubierta parcial puede impedir el giro de la herramienta aunque sobre espacio en la salida. Necesitamos secciones de la entrada, la salida, las transiciones con el cubo y los puntos estrechos, con los perfiles y las formas de borde que deben conservarse bien marcados. Si el único recorrido libre exige otra orientación, el taller debe mostrar cómo posicionará y apoyará el rotor en ese montaje.

El diámetro de la fresa por sí solo no basta para saber si se puede usar. También revisamos la longitud de la parte estriada de la fresa, el voladizo, el tamaño del portaherramientas y el ángulo necesario a lo largo de la raíz. Una herramienta larga o un álabe delgado pueden flexionarse. Incluso cuando la trayectoria evita las colisiones, el taller puede necesitar una pasada de prueba para ver cómo sale la superficie de la máquina. Si para ganar espacio hay que cambiar el radio de unión de la raíz, el responsable del diseño comprueba los efectos sobre la resistencia, el flujo y la inspección antes de aprobar la nueva geometría.

Un palpador o un escáner necesita su propio acceso. Si la cubierta se monta después y hay controles antes y después del cierre, identifica en los documentos del plano qué superficies deben medirse en cada etapa. Añade cómo se revisarán los bordes y cómo se comprobará que el canal quede sin residuos antes del montaje. Si una superficie que requiere inspección queda fuera de alcance, acuerda otro método o deja ese control pendiente. La trayectoria de mecanizado solo describe el recorrido de la herramienta.

En un [estudio sobre trayectorias de herramienta para impulsores centrífugos](https://prl.ie.nthu.edu.tw/wp-content/uploads/2019/07/30_An-integrated-framework-of-Tool-Path-Planning-in-5-Axis-Machining-of-Centrifugal-Impeller-with-Split-Blades.pdf), los autores dividieron el cubo y los canales en zonas de mecanizado, cambiaron la orientación de la fresa para evitar colisiones y fabricaron un impulsor de prueba de baquelita en una Haas VF6TR. En el artículo, los «split blades» son álabes secundarios más cortos situados entre los álabes completos. El rotor del ejemplo no está fabricado por secciones. El estudio ilustra cómo comprobar una trayectoria. La precisión que pueda alcanzar el taller para tu metal, tus herramientas o tu plano debe evaluarse por separado.

## ¿Cómo se miden el espesor y el perfil de los álabes?

Junto a cada tolerancia de espesor de álabe, indica en el plan de inspección el número de álabe, la posición de la sección y la dirección de medida. A una altura dada, quizá necesites una lectura cerca del borde de ataque, otra en el centro y una en el borde de salida. El espesor medido perpendicularmente a la superficie local puede diferir de la distancia medida en un plano de sección fijo. El modelo y el plano deben indicar qué medida se requiere y en qué puntos se evalúan el borde delgado y su transición.

Al especificar el perfil superficial, incluye la norma aplicable, las referencias geométricas y las zonas que se deben comprobar en cada álabe. Nuestra [guía de planos e inspección para mecanizado CNC](https://www.lzz-cnc.com/resources/technical-guides/critical-features-cnc-drawing/) vincula el método de medición con el elemento que se controla y la forma de posicionar la pieza. Para comprobar el perfil de un impulsor, un escaneado que capte bien la cara ancha del álabe puede no servir para medir la textura o comprobar un borde delgado. En cada zona, quien inspecciona debe comparar el acceso, la repetibilidad y la incertidumbre de la medición con la tolerancia del plano.

En un escaneado, el informe debe mostrar dónde se tomaron los puntos y cómo se alinearon. Si el plano parte de las referencias del cubo, un ajuste matemático global de la nube de puntos de los álabes no sirve para decidir la aceptación. Si apenas se alcanza a ver la raíz o un borde fino, indica en el informe qué zona quedó sin medir. El responsable del diseño y el inspector pueden entonces decidir si necesitan una medición antes del cierre, un método distinto o un cambio de diseño que permita cubrirla.

En lugar de anotar «coincide con el CAD», registra cada valor con el identificador del álabe, la sección, el método y el estado del acabado. Otro inspector podrá así repetir la comprobación. En la punta o bajo una cubierta, indica en el plan qué puntos o trayectoria representan el perfil acabado y en qué condición de montaje se comprueba la holgura. Si se admite un retoque local en un borde, el plano debe fijar sus límites o los criterios sobre defectos antes de aceptar el resultado.

## ¿Cómo se sitúan los álabes respecto al agujero y el asiento del cubo?

Usa las superficies que posicionan el rotor en el equipo. Si va ajustado sobre un eje, el agujero suele servir de referencia radial. Un hombro o asiento fija la posición axial y, si hace falta, una chaveta u otro elemento define la orientación angular. En el plano de ese montaje se indican el ajuste, los diámetros, las condiciones seguras de instalación y el orden de las referencias. A partir de ellas se definen el perfil de los álabes, su posición axial y el contorno exterior que ocupan.

En la inspección se siguen las referencias del plano aunque en la fresadora haya sido más cómodo sujetar la pieza por otras superficies. Alinear el escaneado tomando solo los álabes puede ocultar que el agujero está desplazado o que la cara de asiento queda inclinada. Esa alineación aporta poco para comprobar la posición de los álabes respecto al agujero del impulsor. En el plan de sujeción para mecanizado simultáneo en cinco ejes indicamos cómo trasladamos las referencias del cubo de una operación a otra, incluida la forma de recuperarlas después de desbastar las zonas de material destinadas a la sujeción provisional. El informe de perfil final identifica el montaje de inspección para distinguir una desviación real de un problema de alineación.

Al especificar el ajuste del agujero del cubo, indica a lo largo de qué tramo lo posiciona el eje. Una lectura en la boca puede no detectar una zona estrecha más adentro. Nuestra [guía sobre ajustes y descentramiento en piezas torneadas](https://www.lzz-cnc.com/resources/technical-guides/how-to-specify-fits-and-runout-on-turned-parts/) recomienda comprobar toda la longitud de ajuste en la condición acabada. Si el plano también limita el descentramiento, cumplir la cota del diámetro no basta. El inspector debe medir la superficie controlada respecto al eje de referencia indicado.

Que el agujero entre sobre el eje solo resuelve una parte del montaje. El asiento tiene que situar el rotor en la posición axial correcta respecto a la carcasa. Las puntas de los álabes deben respetar las holguras radial y axial del plano de conjunto. Acuerda qué se comprueba en el banco y qué requiere la pieza montada en el equipo. Si la temperatura de funcionamiento altera el ajuste o la holgura, el responsable del diseño fija los requisitos para ese rango. Una prueba a temperatura ambiente solo cubre la condición ensayada.

Tras el tratamiento hay que poder acceder otra vez a las referencias funcionales. Si el agujero o el asiento se recubre, se enmascara o se somete a una corrección autorizada, pide que el informe recoja la cota final y su relación con los demás elementos antes de usar esas referencias para aceptar la posición de los álabes. Las mediciones justo después del corte ayudan a localizar cuándo se produjo una desviación. La aceptación se basa en el estado final exigido. Para una prueba de funcionamiento se usan las referencias del eje y de la carcasa indicadas para ese ensayo.

## ¿Qué aleación y estado del material conviene indicar en el plano?

El responsable del diseño elige el material en bruto en función del fluido y los productos de limpieza, la temperatura, la velocidad, la carga, el desgaste, la corrosión y el acabado requerido. La facilidad de mecanizado es solo uno de los factores. Compara datos del formato y del estado reales a las temperaturas de interés. En equipos a presión o giratorios, los requisitos los fijan el plano del equipo y la norma aplicable. Una ficha de barras no da la capacidad nominal del rotor acabado ni del conjunto. Cualquier ensayo de validación funcional corresponde al responsable de ingeniería o al centro de ensayos designado.

La [ficha de TIMETAL 6-4](https://www.timet.com/documents/datasheets/alpha-and-beta-alloys/timetal-6-4.pdf) distingue el Ti-6Al-4V de grado 5 de sus variantes ELI y con rutenio. Indica los datos de tracción según el formato de suministro y el estado. El [boletín de Special Metals sobre INCONEL alloy 718](https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-718.pdf) distingue la chapa laminada en frío de la chapa laminada en frío y envejecida. Los valores son típicos y no constituyen límites de especificación. Si comparas impulsores de titanio e Inconel, evita aplicar un valor de chapa a un bruto de otro formato o estado. Si estudias mecanizar el impulsor en acero inoxidable, indica el grado, el formato y el estado antes de comparar la resistencia al medio y las propiedades mecánicas necesarias.

Una vez que eliges el material, comprobamos qué supone para el trabajo en máquina. Cambiar la aleación o el tratamiento térmico puede alterar los tiempos de corte, qué herramienta llega a la raíz y cómo se apoyan los álabes delgados o una superficie de apoyo ya acabada. Si el tratamiento puede deformar la pieza, acuerda cuándo se terminan y miden el cubo y los álabes. El pedido debe indicar la documentación del material y cómo se conservará la relación entre la colada o el lote, el formato y el identificador del rotor, también durante las operaciones subcontratadas.

Un bruto de sustitución puede servir para una prueba puramente geométrica si representa las superficies o cotas que quieres comprobar. La prueba no permite anticipar cómo se comportarán en servicio la aleación, el tratamiento o el acabado especificados. Si se propone cambiar el material después de la prueba, el responsable del diseño debe comparar la documentación del material con el plan de ensayos e indicar qué comprobaciones se repiten. La autorización de producción debe recoger el grado y el estado exactos que se aprobaron.

## ¿Cómo cambian el pulido y el recubrimiento el canal acabado?

Los límites que determinan el ajuste y el flujo, incluida la especificación de acabado superficial del impulsor, se aplican a las superficies acabadas. El pulido quita material y puede adelgazar un borde de salida o redondear un perfil que querías conservar. Si se deposita recubrimiento sobre paredes opuestas del canal, el hueco se estrecha allí donde la capa crece hacia el paso. La compensación dimensional para el recubrimiento debe contar las dos paredes. Nuestra [lista de material y acabado](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/) explica cómo revisar la sobremedida y la cobertura según el proceso y las cotas finales de cada zona. El mismo espesor nominal no tiene por qué ser representativo de todas las superficies.

**Ejemplo hipotético.** Antes de recubrir, un canal tiene 3.20 mm de anchura en una sección. Si en cada pared se forma una capa uniforme de 0.04 mm que crece directamente hacia el hueco, la anchura restante en esa sección será 3.20 mm − (2 × 0.04 mm) = 3.12 mm. En la pieza real, comprueba la preparación superficial, la cobertura dentro del canal y la dirección de medición. No des por hecho que las capas crecerán por igual en ambas paredes.

| Elemento | Qué indicar en el plano de acabado |
| --- | --- |
| Bordes de ataque y de salida | Perfil y espesor finales, tratamiento permitido en los bordes y extensión de la zona tratada |
| Raíz y transición | Textura superficial o acabado exigido, límites del contorno y acceso para inspección |
| Punta, cubierta o canal | Holgura o anchura en la sección indicada, con los límites del recubrimiento y del enmascarado |
| Agujero y asiento del cubo | Zonas protegidas y controles finales de ajuste y posición |
| Zonas de corrección del equilibrado | Ubicación y límites según plano o procedimiento, reposición del acabado y nueva inspección cuando se requieran |

Quien aplica el acabado necesita saber dónde termina el enmascarado. Una indicación como «enmascarar el agujero» deja sin definir el chaflán de entrada y el asiento. Marca en el plano las superficies protegidas y los límites de la transición. Si el recubrimiento forma un escalón sobre el hombro de asiento, puede perderse el ajuste de la superficie recién mecanizada. Señala hasta dónde puede entrar el pulido en la transición controlada de la raíz. Una nota de aspecto no dice cuánto material puede retirarse del perfil.

Para cada perfil o espesor que pueda cambiar con el acabado, distingue en el plan de inspección entre la lectura en proceso y la que se usará para aceptar la pieza. Si el plano o la norma citada exige equilibrado, acuerda la configuración del rotor y las zonas de corrección permitidas antes del acabado. El informe final debe recoger cualquier reposición de acabado indicada y las nuevas mediciones de las superficies afectadas por la corrección. Las lecturas previas no cubren esas superficies después de corregirlas.

## ¿Conviene mecanizar el impulsor entero, por secciones o a partir de una pieza fundida?

Para un impulsor abierto, empezamos comprobando el acceso desde la cara abierta. Si la herramienta cabe en el canal con un ángulo fijo, se puede mecanizar por posiciones indexadas. Las curvas que obligan a cambiar la orientación de la fresa durante el corte para librar el álabe vecino o el cubo pueden justificar el mecanizado simultáneo en cinco ejes. En ese caso, el conjunto de herramienta y la sujeción aún deben caber en el montaje real. Si hace falta una segunda operación, el taller debe trasladar las referencias funcionales.

Una cubierta parcial o completa cambia las condiciones de acceso. Esta es la diferencia principal entre mecanizar un impulsor abierto y uno cerrado. Si la fresa y el portaherramientas pasan por la entrada o la salida y se pueden verificar las superficies terminadas, vale la pena estudiar una pieza enteriza. Si una zona necesaria queda fuera de alcance por ambos extremos, más ejes no garantizan que la herramienta llegue. Antes de comprometerte con un bruto, compara un diseño previsto para fabricar en secciones o con cubierta separada, una pieza de fundición cualificada próxima a la forma final que se acabará por mecanizado, u otro proceso aprobado.

Un diseño por secciones deja mecanizar y medir algunas superficies antes del cierre. Después deben comprobarse las uniones y el rotor terminado. Para una pieza fundida con macho, prevé la posición del macho, las cotas de pared y de canal, el material, el sobrematerial de acabado y la integridad de la fundición. Al comparar un impulsor mecanizado con uno fundido, un prototipo enterizo mecanizado puede verificar las dimensiones de acoplamiento a las que se tiene acceso. Ese prototipo no valida las propiedades ni las superficies internas de una pieza fundida posterior. El responsable de ingeniería decide en qué casos la pieza de prueba debe seguir el proceso de producción.

Envíanos el modelo y el plano completos, con el estado del material, los límites finales y lo que necesitas inspeccionar antes o después del montaje. Marca las superficies que debemos dejar intactas. Revisaremos dónde podemos mecanizar y medir, y señalaremos lo que queda por resolver antes de que compres el material. Si un proceso distinto exige modificar el rotor, publica juntos la revisión del modelo, el plano y el plan de inspección.

## Preguntas frecuentes

### ¿Qué envío para comprobar el acceso de la fresa a la raíz del impulsor?

Envía el modelo de todo el rotor y las restricciones del bruto y de la sujeción. Una sección de la raíz deja fuera parte de lo que condiciona el acceso. Necesitamos ver los álabes vecinos, los salientes, las cubiertas y las superficies protegidas para comprobar el paso de la fresa y del portaherramientas al entrar y salir. Indica qué superficies de la raíz deben medirse al final para que podamos revisar el acceso de inspección.

### ¿Se pueden comprobar el perfil y el espesor de los álabes mediante un escaneado?

Sí, cuando el escáner alcanza las superficies requeridas y tanto la resolución como la incertidumbre sirven para los límites especificados. Alinea la comparación con las referencias del plano. Para el espesor, usa las secciones y direcciones indicadas para cada álabe. Pide que el inspector documente la cobertura y las zonas que no pudo medir, aplique otro método donde se requiera e indique el estado del acabado en que hizo la medición.

### ¿Cómo elijo entre titanio, acero inoxidable e Inconel?

Elige el grado, el formato y el estado exactos que cumplan los requisitos de servicio del rotor. Revisa los datos para el fluido, la temperatura, la velocidad y la carga reales y para las condiciones de corrosión o desgaste previstas por ingeniería. Aplica las tablas del fabricante de material solo al formato y al tratamiento que describen. Confirma antes de mecanizar el material exigido, la documentación del lote y las validaciones necesarias.

### ¿Hay que indicar por separado el pulido o el recubrimiento en el plano?

Sí, allí donde el tratamiento modifica una superficie controlada. Marca las zonas de acabado y sus límites. Indica qué requisitos de espesor de álabe, perfil, holgura y ajuste se aplicarán después. Añade las secciones de medición y las zonas que deben enmascararse. Un requisito de textura no indica cuánto material puede retirarse de un borde de salida.

### ¿Se puede mecanizar un impulsor completamente cerrado en una sola pieza?

Sí, siempre que la herramienta alcance todas las superficies que hay que cortar y el taller pueda verificarlas en su estado final. Empieza por comprobar la entrada y la salida con la fresa y el portaherramientas reales. Si un canal impide el mecanizado o la inspección, compara un diseño por secciones con una opción de fundición y mecanizado de acabado. Indica qué debe comprobarse después de unir las secciones o de fundir la pieza.

## Fuentes

- [LZZ CNC: Mecanizado CNC de 5 ejes](https://www.lzz-cnc.com/capabilities/5-axis-cnc-machining/)
- [National Tsing Hua University PRL: planificación de trayectorias en mecanizado de 5 ejes de un impulsor centrífugo con álabes secundarios](https://prl.ie.nthu.edu.tw/wp-content/uploads/2019/07/30_An-integrated-framework-of-Tool-Path-Planning-in-5-Axis-Machining-of-Centrifugal-Impeller-with-Split-Blades.pdf)
- [LZZ CNC: Cotas críticas en un plano CNC](https://www.lzz-cnc.com/resources/technical-guides/critical-features-cnc-drawing/)
- [LZZ CNC: Ajustes y descentramiento en piezas torneadas](https://www.lzz-cnc.com/resources/technical-guides/how-to-specify-fits-and-runout-on-turned-parts/)
- [TIMET: Ficha de TIMETAL 6-4](https://www.timet.com/documents/datasheets/alpha-and-beta-alloys/timetal-6-4.pdf)
- [Special Metals: Boletín técnico de INCONEL alloy 718](https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-718.pdf)
- [LZZ CNC: Lista de material y acabado](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/)
