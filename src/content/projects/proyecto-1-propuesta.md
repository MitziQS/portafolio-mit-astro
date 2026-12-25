---
# Borrador: solo se ve en local (npm run dev). No se publica mientras exista draftOf.
draftOf: 'proyecto-1'
title: 'Recomprar fácil no quita las ganas de comparar'
titleHighlight: ['comparar']
date: 2024-05-01
cover: '/src/images/projects/proyecto-1/proy-1-banner.jpg'
coverAlt: 'Listado de productos recurrentes'
company: 'Jüsto.mx'
role: 'Product Designer'
status: 'En producción'
summary: 'La mayoría de los clientes recurrentes repetía su súper, pero pocos usaban la sección hecha para eso. La rediseñamos, la subimos de lugar y entendimos por qué la gente seguía yéndose al buscador.'
summaryHighlight: ['por qué la gente seguía yéndose al buscador']
tags: ['¿Lo de siempre?', 'Recompra', 'App y Web']

card:
  order: 1
  image: '/src/images/projects/proyecto-1/proyecto-1.jpg'
  summary: 'Rediseñamos la sección para volver a comprar lo de siempre, la subimos de lugar y entendimos por qué la gente seguía yéndose al buscador.'
  techs: ['Figma', 'illustrator']

cards:
  - label: 'El negocio'
    text: |
      <p>Jüsto era un súper 100% en línea. La métrica de mi equipo era agregar productos desde la home.</p>
  - label: 'El hábito'
    text: |
      <p>70% de los usuarios recurrentes repetía sus compras <span class="dato-ejemplo">en 90 días</span>. Solo 20% usaba "¿Lo de siempre?".</p>
  - label: 'Mi rol'
    text: |
      <p>Product Designer, de mayo a diciembre de 2024. Decidí con mi PM; trabajé con Data, Back y desarrollo, y con dos diseñadores más en la V2.</p>
  - label: 'Resultado'
    place: full
    text: |
      <div class="kpi-grid kpi-grid--single" aria-label="Resultado principal">
        <div class="kpi">
          <div class="kpi__value">39.6%</div>
          <div class="kpi__label">de los usuarios que agregaron un producto en una semana lo hicieron desde esta sección.</div>
        </div>
      </div>

sections:
  problema:
    title: 'El reto'
    label: 'Reto'
  proceso:
    title: 'Decisiones'
    label: 'Decisiones'
  resultado:
    title: 'Lo más difícil'
    label: 'Lo más difícil'
  impacto:
    title: 'Resultado'
    label: 'Resultado'
  reflexion:
    title: 'Cierre'
    label: 'Cierre'
---

<!-- seccion: problema -->

<h3 class="case-finding">Ya sabían qué comprar; les pedíamos acordarse de cuándo</h3>

<p>Para encontrar la leche tenías que saber en qué pedido la compraste: "Último pedido", "sábado 11", "jueves 02". Era un historial, no tu súper.</p>

<p>Mi hipótesis fue que navegar por fechas era el problema. Si ordenábamos los productos de otra forma, más gente los agregaría sin buscarlos uno por uno.</p>

<figure class="media">
  <img src="/imagenes/project1/Problema.png" alt="Sección anterior en app y web, con pestañas por fecha de compra" />
  <figcaption>Las pestañas eran fechas: había que recordar el pedido para encontrar el producto.</figcaption>
</figure>

<!-- seccion: proceso -->

<h3 class="case-finding">Lanzar poco, y corregir lo que no se notaba</h3>

<p>Estas decisiones las tomé con mi PM.</p>

<div class="grid-2">
  <article class="card">
    <h4>Decisión 1</h4>
    <h3>Ordenar por departamento, no por fecha</h3>
    <p><strong>Por qué:</strong> era la misma lógica del resto del sitio y seguía la forma en que la gente ya se movía en él.</p>
    <p><strong>Qué sacrificamos:</strong> el acceso directo al último pedido.</p>
  </article>
  <article class="card">
    <h4>Decisión 2</h4>
    <h3>Sin botón de "agregar todo"</h3>
    <p><strong>Por qué:</strong> en web ya existía y solo se usaba en 0.2% de las sesiones.</p>
    <p><strong>Qué sacrificamos:</strong> el camino más corto para quien sí repite todo su súper.</p>
  </article>
  <article class="card">
    <h4>Decisión 3</h4>
    <h3>Sin filtro por frecuencia en la V1</h3>
    <p><strong>Por qué:</strong> no era común en las apps que comparamos y pedía mucho trabajo de desarrollo y data.</p>
    <p><strong>Qué sacrificamos:</strong> precisión. Un usuario lo explicó mejor que nadie: "si compré un kg de azúcar, no voy a volver a comprar azúcar hasta por lo menos dentro de 1 mes".</p>
  </article>
  <article class="card">
    <h4>Decisión 4, ya lanzada</h4>
    <h3>Subir la sección en la home</h3>
    <p><strong>Por qué:</strong> hablé con 7 personas y 4 no la habían notado. Estaba debajo del banner y de los departamentos.</p>
    <p><strong>Qué sacrificamos:</strong> los departamentos bajaron un lugar <span class="dato-ejemplo">y su uso cayó 1.1 puntos</span>.</p>
  </article>
</div>

<p>También decidimos qué no tocar. Pensamos que la flecha para abrir la sección no se entendía, pero 4 de 5 personas la entendieron sin problema. Se quedó.</p>

