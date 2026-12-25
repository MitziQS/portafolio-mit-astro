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
process: 'Datos → hipótesis → principios del MVP → lanzamiento → ajustes'
processLabel: 'Scope'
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
  - label: 'Resultados'
    place: full
    text: |
      <div class="kpi-grid" style="grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr))" aria-label="Resultados clave">
        <div class="kpi">
          <div class="kpi__label">Métrica destacada</div>
          <div class="kpi__value kpi__value--text">13% → 23.7%</div>
          <div class="kpi__label">de clics en la sección, después de subirla en la home.</div>
        </div>
        <div class="kpi">
          <div class="kpi__label">Impacto en negocio</div>
          <div class="kpi__value kpi__value--text">10.9%</div>
          <div class="kpi__label">de los usuarios agregó productos desde la home (meta: 7%). La sección fue uno de los dos factores. México, noviembre de 2024.</div>
        </div>
      </div>

sections:
  problema:
    title: 'El reto'
    label: 'Reto'
  objetivos:
    title: 'Research'
    label: 'Research'
  proceso:
    title: 'Principios y alcance del MVP'
    label: 'MVP'
  solucion:
    title: 'Validación e iteración'
    label: 'Validación'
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

<!-- seccion: objetivos -->

<h3 class="case-finding">La recompra pasaba en toda la app, no solo en nuestra sección</h3>

<div class="grid-3">
  <article class="card">
    <h4>Encuesta</h4>
    <h3>Ya tenían en mente qué comprar</h3>
    <p>Pregunté a usuarios recurrentes, a quienes usaban la sección y a quienes no. Les costaba navegarla y preferían ir directo al buscador.</p>
  </article>
  <article class="card">
    <h4>Benchmark</h4>
    <h3>Recomprar tenía su propio espacio</h3>
    <p>Lo vimos en Walmart, Gopuff e Instacart. Filtrar por frecuencia, en cambio, no era común.</p>
  </article>
  <article class="card">
    <h4>Workshop</h4>
    <h3>Había más momentos de recompra</h3>
    <p>Con otros diseñadores revisé el journey: también pasaba en el buscador, las categorías y el carrito.</p>
  </article>
</div>

<figure class="media">
  <img src="/imagenes/project1/Proyecto1-Paso3.png" alt="Momentos de recompra en el journey: buscador, categorías y carrito" />
  <figcaption>Una idea del workshop: mostrar primero en el buscador la leche que siempre compras.</figcaption>
</figure>

<div class="case-insight">
  <p class="case-label">Insight principal</p>
  <p>El problema no estaba en la intención de recompra, sino en cómo el sistema acompañaba ese comportamiento.</p>
</div>

<!-- seccion: proceso -->

<h3 class="case-finding">Lanzar poco: lo que compras seguido, por departamento</h3>

<p>Estas decisiones las tomé con mi PM. Lanzamos la sección en agosto de 2024 como "Haz tu súper en 15 min", solo para quienes tenían 3 o más compras y al menos una en los últimos 30 días.</p>

<div class="grid-3">
  <article class="card">
    <h4>Principio</h4>
    <h3>Visibilidad estratégica</h3>
    <p>Un lugar coherente dentro del flujo de compra, sin competir con la búsqueda.</p>
  </article>
  <article class="card">
    <h4>Principio</h4>
    <h3>Claridad sobre exhaustividad</h3>
    <p>Facilitar decisiones rápidas antes que mostrar todo el historial.</p>
  </article>
  <article class="card">
    <h4>Principio</h4>
    <h3>Escalabilidad</h3>
    <p>Funcionar en app y web, y permitir iteraciones basadas en datos.</p>
  </article>
</div>

<div class="grid-2">
  <article class="card">
    <h4>Decisión 1</h4>
    <h3>Ordenar por departamento, no por fecha</h3>
    <p><strong>Por qué:</strong> era la misma lógica del resto del sitio y seguía la forma en que la gente ya se movía en él.</p>
    <p><strong>Qué sacrificamos:</strong> el acceso directo al último pedido.</p>
  </article>
  <article class="card">
    <h4>Decisión 2</h4>
    <h3>Solo lo que compras seguido</h3>
    <p><strong>Por qué:</strong> con productos comprados 3 o más veces, deja de ser un historial.</p>
    <p><strong>Qué sacrificamos:</strong> si descubrías algo nuevo y te gustaba, tenías que volver a buscarlo.</p>
  </article>
  <article class="card">
    <h4>Decisión 3</h4>
    <h3>Sin botón de "agregar todo"</h3>
    <p><strong>Por qué:</strong> en web ya existía y solo se usaba en 0.2% de las sesiones.</p>
    <p><strong>Qué sacrificamos:</strong> el camino más corto para quien sí repite todo su súper.</p>
  </article>
  <article class="card">
    <h4>Decisión 4</h4>
    <h3>Sin filtro por frecuencia en la V1</h3>
    <p><strong>Por qué:</strong> no era común en el benchmark y pedía mucho trabajo de desarrollo y data.</p>
    <p><strong>Qué sacrificamos:</strong> precisión. Un usuario lo explicó mejor que nadie: "si compré un kg de azúcar, no voy a volver a comprar azúcar hasta por lo menos dentro de 1 mes".</p>
  </article>
