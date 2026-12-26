---
# Versión anterior (7 de noviembre de 2026). Solo se ve en local, para comparar; no se publica.
draftOf: 'proyecto-2'
title: 'Contar menos, conectar más'
titleHighlight: ['menos', 'más']
date: 2023-08-01
cover: '/src/images/projects/proyecto-2/proy-2-banner.jpg'
coverAlt: 'Landing con propuesta de valor clara'
company: 'Jüsto'
role: 'Product Designer'
summary: 'Rediseñé la landing para comunicar menos y conectar más: claridad inmediata, confianza y beneficios visibles desde el primer scroll.'
tags: ['e-commerce', 'UX', 'content design', 'growth']

# Tarjeta de la home
card:
  order: 2
  image: '/src/images/projects/proyecto-2/proyecto-2.jpg'
  summary: 'El reto era claro: comunicar menos, pero conectar más. Mi meta fue rediseñar la experiencia para que cualquier persona que llegara a la landing entendiera, en segundos, quiénes somos, qué ofrecemos y por qué elegirnos.'
  techs: ['Maze', 'Figma', 'illustrator']

# Tarjetas de arriba: show prende o apaga; place es opcional (side o full)
cards:
  - show: true
    label: 'Contexto'
    text: |
      <p>
        Cuando llegué a este proyecto, la landing estaba sobrecargada de texto y con una propuesta de valor poco clara.
        El mensaje hablaba más de procesos internos (logística, frescura, operación) que del beneficio real para quien llegaba por primera vez.
      </p>
      <p>
        La consecuencia era directa: confusión sobre lo que ofrecíamos, percepción limitada del surtido
        y baja motivación para registrarse o comprar.
      </p>
      <p>
        El reto fue comunicar menos, pero conectar más: que en segundos quedara claro quiénes somos,
        qué ofrecemos y por qué elegirnos.
      </p>
  - show: true
    label: 'Mi contribución'
    text: |
      <ul class="bulleted">
        <li>Lideré investigación con usuarios en México y Brasil, transformando hallazgos en hipótesis accionables.</li>
        <li>Redefiní la narrativa y la jerarquía de la landing con foco en claridad, confianza y beneficios inmediatos.</li>
        <li>Diseñé y probé prototipos para validar comprensión de la propuesta de valor.</li>
        <li>Coordiné con Producto y Growth para mantener consistencia entre negocio, comunicación y diseño.</li>
      </ul>
  - show: true
    label: 'Cliente'
    place: side
    text: |
      <p>
        <strong>Jüsto.mx</strong><br />
        Supermercado 100% digital en México y Brasil.
      </p>
  - show: true
    label: 'Mi puesto'
    place: side
    text: |
      <p>Product Designer</p>
  - show: true
    label: 'Duración'
    place: side
    text: |
      <p>2023</p>
  - show: true
    label: 'Impacto'
    place: full
    text: |
      <p>
        Confirmé que una comunicación clara y humana puede impactar directamente en negocio y percepción de marca,
        alineando la landing como punto de entrada estratégico al ecosistema digital de Jüsto.
      </p>

      <div class="kpi-grid" aria-label="Resultados clave">
        <div class="kpi">
          <div class="kpi__value">+15%</div>
          <div class="kpi__label">en conversión de visitas a registro/compra.</div>
        </div>

      <div class="kpi">
          <div class="kpi__value">+30%</div>
          <div class="kpi__label">en descargas de la app.</div>
        </div>

      <div class="kpi">
          <div class="kpi__value">12s → ~5s</div>
          <div class="kpi__label">reducción del tiempo para entender la propuesta de valor.</div>
        </div>
      </div>

# Secciones de la plantilla: show prende o apaga; title y label son opcionales
sections:
  problema:
    show: true
    title: 'Investigación y descubrimiento'
    label: 'Investigación'
  objetivos:
    show: false
  hallazgos:
    show: true
    title: 'Definición del problema'
    label: 'Definición'
  proceso:
    show: true
    title: 'Ideación'
    label: 'Ideación'
  liderazgo:
    show: false
  solucion:
    show: true
    title: 'Diseño'
    label: 'Diseño'
  resultado:
    show: true
    title: 'Entrega'
    label: 'Entrega'
  reflexion:
    show: false
---

