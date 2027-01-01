# 03 Cascada Molecular
*La cadena de señales que va de la insulina en su receptor a la entrada de glucosa por GLUT4, y los puntos exactos donde la resistencia a la insulina la interrumpe.*

**En resumen:** esta nota explica lo que pasa dentro de la célula cuando llega la insulina. La señal pasa de una proteína a otra hasta que los transportadores de glucosa llegan a la superficie. En la resistencia a la insulina, dos derivados de la grasa (el DAG y la ceramida) interrumpen esa cadena en puntos concretos. Saber dónde se interrumpe explica por qué el ejercicio, el ayuno y la berberina ayudan. Lo comprobado va marcado ✅ y lo que se discute 🟡.

## Por qué importa

En la resistencia a la insulina el receptor suele funcionar. La falla está en la cadena de señales dentro de la célula. Saber exactamente dónde se interrumpe explica por qué la berberina, el ejercicio y el ayuno funcionan por dentro de la célula.

---

## Los componentes — guía rápida

| Nombre | Qué es, en pocas palabras |
| --- | --- |
| Receptor de insulina (RI) | La proteína de la superficie de la célula a la que se une la insulina |
| Fosforilación | Añadir a una proteína un grupo fosfato, que la activa o la desactiva |
| IRS-1 / IRS-2 | Los primeros relevos dentro de la célula (IRS-1 predomina en el músculo, IRS-2 en el hígado) |
| PI3K | Una enzima que produce la señal PIP3 |
| PIP2 / PIP3 | Señales situadas en la membrana de la célula; PIP3 es la señal activada |
| PDK1 + mTORC2 | Dos enzimas que juntas activan a Akt por completo |
| Akt | El interruptor central: de ahí salen todos los efectos que siguen |
| GLUT4 | El transportador por el que entra la glucosa en las células del músculo y de la grasa |
| AS160 | El freno que retiene a GLUT4 dentro de la célula; Akt lo suelta |
| GSK3 | Impide guardar azúcar como reserva (glucógeno); Akt lo apaga |
| FOXO1 | Un interruptor de los genes que le dice al hígado que fabrique azúcar; Akt lo saca del núcleo |
| mTORC1 / SREBP | Fabrican grasa y proteína; Akt los activa |
| DAG | Un derivado de la grasa que bloquea a IRS-1 |
| Ceramida | Otro derivado de la grasa que desactiva a Akt |
| PKCθ/ε | Enzimas que activa el DAG: PKCθ le pone a IRS-1 la etiqueta equivocada (en el músculo); PKCε bloquea al propio receptor (en el hígado) |
| PP2A | Enzima que activa la ceramida: le quita a Akt las etiquetas que lo mantienen activo |

---

## La cascada, paso a paso

### Paso 1 — La insulina se une al receptor

- La insulina se une a las dos partes externas del receptor (las subunidades α).
- Eso cambia la forma del receptor y acerca sus dos partes internas (las subunidades β).

### Paso 2 — El receptor se activa a sí mismo (autofosforilación)

- Las dos partes internas se añaden fosfatos entre sí, en unos puntos llamados tirosinas.
- ✅ La evidencia más sólida: es el mecanismo que describen los libros de texto.

### Paso 3 — Entra IRS-1 (el primer relevo)