<figure class="media">
  <img src="/imagenes/project1/Validacion.png" alt="Antes: productos por fecha. Después: Haz tu súper en 15 min, con productos por departamento" />
  <figcaption>De fechas a departamentos, y de abajo a arriba en la home.</figcaption>
</figure>

<!-- seccion: resultado -->

<h3 class="case-finding">El buscador seguía ganando, aunque compraran lo mismo</h3>

<p>A mi equipo lo medían por los productos que se agregaban desde la home, y la gente se iba al buscador, que era de otro equipo. No podíamos rediseñarlo. Sí podíamos entender por qué se iban ahí.</p>

<figure class="case-bars" aria-label="Desde dónde agregaron productos los usuarios en una semana">
  <div class="case-bar" style="--value: 69.1%"><span>Buscador</span><strong>69.1%</strong></div>
  <div class="case-bar case-bar--main" style="--value: 39.6%"><span>Nuestra sección</span><strong>39.6%</strong></div>
  <div class="case-bar" style="--value: 36.6%"><span>Departamentos</span><strong>36.6%</strong></div>
  <figcaption>Una persona podía usar varios caminos, por eso no suman 100%. 19.18 mil usuarios que agregaron algo en 7 días, México, <span class="dato-ejemplo">noviembre de 2024</span>.</figcaption>
</figure>

<p>La explicación fácil era que no nos veían. Era cierto, pero no era todo: 4 de las 7 personas buscaban directo lo que necesitaban, incluso una que usaba nuestra sección seguido.</p>

<div class="case-voices">
  <figure class="case-voice">
    <p class="case-label">Entrevista</p>
    <p class="case-voice__quote">"En ocasiones busco el producto de manera más general (p. ej. busco 'leche entera' en vez de la marca en específico) para comparar precios y promociones."</p>
    <figcaption>Usuario recurrente, también usaba la sección</figcaption>
  </figure>
</div>

<p>No era un caso aislado. En la definición ya habíamos visto que la gente no solo tiene marcas favoritas: también evalúa precios y ofertas. <span class="dato-ejemplo">La encuesta y los datos lo confirmaron</span></p>

<div class="kpi-grid" aria-label="Señales de comparación">
  <div class="kpi dato-ejemplo">
    <div class="kpi__value">58%</div>
    <div class="kpi__label">de 140 usuarios recurrentes encuestados compara precio o presentación antes de agregar.</div>
  </div>
  <div class="kpi dato-ejemplo">
    <div class="kpi__value">54%</div>
    <div class="kpi__label">de las búsquedas terminó con dos o más productos vistos antes de elegir.</div>
  </div>
  <div class="kpi dato-ejemplo">
    <div class="kpi__value">62%</div>
    <div class="kpi__label">de quienes usaron el buscador agregó un producto que ya había comprado.</div>
  </div>
</div>

<div class="case-insight">
  <p class="case-label">Lo que entendimos</p>
  <p>A la gente le gustaba comparar, aunque terminara comprando lo mismo. Igual que en el súper físico: tomas tu leche de siempre, pero antes miras la de al lado.</p>
</div>

<p>Eso cambió la pregunta. Dejó de ser "¿cómo hacemos que no se vayan al buscador?" y pasó a ser "¿qué les da el buscador que nosotros no?". La respuesta era poder comparar. Por eso, para la siguiente versión propuse mostrar productos similares junto a los de siempre.</p>

<!-- seccion: impacto -->

<h3 class="case-finding">Cuando la subimos, más gente la usó</h3>

<div class="kpi-grid" aria-label="Resultados">
  <div class="kpi">
    <div class="kpi__label">Clics en la sección</div>
    <div class="kpi__value kpi__value--text">13% → 23.7%</div>
    <div class="kpi__label">después de subirla el 24 de octubre de 2024, <span class="dato-ejemplo">14 días antes contra 14 después</span>.</div>
  </div>
  <div class="kpi">
    <div class="kpi__label">Prueba A/B</div>
    <div class="kpi__value kpi__value--text"><span class="dato-ejemplo">+3.2 pts</span></div>
    <div class="kpi__label">de usuarios recurrentes que agregan un producto, <span class="dato-ejemplo">con 95% de confianza</span>.</div>
  </div>
  <div class="kpi">
    <div class="kpi__label">Agregar desde la home</div>
    <div class="kpi__value kpi__value--text">10.9%</div>
    <div class="kpi__label">en noviembre, México. Subió 2 puntos contra octubre y la meta era 7%.</div>
  </div>
</div>

<div class="case-callout">
  <p class="case-label">Contribución, no logro exclusivo</p>
  <p>El equipo atribuyó la mejora de la home a dos cosas: la personalización y esta sección.</p>
</div>

<p><strong>Qué faltó.</strong> No medimos si la gente hacía su súper más rápido, aunque el nombre prometía 15 minutos. Tampoco tengo una comparación confiable con la versión por fechas. Y las entrevistas fueron pocas: 7 personas, dos de ellas de Jüsto.</p>

<!-- seccion: reflexion -->

<blockquote>
  <p>"Antes de quitarle pasos a alguien, me pregunto cuáles está disfrutando."</p>
</blockquote>

<p>Creí que recomprar era un problema de rapidez. También era de confianza: la gente quiere saber que su producto de siempre sigue siendo la mejor opción.</p>