<!-- seccion: problema -->

  <p>
    Al analizar la primera interacción del usuario en la landing, partimos de una pregunta clave:
    <br>
    <strong class="case-question">“¿Qué tan clara es nuestra propuesta de valor para alguien que llega por primera vez?”</strong>
  </p>
  <br>
  <p>
    Para explorarlo, realizamos un taller utilizando la matriz CSD (Certezas, Suposiciones y Dudas).
    Identificamos tres certezas fundamentales: el contenido era extenso, la narrativa se enfocaba más en explicar la logística que en los beneficios reales para el usuario, y la oferta de bienvenida —un cupón de primera compra— pasaba desapercibida.
    También descubrimos supuestos relevantes: muchos usuarios creían que Jüsto solo vendía frutas y verduras, y pocos entendían que operaba como un supermercado 100% digital.
  </p>
  <br>
  <p>
    Este análisis nos permitió definir una serie de hipótesis priorizadas que guiarían los siguientes pasos del proyecto:
  </p>

  <ul class="bulleted">
    <li> Simplificar la narrativa </li>
    <li> Mostrar variedad de productos </li>
    <li> Destacar beneficios tangibles (cupón + envío gratis) </li>
    <li> Reforzar que somos un supermercado completo </li>
  </ul>
    <br>
    <p>
      A través de encuestas a usuarios recurrentes, identifiqué que preferían buscar sus productos manualmente porque la sección no era visible ni fácil de navegar, buscaban comparar precios, encontraban productos agotados sin alternativas sugeridas y se perdían en largas listas al no estar organizada por categorías.
  </p>

<!-- fuera-de-seccion -->

<section class="step">
  <h3 class="headline-3 section-title">Benchmarking de comunicación en e-commerce</h3>
  <p>
    Para contextualizar nuestra propuesta, analizamos cómo otras marcas presentaban su valor desde la primera pantalla.
    Las más efectivas coincidían en tres puntos: promesas simples, beneficios inmediatos y CTAs visibles desde el primer scroll.
    Además, reforzaban confianza mediante testimonios, alianzas o mensajes de cobertura.
    El principal insight fue contundente:
  </p>
    <br>
  <p class="case-insight">
    <strong>Nuestro reto no era solo estético, sino estratégico: necesitábamos dejar de explicar cómo operamos para empezar a comunicar qué gana el usuario.</strong>
  </p>
</section>

<section class="step">
  <h3 class="headline-3 section-title">Investigación con usuarios (MX & BR)</h3>
  <p>
    Complementamos el análisis con pruebas de subrayado e entrevistas en México y Brasil.
    Estos ejercicios revelaron patrones claros:
  </p>
  <ul class="bulleted">
    <li><strong>Claridad del surtido:</strong> 4 de 5 usuarios asumían que Jüsto solo vendía comida.</li>
    <li><strong>Marca propia:</strong> la frase “Conoce Marca Jüsto” generaba confusión; no quedaba claro que se trataba de una línea propia.</li>
    <li><strong>Beneficio inmediato:</strong> aunque el cupón era visible, pocos entendían cómo se aplicaba.</li>
    <li><strong>Sobrecarga de texto:</strong> la lectura resultaba repetitiva y poco escaneable.</li>
    <li><strong>Imágenes poco reales (BR):</strong>5/5 comentario que no transmitían cercanía ni frescura</li>
    <li><strong>Confianza: </strong>comunicar cobertura y mostrar vans generaba seguridad.</li>
  </ul>
  </p>
  <p>
    Estos hallazgos nos dieron una visión clara de cómo construir una narrativa más auténtica, enfocada en beneficios reales y apoyada en mensajes simples, visuales y orientados a la acción.
  </p>
</section>

