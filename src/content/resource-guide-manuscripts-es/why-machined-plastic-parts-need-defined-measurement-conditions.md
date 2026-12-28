# Tolerancias de mecanizado de plásticos en guías, agujeros y ajustes a presión

## ¿Por qué cambió la medida de la pieza de plástico al recibirla?

Una guía puede cumplir las tolerancias mientras está sujeta al útil de inspección y atascarse en el carril en cuanto se suelta. Antes de volver a mecanizarla, compare cómo apoyó la guía cada equipo y dónde midió la holgura. Para que ambos apliquen las mismas tolerancias de mecanizado de plásticos, el plano debe indicar el estado del material, la temperatura, los apoyos y el método de medición. La norma ISO 1 fija en 20 °C la temperatura de referencia dimensional. Queda por decidir si se mide la guía de nailon seca o acondicionada y, si se comprueba tanto libre como montada, qué lectura determina la aceptación.

## ¿Qué temperatura y condiciones de humedad deben figurar en el plano?

La temperatura de referencia de la norma [ISO 1:2022](https://www.iso.org/standard/80702.html) se aplica a las cotas del plano. La nota sobre la temperatura de medición del plástico también debe indicar cómo proceder si se inspecciona la pieza a otra temperatura. Registre la temperatura de la pieza y acuerde cómo tener en cuenta la diferencia respecto a la referencia, tal como [explica el NIST para las mediciones dimensionales](https://emtoolbox.nist.gov/Faq/Faq.asp). Un termómetro de ambiente aporta poca información sobre la temperatura en el centro de un bloque grueso recién mecanizado o que acaba de llegar en un camión frío.

El POM, el PTFE, el nailon, el PE y el acrílico se comercializan en distintos grados. Antes de aprobar una sustitución, compruebe las cargas, el formato de suministro y el historial de procesado. [Mitsubishi Chemical Group](https://www.mcam.com/en/support/material-properties/dimensional-stability) explica cómo afectan el calor, la humedad y las tensiones internas a la estabilidad dimensional. Que dos fichas técnicas den valores parecidos dice poco sobre el comportamiento de cada material en una pared delgada.

En las [guías de nailon expuestas a la humedad](https://www.lzz-cnc.com/resources/technical-guides/nylon-machining-moisture-fits-and-stock/), precise en qué estado debe cumplirse la holgura exigida. Puede ser con el material seco tras verificar su humedad, tal como se recibe, tras acondicionarlo a una humedad determinada o después de una exposición definida en servicio. El estado de suministro por sí solo no garantiza que el material esté seco. La [guía de acondicionamiento de Ensinger](https://www.ensingerplastics.com/en/plastic-material-selection/dimensionally-stable) explica la influencia del material, la temperatura, la humedad y el tiempo de exposición. Especifique la duración o el criterio para determinar cuándo se alcanza el equilibrio. «Dejar toda la noche» impide reproducir el procedimiento en recepción.

Cuando la especificación de ensayo remita a [ASTM D618](https://store.astm.org/standards/d618), indique el procedimiento de acondicionamiento aplicable. Un ensayo en el fluido de trabajo a la temperatura de funcionamiento permite evaluar el comportamiento en servicio por separado. Anote en qué momento del ciclo se mide y quién realizará los ensayos de desgaste, estanqueidad o aislamiento eléctrico que correspondan.

### ¿Cuánto puede aumentar el diámetro de un agujero entre la inspección y la puesta en servicio?

Si la pieza puede dilatarse libremente y su temperatura es casi uniforme, estime la variación con ΔL ≈ α × L × ΔT. En esta expresión, L es la dimensión inicial, ΔT la variación de temperatura y α el coeficiente de dilatación lineal del grado de material en ese intervalo.

**Ejemplo.** Supongamos que α = 100 × 10⁻⁶ /°C. Para una cota de 100 mm y un aumento de 10 °C, la variación estimada es de 100 × 10⁻⁶ × 100 × 10 = 0,10 mm. Para 400 mm, pasa a ser de 0,40 mm. El coeficiente es hipotético. Utilice los datos del semielaborado en la dirección considerada, sobre todo en los grados reforzados.

Si el agujero y el eje se dilatan libremente, reste la variación del diámetro del eje a la del agujero para estimar el cambio de holgura diametral. En piezas concéntricas, la holgura radial varía la mitad. El cálculo omite la absorción de humedad, la fluencia, las tensiones residuales y los gradientes de temperatura. Un alojamiento metálico limita la dilatación de un casquillo montado a presión. Especifique el diámetro de inspección a la temperatura de referencia y compruebe directamente la holgura de funcionamiento en el conjunto en caliente.

## ¿Cómo debe apoyar la pieza el taller?

Un calibre tampón muy ajustado puede ensanchar un casquillo de pared fina. Las mordazas de un calibre de corredera pueden comprimirlo. Si se utiliza un calibre pasa/no pasa, acuerde el sentido de entrada y la fuerza permitida. Si además debe deslizarse por el casquillo un eje representativo, registre esa prueba por separado.

| Elemento | Datos del montaje que conviene registrar | Posible error |
| --- | --- | --- |
| Casquillo de pared fina | Apoyo, fuerza de contacto y posición de los planos de medición a lo largo del eje | El calibre deforma el agujero |
| Bloque ancho o cavidad abierta | Puntos de apoyo y sujeción permitida | La sujeción aplana una cara alabeada |
| Tira larga | Orientación, distancia entre apoyos y manipulación | La flecha altera las posiciones medidas de los agujeros |
| Superficie funcional delicada | Contacto permitido o método óptico adecuado | El palpador deja una marca o hunde la superficie |

En la [tira de plástico perforada de LZZ](https://www.lzz-cnc.com/machined-parts/gallery/precision-cnc-machining-for-complex-plastic-geometries-and-tight-tolerances/), todos los agujeros deben coincidir a la vez con los de la pieza de acoplamiento. Acote sus posiciones desde una referencia común en un extremo o en el centro. Distinga los agujeros de posicionamiento de los que solo dan paso a un tornillo. Si el último agujero no coincide con su pasador, compare la distancia entre apoyos antes de cambiar la posición del agujero en el plano.

### ¿Encaja una guía estándar en el carril existente?

La [guía RCG-CP de Elesa para cadenas de rodillos](https://www.elesa.com/en/elesab2bstorese/conveyor-components--roller-chain-guide-type-cp--rcg-cp) tiene una superficie de deslizamiento plana y una ranura inferior en C para el carril de montaje RCG-GU. Elesa suministra el perfil en barras de 2 m y especifica un material a base de polietileno de ultraalto peso molecular (UHMW-PE). Si la línea ya utiliza ese carril, compruebe primero la sección del catálogo y la holgura de la cadena.

Las [guías rectas y curvas de PE de LZZ](https://www.lzz-cnc.com/machined-parts/machining-examples/custom-plastic-parts-ptfe-pom-pe-acrylic/) ilustran qué detalles hacen falta en el plano cuando el recorrido es curvo o el montaje exige otra sección. Indíquenos el grado exacto de PE, la sección transversal, los puntos de montaje y la geometría de la curva. Para comprobar una guía flexible, indique dónde apoyarla y mida la superficie de deslizamiento a lo largo de la curva respecto a la referencia de montaje. Las fotos por sí solas no demuestran que el grado de polímero sea el mismo ni que las guías sean intercambiables con el perfil de Elesa.

## ¿Conviene mecanizar, moldear por inyección o imprimir la pieza en 3D?

Un tope regulable debe dejar espacio libre junto a una carcasa metálica, pero puede que haya que desplazar los agujeros de montaje después de la primera prueba. Al comparar el mecanizado de plásticos con el moldeo por inyección, importa qué se quiere comprobar en esa prueba. Mecanizar un semielaborado comercial permite ensayar el grado previsto y mover los agujeros sin modificar un molde. Para las [piezas de plástico mecanizadas por CNC](https://www.lzz-cnc.com/capabilities/plastic-machined-parts/), comprobamos si el tamaño del semielaborado, la disponibilidad del grado y su orientación son compatibles con las cotas que determinan el ajuste.

Una vez estabilizado el diseño, valore el coste del molde, las muestras y la homologación en función del volumen previsto. Una muestra mecanizada permite comprobar la fijación y el acceso para mantenimiento. El diseñador del molde aún debe prever los ángulos de desmoldeo, los nervios, las entradas de material y la contracción, y después verificar las líneas de soldadura y el alabeo. Traslade los requisitos funcionales al plano de la pieza moldeada y registre ambas revisiones en el plan de aceptación.

Un conducto cerrado puede decidir la elección entre mecanizado e impresión 3D. La herramienta de corte necesita acceso, lo que a veces obliga a dividir la pieza y ensamblarla después. La impresión puede permitir fabricarla de una sola pieza. El [NIST describe varios procesos de fabricación aditiva](https://www.nist.gov/additive-manufacturing/research-areas/technologies). Antes de evaluar una carga o un ajuste a presión con un útil impreso, documente en una muestra representativa el proceso, el material, la orientación de impresión y el acabado.

Al comparar piezas de plástico mecanizadas e impresas en 3D, incluya también el coste del acabado. En una carcasa impresa quizá haya que mecanizar las caras de referencia y los agujeros para insertos y acabar la superficie de asiento de la junta. Incluya los útiles y la inspección de esas operaciones al comparar precios para una misma cantidad y un mismo ensayo en servicio.

### ¿Cuándo necesita fresado una pieza torneada?

El torneado CNC de plásticos es adecuado para un separador cuyo agujero, diámetro exterior y caras extremas se mecanizan alrededor de un eje común. El fresado CNC de plásticos se presta a fabricar bloques guía, placas ranuradas o caras de carcasas. Para fresar caras de llave o un chavetero en una pieza torneada, hay que posicionarla en la segunda operación por el agujero funcional o el resalte de centrado. Nuestra [guía de selección de procesos CNC](https://www.lzz-cnc.com/resources/technical-guides/cnc-process-selection/) explica cómo elegir.

Una mordaza puede enderezar la pared fina de una cavidad durante el mecanizado. Al soltarla, la pared recupera su forma. Reserve las tolerancias estrechas para la holgura del carril, el agujero de posicionamiento y las superficies que determinan la alineación o la precarga. Aplique las tolerancias generales a los elementos con holgura amplia. En un agujero escalonado de tres diámetros, marque en sección cada plano de medición e identifique las referencias que queden inaccesibles tras el montaje.

## ¿Cuánto plástico debe rodear un inserto roscado?

Para insertos roscados instalados por calor o por ultrasonidos en termoplásticos compatibles, parta del plano de la serie elegida. La [guía de SPIROL para diseñar el alojamiento](https://ca.spirol.com/assets/files/ins-wp-how-to-design-the-proper-hole-for-heat-ultrasonic-inserts-ca.pdf#page=2) recomienda un diámetro exterior del resalte de dos a tres veces el diámetro del inserto y una profundidad mínima del agujero igual a la longitud del inserto más dos pasos de rosca. Revise el diámetro del agujero cada vez que cambie el contenido de fibra de vidrio o de carga mineral.

**Ejemplo.** Si el cuerpo del inserto mide 6 mm de diámetro, el diámetro inicial del resalte será de 12 a 18 mm. Esa cota abarca todo el resalte. Para obtener el espesor de pared a un lado de un agujero concéntrico, reste el diámetro del agujero al del resalte y divida la diferencia por la mitad. Una ranura puede interrumpir ese anillo de material. Muestre en sección la distancia mínima que queda entre el agujero y la ranura. El espesor mínimo de pared de esta pieza de plástico depende de la serie del inserto, del apoyo durante la instalación y de la carga. Si la pared queda demasiado fina, desplace el agujero o cambie el sistema de fijación antes de mecanizar.

La tapa desmontable de un instrumento se flexiona cada vez que se aprietan los tornillos. Una placa de identificación exige mucho menos a la unión. Para los insertos roscados en piezas de plástico, indique el tamaño del tornillo, la longitud útil de rosca en contacto, los elementos de fijación correspondientes, el par de apriete y la resistencia a la extracción exigida. Elija el tipo de inserto en función del polímero y del método de instalación. Los insertos a presión y los autorroscantes requieren cada uno una preparación específica del agujero.

Antes de instalar el inserto, mida el diámetro y la profundidad útil del agujero. Después compruebe la posición de la cara del inserto, su inclinación, la longitud de rosca en contacto y cualquier abultamiento que interfiera con la tapa. Si el tornillo hace tope en el fondo de un agujero ciego, puede expulsar el inserto. Si la retención es crítica, especifique un ensayo de extracción y registre el semielaborado, el lote de insertos, las condiciones de instalación, el apoyo y el útil de ensayo. La inspección del agujero por sí sola no determina la resistencia a la extracción.

## ¿Dónde afecta el acabado superficial al ajuste?

Una cresta que deja la herramienta al cruzar una placa de desgaste puede engancharse en el carril. Esa misma marca, oculta bajo una tapa, podría ser inocua. Indique el acabado superficial del plástico mecanizado en la franja exacta de deslizamiento o sellado. Marque el recorrido y la dirección de medición y el espacio disponible para el palpador. Si se mide al lado de la cresta, el defecto puede pasar inadvertido.

Una muestra de referencia ayuda a acordar qué marcas se admiten en un panel visible. Para una guía de baja fricción, pruebe una muestra del grado y acabado especificados contra el carril real, con la carga de montaje. Si el conjunto se acepta en función de la fuerza de deslizamiento, acuerde un límite para esa fuerza.

Indique cómo rematar las aristas de los agujeros, las ranuras y los asientos de las juntas, y señale los labios que deban conservar una arista viva. Para el desbarbado interior de una pieza de plástico, acuerde cómo inspeccionar las aristas ocultas. Una herramienta rígida puede rayar un asiento blando y un paño puede dejar fibras en una ranura. Identifique las zonas de limpieza crítica, los líquidos permitidos o prohibidos, el método de inspección y la protección necesaria en el embalaje.

La [lista de comprobación del material y el acabado](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/) ayuda a identificar qué cotas conviene verificar después del pulido o texturizado. Registre antes del montaje los controles de los rebajes que después quedarán inaccesibles. Para una tapa acrílica, incluya los requisitos de aspecto y de manipulación de los bordes junto con las cotas de montaje.

## ¿Cómo afecta una cavidad profunda a un ajuste a presión en plástico?

Al mecanizar una cavidad en plástico, arrancar la mayor parte del material de un solo lado puede liberar tensiones en la barra o la placa. Un agujero contiguo a la cavidad puede perder su redondez al soltar las mordazas. Envíe una sección por la pared más fina que muestre la cara de inserción, las ranuras próximas y cualquier borde curvo. Mida el agujero a distintas profundidades y en varias direcciones, incluida la que apunta hacia la cavidad.

Las [preguntas técnicas de Ensinger](https://www.ensingerplastics.com/en-us/faq) recomiendan semielaborados con tratamiento de alivio de tensiones para trabajos de precisión y explican cuándo conviene un recocido intermedio tras un desbaste importante. Tras calentar por encima de la temperatura de transición vítrea y volver a enfriar, Ensinger señala una contracción posterior que puede alcanzar aproximadamente el 1,0–2,5 % en termoplásticos semicristalinos y ronda el 0,3–0,7 % en los amorfos. Las piezas asimétricas son especialmente propensas al alabeo. Esas cifras corresponden a un ciclo térmico y no permiten predecir el sobrematerial que hay que dejar para acabar un agujero concreto.

Pregunte al taller cómo registra el estado del semielaborado y la orientación de la pieza en bruto. Según el grado y la geometría, el taller puede desbastar la cavidad, dejar que la pieza se estabilice o aplicar un [recocido intermedio](https://www.ensingerplastics.com/en-us/injection-molding/blog/how-annealing-improves-machinability) recomendado por el fabricante del material y luego acabarla a partir de referencias estables. Las tensiones residuales también pueden relajarse durante el almacenamiento o en una máquina caliente. Compruebe el ajuste a la temperatura de funcionamiento aunque la pieza haya superado la inspección a 20 °C.

Para diseñar un ajuste a presión en plástico, utilice los diámetros límite de ambas piezas en las condiciones de montaje acordadas. Al restar el mayor diámetro del agujero al menor diámetro del eje se obtiene la interferencia diametral mínima. Al restar el menor diámetro del agujero al mayor diámetro del eje se obtiene la máxima. Si el mínimo es negativo, algunas combinaciones pueden dar holgura. Especifique el método de instalación, la temperatura de montaje y el intervalo de temperaturas de servicio.

En el lote piloto, empareje cada pasador o casquillo medido con su alojamiento y conserve los identificadores de las piezas. Registre la fuerza o el recorrido de inserción cuando se exija. Una pared fina puede flexionarse durante la inserción y reducirse el diámetro interior útil del casquillo. Compruebe ese diámetro o el movimiento real del eje después del montaje a presión. Si el conjunto se atasca, los resultados le ayudarán a decidir si conviene engrosar la pared, desplazar la cavidad, ampliar la tolerancia de una cota no funcional o cambiar el sistema de retención.

## ¿Qué debe repetir el equipo de inspección en recepción?

La lectura tomada durante el mecanizado con la pieza sujeta documenta el resultado de esa operación. Si el plano exige aceptar la pieza después del acondicionamiento, registre por separado el resultado obtenido en ese estado. Para las [piezas de plástico mecanizadas a medida](https://www.lzz-cnc.com/machined-parts/gallery/custom-oem-cnc-machined-plastic-parts-manufacturer/), conserve juntos la primera pieza aprobada, los datos del montaje de medición y los asuntos pendientes, como indica la [lista de comprobación para aprobar prototipos](https://www.lzz-cnc.com/resources/ordering/machined-prototype-approval-checklist/).

| Elemento de inspección | Datos que deben registrarse |
| --- | --- |
| Material | Grado exacto, cargas, formato de suministro, lote y documentos de trazabilidad |
| Estado | Temperatura de la pieza, humedad cuando corresponda, historial de exposición y criterio de equilibrio |
| Apoyo | Estado libre, puntos de apoyo o útil que reproduce el montaje, orientación y sujeción |
| Método | Instrumento, contacto o escaneado, fuerza, sección de medición y repeticiones |
| Aceptación | Revisión del plano, plan de muestreo, lecturas, límites y desviaciones aprobadas |

Una nota en el plano de un casquillo podría decir «Inspeccionar el diámetro interior antes del montaje a 20 °C, tras el acondicionamiento según la especificación del material. Apoyar la cara extrema inferior sin sujetar la pieza. Medir en los planos indicados en la vista en sección». Añada la especificación aplicable, el instrumento y la fuerza máxima para el casquillo en cuestión.

Si las lecturas difieren, elija la misma sección del agujero o el mismo par de agujeros en la misma pieza. Compare los registros de desembalaje y almacenamiento, reproduzca los apoyos y repita la medición con el instrumento y la fuerza acordados. Si persiste la discrepancia, conserve los datos de ambos montajes. Revise el instrumento y la respuesta del material antes de autorizar un nuevo mecanizado, una sustitución o un cambio de tolerancia.

Para solicitar una cotización a nuestro [taller de Hangzhou](https://www.lzz-cnc.com/factory/#workshop), envíe el modelo, el [plano acotado](https://www.lzz-cnc.com/resources/technical-guides/critical-features-cnc-drawing/), el grado, la cantidad y los requisitos de acoplamiento. Incluya secciones de los resaltes para insertos y de las cavidades, las condiciones de medición de cada elemento crítico y los ensayos en servicio que necesite.

## Preguntas frecuentes

### ¿Puedo solicitar cotizaciones tanto de mecanizado como de moldeo por inyección?

Sí. Indique a ambos proveedores las mismas cantidades, superficies funcionales y condiciones de ajuste. Pida a cada uno que identifique los cambios propios de su proceso y apruebe luego un plano y un método de aceptación para cada versión. Incluya en la cotización de moldeo el molde, las muestras, las previsiones de contracción y las operaciones secundarias. La de mecanizado debe identificar el grado, el formato del semielaborado y las condiciones de inspección.

### ¿Conviene tornear o fresar un casquillo de plástico?

El torneado suele bastar para el agujero, el diámetro exterior y las caras extremas. Añada fresado para las caras planas, los agujeros transversales o los rebajes asimétricos. Muestre la relación de cada elemento con el eje funcional. Si el casquillo se monta a presión en un alojamiento, especifique límites o pruebas funcionales independientes para el diámetro interior antes y después del montaje.

### ¿Puedo mantener el diámetro del agujero del inserto si paso a un plástico reforzado con fibra de vidrio?

Compruebe primero la serie del inserto y el contenido de carga. SPIROL indica correcciones específicas para los grados con carga. Revise la pared restante y el método de instalación. Después verifique el asiento y la longitud útil de rosca en contacto en una pieza real. Si la retención es crítica, realice el ensayo de extracción acordado con el semielaborado y el lote de insertos especificados.

### ¿Basta con indicar 20 °C para inspeccionar una pieza de plástico?

No. La norma ISO 1 define la temperatura de referencia. El diámetro de un agujero en nailon puede variar con la humedad, y la fuerza de medición puede deformar una pared fina. Especifique el estado del material, los apoyos y el método. Marque la zona de inspección de cada requisito de textura e indique por separado la holgura de funcionamiento si la pieza trabaja en caliente.

### ¿Dónde debo medir un ajuste a presión junto a una cavidad profunda?

Empiece por la sección donde la pared es más fina. Compare las lecturas tomadas en dirección a esa pared con las de otras direcciones y profundidades. Compruebe el agujero en estado libre con el apoyo y la fuerza de medición especificados y verifique después el ajuste funcional una vez montado. Registre el diámetro de la pieza de acoplamiento y la temperatura de montaje.

## Fuentes

- [LZZ Precision — Capacidad de mecanizado CNC de plásticos](https://www.lzz-cnc.com/capabilities/plastic-machined-parts/)
- [NIST — Tecnologías de fabricación aditiva](https://www.nist.gov/additive-manufacturing/research-areas/technologies)
- [LZZ Precision — Selección del proceso CNC](https://www.lzz-cnc.com/resources/technical-guides/cnc-process-selection/)
- [SPIROL — Diseño de agujeros para insertos instalados por calor y ultrasonidos](https://ca.spirol.com/assets/files/ins-wp-how-to-design-the-proper-hole-for-heat-ultrasonic-inserts-ca.pdf#page=2)
- [ISO 1:2022 — Temperatura normalizada de referencia](https://www.iso.org/standard/80702.html)
- [ASTM D618 — Acondicionamiento de plásticos para ensayos](https://store.astm.org/standards/d618)
- [Ensinger — Preguntas frecuentes sobre plásticos mecanizables](https://www.ensingerplastics.com/en-us/faq)
- [NIST — Herramientas de metrología industrial](https://emtoolbox.nist.gov/Faq/Faq.asp)
- [Ensinger — Estabilidad dimensional y acondicionamiento](https://www.ensingerplastics.com/en/plastic-material-selection/dimensionally-stable)
- [Mitsubishi Chemical Group — Estabilidad dimensional de los plásticos técnicos](https://www.mcam.com/en/support/material-properties/dimensional-stability)
- [Ensinger — Recocido y maquinabilidad](https://www.ensingerplastics.com/en-us/injection-molding/blog/how-annealing-improves-machinability)
- [Elesa — Guía RCG-CP para cadenas de rodillos](https://www.elesa.com/en/elesab2bstorese/conveyor-components--roller-chain-guide-type-cp--rcg-cp)
- [LZZ Precision — Guías rectas y curvas de PE](https://www.lzz-cnc.com/machined-parts/machining-examples/custom-plastic-parts-ptfe-pom-pe-acrylic/)
- [LZZ Precision — Tiras de plástico mecanizadas con agujeros repetidos](https://www.lzz-cnc.com/machined-parts/gallery/precision-cnc-machining-for-complex-plastic-geometries-and-tight-tolerances/)
- [LZZ Precision — Mecanizado del nailon y humedad](https://www.lzz-cnc.com/resources/technical-guides/nylon-machining-moisture-fits-and-stock/)
- [LZZ Precision — Comprobación de materiales y acabados](https://www.lzz-cnc.com/resources/technical-guides/material-and-finish-checklist/)
- [LZZ Precision — Piezas de plástico mecanizadas a medida](https://www.lzz-cnc.com/machined-parts/gallery/custom-oem-cnc-machined-plastic-parts-manufacturer/)
- [LZZ Precision — Comprobaciones para aprobar prototipos](https://www.lzz-cnc.com/resources/ordering/machined-prototype-approval-checklist/)
- [LZZ Precision — Taller de Hangzhou](https://www.lzz-cnc.com/factory/#workshop)
- [LZZ Precision — Planos CNC, referencias y tolerancias](https://www.lzz-cnc.com/resources/technical-guides/critical-features-cnc-drawing/)