</div>

<div class="case-data">
  <p class="case-label">Quedó fuera</p>
  <p>Cómo sale un producto de la lista y qué mostrar cuando un favorito está agotado. Exploramos opciones, pero eran mucho esfuerzo para un MVP.</p>
</div>

<figure class="media">
  <img src="/imagenes/project1/Validacion.png" alt="Antes: productos por fecha. Después: Haz tu súper en 15 min, con productos por departamento" />
  <figcaption>De pestañas por fecha a productos por departamento.</figcaption>
</figure>

<!-- seccion: solucion -->

<h3 class="case-finding">Lanzar no bastó: 4 de 7 no la habían notado</h3>

<p>Después del lanzamiento contacté a usuarios para escuchar cómo la usaban. La visibilidad seguía siendo el problema: estaba debajo del banner y de los departamentos. Salieron tres hipótesis.</p>

<ol class="case-steps">
  <li>
    <span class="case-steps__n">1</span>
    <div>
      <h4>Subirla en la home</h4>
      <p>Los clics pasaron de 13% a 23.7%. A cambio, los departamentos bajaron un lugar <span class="dato-ejemplo">y su uso cayó 1.1 puntos</span>.</p>
    </div>
  </li>
  <li>
    <span class="case-steps__n">2</span>
    <div>
      <h4>Ampliar el área cliqueable</h4>
      <p>Y homologar la experiencia entre iOS y Android.</p>
    </div>
  </li>
  <li>
    <span class="case-steps__n">3</span>
    <div>
      <h4>Cambiar la flecha</h4>
      <p>Se descartó: 4 de 5 personas la entendieron sin problema.</p>
    </div>
  </li>
</ol>

<div class="case-voices">
  <figure class="case-voice">
    <p class="case-label">Voces</p>
    <p class="case-voice__quote">"Me costó trabajo verla la primera vez… estaría bien que fuera un poco más grande o visible."</p>
    <figcaption>Usuario recurrente</figcaption>
  </figure>
  <figure class="case-voice">
    <p class="case-label">Voces</p>
    <p class="case-voice__quote">"No creo que muchos bajen en la página home."</p>
    <figcaption>Usuaria recurrente</figcaption>
  </figure>
</div>

<!-- seccion: resultado -->

<h3 class="case-finding">El buscador seguía ganando, aunque compraran lo mismo</h3>

<p>A mi equipo lo medían por los productos que se agregaban desde la home, y la gente se iba al buscador, que era de otro equipo. No podíamos rediseñarlo. Sí podíamos entender por qué se iban ahí.</p>

<figure class="case-bars" aria-label="Desde dónde agregaron productos los usuarios en una semana">
  <div class="case-bar" style="--value: 69.1%"><span>Buscador</span><strong>69.1%</strong></div>
  <div class="case-bar case-bar--main" style="--value: 39.6%"><span>Nuestra sección</span><strong>39.6%</strong></div>
  <div class="case-bar" style="--value: 36.6%"><span>Departamentos</span><strong>36.6%</strong></div>
  <figcaption>Una persona podía usar varios caminos, por eso no suman 100%. 19.18 mil usuarios que agregaron algo en 7 días, México, <span class="dato-ejemplo">noviembre de 2024</span>.</figcaption>
</figure>

<p>No era solo que no nos vieran. 4 de las 7 personas entrevistadas buscaban directo lo que necesitaban, incluso una que usaba nuestra sección seguido.</p>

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
  <p class="case-label">Lo que entendimos después</p>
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
  <p>"Los problemas de adopción no siempre se resuelven con más funcionalidades, sino con mejores decisiones sobre qué mostrar, cuándo y por qué."</p>
</blockquote>

<p>Funcionó entender el hábito del usuario y representarlo de forma clara, sin intentar modificar su comportamiento.</p>