<!-- seccion: hallazgos -->

  <p>
    La landing actual no estaba comunicando efectivamente nuestra propuesta de valor.
    Aunque existía un alto potencial para atraer nuevos usuarios mediante beneficios claros (cupón + envío) y variedad de surtido, estos elementos no eran percibidos de inmediato.
  </p>
    <br>
  <p>
    Evidencia clave
  </p>
  <ul class="bulleted">
    <li>Los usuarios asumían que solo vendíamos alimentos básicos (4/5).</li>
    <li>Se desconocía que Jüsto es 100% digital.</li>
    <li>El cupón de bienvenida se veía, pero no se entendía cómo se aplicaba.</li>
    <li>La arquitectura de información no priorizaba beneficios.</li>
    <li>La narrativa se enfocaba en operación/logística en vez de valor al usuario.</li>
    <li>Imágenes poco reales (BR) afectaban percepción de frescura.</li>
    <li>Exceso de texto → poca escaneabilidad.</li>
  </ul>

  <p>
    <strong>Conclusión del análisis</strong>
    <br>
    La comunicación no estaba siendo suficientemente clara ni relevante desde el primer contacto.
    Había un gap entre lo que queríamos decir y lo que las personas realmente necesitaban escuchar.
  </p>

<!-- fuera-de-seccion -->

  <div class="grid-3">
    <article class="card"><h4>Conclución del análisis</h4>
    <p>La comunicación no estaba siendo suficientemente clara ni relevante desde el primer contacto.
    Había un gap entre lo que queríamos decir y lo que las personas realmente necesitaban escuchar.
    </p></article>
    <article class="card"><h4>Oportunidad</h4>
      <ul class="bulleted">
        <li>Reorganizar la narrativa para priorizar beneficios tangibles.</li>
        <li>Mostrar variedad real para contrarrestar percepciones erróneas.</li>
        <li>Integrar señales visuales de confianza (cobertura, logística, frescura).</li>
      </ul>
    </article>
    <article class="card"><h4>Enfoque para la solución:</h4>
      <ul class="bulleted">
        <li>Simplificar mensajes principales.</li>
        <li>Priorizar el “qué gano yo” sobre “cómo funciona”.</li>
        <li>Exponer variedad de categorías desde el primer scroll.</li>
        <li>Hacer explícito el beneficio inmediato (cupón + envío gratis).</li>
      </ul>
    </article>
  </div>

<!-- seccion: proceso -->

  <p>
    Con el norte claro —contar menos, conectar más— llegó el momento de imaginar nuevas formas de darle la bienvenida a quienes visitaban Jüsto por primera vez.
  </p>
  <br>
  <p>
    Queríamos que, desde el primer scroll, las personas sintieran claridad y confianza…
    que supieran qué podían encontrar, por qué elegirnos y cómo aprovechar los beneficios desde el primer día.
  </p>
  <br>
  <p>
    Así que empezamos por lo más importante:
    escuchar lo que las personas realmente necesitaban leer para tomar una decisión.
  </p>
  <ul class="bulleted">
    <li><strong>Un mensaje principal más humano: menos explicación, más conexión.</strong> “Todo lo que necesitas, fresco y a tu puerta.”</li>
    <li><strong>Beneficio inmediato, en primer plano:</strong> No solo mostrar el cupón, sino explicar cómo usarlo.</li>
    <li><strong>Productos reales, para necesidades reales:</strong> Una grilla inicial que mostrara variedad auténtica, rompiendo la idea de que solo vendíamos frutas y verduras.</li>
    <li><strong>Categorías claras y clicables:</strong> Para que las personas supieran que había carne, snacks, despensa… y todo lo que se espera de un súper completo.</li>
    <li><strong>Confianza desde el inicio:</strong> Mostrar cobertura, tiempos, frescura y transporte seguro.</li>
  </ul>
  <figure class="media">
    <img src="---" alt="Mapa de momentos clave"/>
  </figure>