- El receptor ya activo le pone etiquetas a IRS-1 (y a IRS-2, que es el mensajero principal en el hígado).
- Esas etiquetas funcionan como puntos de unión para las proteínas que siguen.
- Es el relevo más importante: si se interrumpe aquí, falla toda la cadena.
- 🟢 En el músculo de personas con obesidad o diabetes tipo 2, la insulina activa muy poco a IRS-1 y a PI3K, y eso se asocia con que el músculo absorbe menos azúcar ([Cusi 2000](https://doi.org/10.1172/JCI7535)).

### Paso 4 — PI3K activa la señal

- PI3K se une a IRS-1 y convierte PIP2 en PIP3.
- PIP3 es la señal que reúne a las proteínas siguientes en la cara interna de la membrana de la célula.
- PTEN borra PIP3: es el botón natural de apagado.

### Paso 5 — Akt se activa por completo

- PIP3 atrae a PDK1 y a Akt hacia la membrana de la célula.
- PDK1 le pone a Akt una etiqueta en un punto (Thr308) y mTORC2 otra en otro punto (Ser473).
- Hacen falta las dos etiquetas para que Akt quede totalmente activo.
- ✅ La evidencia más sólida: las dos etiquetas son de libro de texto (que mTORC2 pone la de Ser473 lo mostró ([Sarbassov 2005](https://doi.org/10.1126/science.1106148))).

### Paso 6 — Akt produce 4 efectos a la vez

**Efecto 1 — Los transportadores de glucosa llegan a la superficie**

- Akt apaga el freno AS160.
- Las vesículas con GLUT4 suben a la superficie de la célula y el azúcar entra.
- ✅ La evidencia más sólida.

**Efecto 2 — Se almacena glucógeno**

- Akt bloquea a GSK3 → la célula almacena glucosa como glucógeno con más rapidez.
- ✅ La evidencia más sólida.

**Efecto 3 — El hígado deja de fabricar azúcar**

- Akt saca a FOXO1 del núcleo → se silencian los genes que fabrican azúcar (PEPCK y G6Pasa).
- ✅ La evidencia más sólida.
- En el cuerpo entero, buena parte de este freno rápido al azúcar del hígado es indirecto: la insulina frena la salida de grasa de las células de grasa y frena al glucagón (la hormona que sube el azúcar). No es solo esta señal directa dentro del hígado. 🟢 ([Petersen 2018](https://doi.org/10.1152/physrev.00063.2017))

**Efecto 4 — Se fabrica grasa y proteína**

- Akt activa a mTORC1 y a SREBP-1c → la célula pasa a modo guardar y construir.
- ✅ La evidencia más sólida: en condiciones normales, Akt → mTORC1 → SREBP-1c pone a fabricar grasa.
- Esta rama sigue funcionando en parte aunque haya resistencia a la insulina: la resistencia frena la entrada de glucosa y, al mismo tiempo, sigue favoreciendo el almacenamiento de grasa.
- 🟢 Esto está bien documentado y se llama "resistencia selectiva del hígado a la insulina": azúcar alta y triglicéridos altos al mismo tiempo ([Brown 2008](https://doi.org/10.1016/j.cmet.2007.12.009)). 🟡 La causa se discute. Una idea es que la rama de SREBP-1c sigue respondiendo a la insulina. Otra es que lo que hace fabricar grasa al hígado es el exceso de materia prima (azúcar que el músculo resistente no absorbió, más grasa que llega a la sangre), en buena parte sin depender de la insulina ([Petersen 2007](https://doi.org/10.1073/pnas.0705408104); [Petersen 2018](https://doi.org/10.1152/physrev.00063.2017)).

### Paso 7 — La rama del crecimiento (MAPK, en paralelo)

- IRS-1 también alimenta otra cadena: Grb2 → Ras → Raf → MEK → ERK.
- Esa cadena se encarga del crecimiento de la célula, no del azúcar, y sigue funcionando aunque falle la rama del azúcar.
- 🟢 En el músculo de personas con diabetes tipo 2, la insulina activaba normal la rama del crecimiento (MAPK), mientras que la rama de PI3K casi no funcionaba ([Cusi 2000](https://doi.org/10.1172/JCI7535)).

---

## Dónde rompe la cadena la resistencia a la insulina

### Interrupción 1 — El DAG bloquea el Paso 3 (IRS-1)

- La grasa fuera de lugar (grasa dentro de las células del músculo o del hígado) produce DAG. El DAG se acumula cuando entra grasa a esas células más rápido de lo que se puede quemar o guardar de forma segura. Las gotitas de grasa guardada por sí solas casi no hacen daño: los atletas de resistencia tienen mucha grasa dentro del músculo y aun así responden muy bien a la insulina ([Goodpaster 2001](https://doi.org/10.1210/jcem.86.12.8075)).
- El DAG activa a PKCθ (en el músculo; demostrado en personas: ([Szendroedi 2014](https://doi.org/10.1073/pnas.1409229111))) o a PKCε (en el hígado).
- En el músculo, PKCθ le pone a IRS-1 una etiqueta que lo frena, en un punto llamado Ser1101: la etiqueta equivocada ([Li 2004](https://doi.org/10.1074/jbc.C400186200)).
- En el hígado, PKCε en cambio le pone una etiqueta al propio receptor de insulina (en Thr1160) y lo bloquea ([Petersen 2016](https://doi.org/10.1172/JCI86013)).
- La señal pasa muy débil: el primer relevo apenas responde.
- 🟢 Hay evidencia sólida, en músculo e hígado humanos, de la cadena DAG → PKC → resistencia a la insulina.
- 🟡 Lo de la etiqueta en IRS-1 está menos claro: estas proteínas tienen más de 50 puntos donde se les puede poner etiqueta, unos que ayudan y otros que frenan, y se discute qué papel exacto tienen en el cuerpo vivo ([Copps 2012](https://doi.org/10.1007/s00125-012-2644-8)).

### Interrupción 2 — La ceramida apaga el Paso 5 (Akt)

- La grasa fuera de lugar también produce ceramida.
- La ceramida activa a PP2A, que le quita a Akt las etiquetas que lo mantienen activo (y a PKCζ, que mantiene a Akt lejos de la membrana de la célula).
- Aunque los Pasos 1 a 4 hayan funcionado, la señal muere aquí.
- 🟢 Evidencia sólida en estudios con células y con animales ([Chavez 2012](https://doi.org/10.1016/j.cmet.2012.04.002)).
- 🟡 En personas los datos son menos firmes que para el DAG ([Petersen 2018](https://doi.org/10.1152/physrev.00063.2017)).

### La paradoja

- Las dos interrupciones vienen de grasa en el lugar equivocado. (También se proponen otras causas: la inflamación, el estrés dentro de la célula y la misma insulina alta. 🟡 ([Petersen 2018](https://doi.org/10.1152/physrev.00063.2017)).)
- La rama que guarda grasa (Efecto 4) sigue funcionando mientras el manejo del azúcar está bloqueado.
- La resistencia a la insulina frena la entrada de glucosa y, al mismo tiempo, sigue favoreciendo el almacenamiento de grasa.

---

## Resumen

La insulina se une → el receptor se activa solo → IRS-1 recibe su etiqueta → PI3K activa la señal PIP3 → Akt recibe sus dos etiquetas y se activa → GLUT4 llega a la superficie + se guarda azúcar + el hígado deja de fabricar azúcar + se fabrica grasa. Resistencia = el DAG bloquea la señal en el Paso 3 (en IRS-1 en el músculo, en el propio receptor en el hígado) y la ceramida apaga a Akt en el Paso 5. Los dos vienen de grasa en el lugar equivocado.

---

## Por qué funcionan la berberina, el ejercicio y el ayuno

- Los tres activan a AMPK, un camino paralelo que evita la cadena bloqueada. 🟡 (Del todo cierto solo para el ejercicio; ver abajo.)
- AMPK lleva GLUT4 a la superficie sin necesitar a IRS-1 ni a Akt.
- **Ejercicio:** cuando el músculo se contrae, lleva GLUT4 a la superficie por señales distintas a las de la insulina, y esto sigue funcionando en el músculo resistente ✅. AMPK es una de esas señales, pero no la única; ningún camino lo explica todo por sí solo ([Sylow 2017](https://doi.org/10.1038/nrendo.2016.162)). 🟢
- **Berberina:** activa a AMPK y lleva GLUT4 a la superficie sin necesitar a PI3K, en estudios con células y animales ([Lee 2006](https://doi.org/10.2337/db06-0006)) 🟢. En personas probablemente actúa por varios caminos, y que AMPK sea la explicación principal es 🟡.
- **Ayuno / comer menos calorías:** funciona sobre todo porque vacía la grasa y la reserva de azúcar del hígado y baja la insulina, no por un camino directo AMPK–GLUT4. Esa última idea es 🔴 interpretación.
- Por eso devuelven la sensibilidad a la insulina aunque la parte de arriba de la cadena esté rota 🟡. El ejercicio y bajar de peso además arreglan la propia cadena, porque sacan la grasa fuera de lugar (ver Conclusión práctica).
- Ver también la nota de la berberina en el libro de [Suplementos](../supplements/#es)

---

## Corrección clave

> La insulina casi siempre se une bien a su receptor. La interrupción está adentro: en IRS-1 en el músculo o en el propio receptor en el hígado (Paso 3, DAG), o en Akt (Paso 5, ceramida). La señal llega y se pierde en el camino.

---

## En la práctica

Sacar la grasa fuera de lugar del músculo y del hígado, con ejercicio, comiendo menos calorías o bajando las harinas y azúcares refinados, es la forma más directa de resolver las dos interrupciones y devolver la sensibilidad a la insulina. 🟢 En personas con diabetes tipo 2, bajar unos 8 kg redujo la grasa del hígado cerca de 80% y normalizó tanto la resistencia del hígado a la insulina como el azúcar en ayunas ([Petersen 2005](https://doi.org/10.2337/diabetes.54.3.603)). En el estudio DiRECT, un programa intensivo para bajar de peso logró que la diabetes tipo 2 reciente entrara en remisión en 46% de las personas a los 12 meses ([Lean 2018](https://doi.org/10.1016/S0140-6736%2817%2933102-1)). Comer menos calorías es lo que está comprobado; bajar las harinas refinadas ayuda sobre todo porque baja las calorías y la fabricación de grasa en el hígado 🟡.

---

## Resistencia selectiva a la insulina — por qué la resistencia a la insulina produce MÁS grasa, no menos

**La paradoja**

Si parte del trabajo de la insulina es fabricar grasa, ¿no debería la resistencia a la insulina hacer que se fabrique *menos* grasa? Así sería si la resistencia fuera pareja en toda la cadena. No lo es.

**Cómo funciona: la resistencia afecta unos caminos y otros no**

Volvamos al Paso 6: Akt produce 4 efectos con una sola señal. En la resistencia a la insulina, estos dos derivados (DAG en IRS-1, ceramida en Akt) no apagan los 4 efectos por igual.

- **Efecto 1 (GLUT4, entrada de glucosa):** se vuelve resistente temprano y mucho. Es el camino más sensible al bloqueo por DAG y ceramida. 🟢 ([Cusi 2000](https://doi.org/10.1172/JCI7535); [Petersen 2007](https://doi.org/10.1073/pnas.0705408104))
- **Efecto 4 (mTORC1/SREBP-1c → fabricar grasa y proteína):** en el hígado, la fabricación de grasa sigue activa y hasta aumenta. Esto está documentado como **"resistencia selectiva del hígado a la insulina"** 🟢 ([Brown 2008](https://doi.org/10.1016/j.cmet.2007.12.009)): el hígado deja de obedecer la señal de la insulina sobre el azúcar, pero sigue fabricando grasa. 🟡 Se discute si es porque la rama de SREBP-1c sigue respondiendo por completo a la insulina; parte del exceso de grasa podría venir del exceso de materia prima (azúcar y grasa) más que de la señal de la insulina ([Petersen 2007](https://doi.org/10.1073/pnas.0705408104); [Petersen 2018](https://doi.org/10.1152/physrev.00063.2017)).

**Por qué esto empeora las cosas, paso a paso**

1. El Efecto 1 está bloqueado → el azúcar en la sangre se queda alto después de comer.
2. El páncreas responde de la única forma que puede: fabrica **más insulina** para tratar de vencer esa resistencia (insulina alta de compensación).
3. Esa insulina de más no puede arreglar el camino del azúcar (los Pasos 3 y 5 siguen bloqueados), pero **sí llega al camino que fabrica grasa, que sigue respondiendo** 🟡 (Efecto 4, SREBP-1c → ACC/FAS → el hígado fabrica grasa nueva a partir del azúcar; ver la nota de la Tríada Lipídica).
4. Resultado: azúcar alta en la sangre **y** más triglicéridos y grasa al mismo tiempo. No a pesar de la resistencia, sino *a causa de* la manera en que el cuerpo intenta compensarla.

**En síntesis**

Una misma hormona gobierna dos procesos. Cuando el de la glucosa deja de responder, el cuerpo libera más insulina para compensar. El que fabrica grasa sí responde, de modo que la insulina adicional lo impulsa con más fuerza que antes de la resistencia.

**Conclusión práctica**

Por eso no basta con corregir la resistencia a medias ni fijarse solo en el azúcar: mientras quede algo de insulina alta de compensación, seguirá alimentando la fabricación de grasa, incluso los días en que el azúcar en ayunas salga bien.

**La idea para recordar: en la resistencia a la insulina la señal se interrumpe dentro de la célula, y el ejercicio ofrece una vía que no depende de ella.**

## Referencias

**Revisiones de muchos estudios:**

- Brown MS et al. (2008). Selective versus total insulin resistance: a pathogenic paradox. *Cell Metab* 7:95. [Brown 2008](https://doi.org/10.1016/j.cmet.2007.12.009)
- Copps KD et al. (2012). Regulation of insulin sensitivity by serine/threonine phosphorylation of insulin receptor substrate proteins IRS1 and IRS2. *Diabetologia* 55:2565. [Copps 2012](https://doi.org/10.1007/s00125-012-2644-8)
- Petersen MC et al. (2018). Mechanisms of Insulin Action and Insulin Resistance. *Physiol Rev* 98:2133. [Petersen 2018](https://doi.org/10.1152/physrev.00063.2017)
- Sylow L et al. (2017). Exercise-stimulated glucose uptake - regulation and implications for glycaemic control. *Nat Rev Endocrinol* 13:133. [Sylow 2017](https://doi.org/10.1038/nrendo.2016.162)

**Estudios individuales y contexto:**

- Chavez JA et al. (2012). A ceramide-centric view of insulin resistance. *Cell Metab* 15:585. [Chavez 2012](https://doi.org/10.1016/j.cmet.2012.04.002)
- Cusi K et al. (2000). Insulin resistance differentially affects the PI 3-kinase- and MAP kinase-mediated signaling in human muscle. *J Clin Invest* 105:311. [Cusi 2000](https://doi.org/10.1172/JCI7535)
- Goodpaster BH et al. (2001). Skeletal muscle lipid content and insulin resistance: evidence for a paradox in endurance-trained athletes. *J Clin Endocrinol Metab* 86:5755. [Goodpaster 2001](https://doi.org/10.1210/jcem.86.12.8075)
- Lean ME et al. (2018). Primary care-led weight management for remission of type 2 diabetes (DiRECT): an open-label, cluster-randomised trial. *Lancet* 391:541. [Lean 2018](https://doi.org/10.1016/S0140-6736%2817%2933102-1)
- Lee YS et al. (2006). Berberine, a natural plant product, activates AMP-activated protein kinase with beneficial metabolic effects in diabetic and insulin-resistant states. *Diabetes* 55:2256. [Lee 2006](https://doi.org/10.2337/db06-0006)
- Li Y et al. (2004). Protein kinase C Theta inhibits insulin signaling by phosphorylating IRS1 at Ser(1101). *J Biol Chem* 279:45304. [Li 2004](https://doi.org/10.1074/jbc.C400186200)
- Petersen KF et al. (2005). Reversal of nonalcoholic hepatic steatosis, hepatic insulin resistance, and hyperglycemia by moderate weight reduction in patients with type 2 diabetes. *Diabetes* 54:603. [Petersen 2005](https://doi.org/10.2337/diabetes.54.3.603)
- Petersen KF et al. (2007). The role of skeletal muscle insulin resistance in the pathogenesis of the metabolic syndrome. *Proc Natl Acad Sci U S A* 104:12587. [Petersen 2007](https://doi.org/10.1073/pnas.0705408104)
- Petersen MC et al. (2016). Insulin receptor Thr1160 phosphorylation mediates lipid-induced hepatic insulin resistance. *J Clin Invest* 126:4361. [Petersen 2016](https://doi.org/10.1172/JCI86013)
- Sarbassov DD et al. (2005). Phosphorylation and regulation of Akt/PKB by the rictor-mTOR complex. *Science* 307:1098. [Sarbassov 2005](https://doi.org/10.1126/science.1106148)
- Szendroedi J et al. (2014). Role of diacylglycerol activation of PKCθ in lipid-induced muscle insulin resistance in humans. *Proc Natl Acad Sci U S A* 111:9597. [Szendroedi 2014](https://doi.org/10.1073/pnas.1409229111)
