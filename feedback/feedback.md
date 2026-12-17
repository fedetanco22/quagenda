# Quagenda · 2026-12-16

Pedido: rediseño integral con textos y fotografías existentes. Iteración local, sin aprobación de publicación. Hipótesis: alguien que elige papelería quiere ver las tapas, leer la historia y recorrer el catálogo.

## Dirección: escribir sobre el objeto
Fuente: index.html, images/1-BYN-inicio2.jpg (e7debae). La página vacía es el espacio de composición. Descarté la portada clásica con título sobre un velo por tapar el papel y el libro animado por dificultar la lectura. Elegí una doble página tipográfica, que permite que el material se vea sin competir con el texto. Escritorio: frase en la hoja izquierda, remate y acción a la derecha. Móvil: una sola hoja ampliada, sin cruzar el pliegue. El marfil continúa en la historia y luego en el mosaico de ilustraciones con epígrafes enlazados. Interiores: título junto a la foto, después catálogo, álbum, artículos o postal. En móvil se apilan.

Tinta oscura, amarillo de la marca, acento óxido y fondo papel. Fraunces para títulos e itálicas, DM Sans para lectura y controles (OFL locales). Prioridad: jerarquía, legibilidad, fidelidad. Sin animación narrativa.
Cinco fondos: edición IA desde los JPG del repo, luz de tarde cálida, madera y papel, sin añadir objetos ni texto. Las propuestas generativas alteraban formas: se usa sólo su crominancia suavizada y la luminosidad de la toma original, WebP. No se redibujan productos, retratos ni ilustraciones.

Lecturas aplicadas: skills/web-build/SKILL.md y references/skill-invocation.md del workspace (HTML estático y comprobación de rutas); ~/.agents/skills/art-direction/SKILL.md y referencias composition-and-type, photographic-direction, critique-and-quality (dirección visual elegida por pedido, recorte, contraste y control de fidelidad).

## Verificación de la iteración
- Chrome local, HTML servido por HTTP (no requiere compilación): 5 páginas × 320/390/768/1440 sin desborde horizontal. Corregidos el título fuera del papel en móvil, los fondos interiores ocultos por la cascada y el interior indefinido del primer producto. Sin pérdidas de palabras al cotejar los cinco body contra master.
- Enlaces y fragmentos locales resueltos. Menú con Enter/Escape, apertura de detalle y artículo, alta en carrito, cierre con Escape. Se conservan Bootstrap, jQuery y SweetAlert locales. No se ejecutaron pedidos ni envíos. El script test de origen es un placeholder.
- Límites previos: no hay mail.php, el checkout es una simulación y no hay categoría Bitácora en los seis registros (se enlaza al catálogo). Revisar antes de publicar. No se certifica accesibilidad completa ni se activó producción.