<!-- seccion: solucion -->

  <p>
    Una vez definidas las oportunidades y las ideas clave, pasamos del pensamiento al trazo.
    El objetivo era mantener la esencia de Jüsto —cercana, fresca, confiable— mientras removíamos el ruido que impedía a las personas entender por qué estábamos ahí para ellas.
  </p>
  <br>
  <p>
    La transformación comenzó en la parte más crítica: el primer pantallazo.
  </p>
  <p>
    En lugar de un discurso pesado sobre nuestro modelo operativo, el diseño se abrió con un mensaje simple y directo: <strong>“Todo lo que necesitas, hasta tu puerta.”</strong>
  </p>
  <br>
  <p>
    Acompañamos esa promesa con el beneficio más atractivo: cupón de bienvenida + envío gratis, explicados de forma clara. Ya no queríamos que el usuario “leyera”, sino que entendiera en un segundo qué podía ganar.
  </p>
  <br>
  <p>
    Mensajes cortos, una fotografía real y un CTA protagonista hacían que los usuarios sintieran que estaban en el lugar correcto desde el principio.
  </p>
  <br>
  <p>
    Al descender, mostramos algo crucial: variedad real.
    Una sección de categorías —carne, despensa, snacks, congelados— le dio esa primera imagen mental del supermercado completo que somos.
    Por fin, las personas podían verse comprando aquí, sin suposiciones.
  </p>
  <br>
  <p>
    Las fotos también cambiaron:
    menos stock, más vida.
    Imágenes que mostraban textura, color, frescura, como si el usuario pudiera extender la mano y sentirlas.
    En Brasil, en particular, esto fue clave: las imágenes reales transmitieron cercanía y confiabilidad.
  </p>
  <br>
  <p>
    Luego, reforzamos esos valores que la gente buscaba sentir:
    ¿Llegan a donde vivo?
    ¿Es seguro?
    ¿Es fresco?
  </p>
  <br>
  <p>
    Sí. Y lo mostramos.
    Las vans, la cobertura visualizada, mensajes breves sobre frescura y calidad.
    Nada rebuscado; todo directo.
    El diseño final fluye así, como una historia mínima:
  </p>
  <ul class="bulleted">
    <li>Qué ganas </li>
    <li>Qué puedes encontrar</li>
    <li>Por qué puedes confiar</li>
    <li>Dónde puedes comprar</li>
  </ul>
  <p>
    Sin rodeos, sin dudas, sin ruido.
    “Contar menos, conectar más.”
    Logramos que la comunicación fuera menos explicativa y más significativa.
    Menos “esto somos” y más “esto es para ti.”
  </p>

  <figure class="media">
    <img src="---" alt="Prototipo y pruebas"/>
  </figure>

<!-- seccion: resultado -->

  <p>
    Apenas la nueva landing salió en producción, algo empezó a sentirse diferente.
  </p>
  <br>
  <p>
    Los usuarios ya no llegaban a un mar de texto intentando entender cómo funcionábamos;
    ahora, se encontraban con una bienvenida clara, cálida y útil.
    Un mensaje simple, un beneficio inmediato y un camino directo:
    “Aquí está lo que necesitas —y aquí está cómo obtenerlo.”
  </p>
  <br>
  <p>
    Las primeras métricas nos confirmaron lo que habíamos percibido desde los prototipos:
    las personas se sentían más orientadas.
    La gran historia ya no era sobre nosotros —era sobre ellas.
  </p>
  <br>
  <p>
    La comprensión de la variedad aumentó significativamente.
    Esa percepción equivocada de que “solo vendíamos frutas y verduras” comenzó a desaparecer en las entrevistas.
    Cuando preguntábamos qué encontraban en Jüsto, ahora nos mencionaban carne, despensa, snacks…
    Habían entendido el mensaje desde la primera pantalla.
  </p>
  <br>
  <p>
    La claridad del beneficio también tuvo impacto:
    Más personas utilizaron el cupón de bienvenida,
    y entendieron mejor cómo aprovecharlo.
  </p>
  <br>
  <p>
    Sobre todo, los usuarios nos dijeron algo que nos alegró profundamente:
  </p>
  <br>
  <p>
    “Ahora sé qué esperar antes de registrarme.”
  </p>
  <br>
  <p>
    Construir confianza antes del primer clic es difícil.
    Para muchas personas, comprar un súper online no es trivial;
    pero cuando mostramos cobertura, vans reales y una narrativa clara y humana, desaparecieron muchas dudas.
  </p>
  <br>
  <p>
    Y ahí estaba la señal más importante:
    las personas avanzaban con menos fricción.
    Menos preguntas.
    Menos rebotes.
    Más intención real de probar el servicio.
  </p>
  <br>
  <p>
    Aprendimos que no basta con explicar —hay que significar.
    Hablar menos, sí, pero decir mejor.
    Mostrar lo que importa.
    Y permitir que la experiencia empiece desde el primer vistazo, no desde el checkout.
  </p>
  <br>
  <p>
    Ese fue el mayor regalo de este proceso:
    entender que cuando cuentas menos, puedes conectar más de verdad.
  </p>

  <figure class="media">
    <img src="----" alt="Vistas del prototipo"/>
  </figure>
