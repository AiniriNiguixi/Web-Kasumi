/* ============================================================
   KASUMI · CONTENIDOS EDITABLES
   Todo lo que está entre [CORCHETES] es provisional: sustitúyelo
   por los datos reales del negocio. Guarda y recarga con Ctrl+F5.
   ============================================================ */
(function () {
  'use strict';
  window.__SAKE__ = {

    brand: {
      name: 'KASUMI',
      kicker: 'SAKE JAPONÉS · TRADICIÓN Y ARTESANÍA',
      hero1: 'El sabor',
      hero2: 'del tiempo',
      hero3: 'bien guardado.',
      tagline: 'Arroz, agua y paciencia.' /* eslogan provisional */,
      intro: 'Una selección de sakes japoneses elegidos con calma: para aprender, para probar y para compartir en la mesa.',
      est: '[AÑO]'
    },

    navigation: [
      { n: '01', label: 'Filosofía', href: '#filosofia' },
      { n: '02', label: 'Sakes', href: '#sakes' },
      { n: '03', label: 'El arte', href: '#arte' },
      { n: '04', label: 'Disfrutarlo', href: '#disfrutar' },
      { n: '05', label: 'Galería', href: '#galeria' },
      { n: '06', label: 'Visítanos', href: '#contacto' }
    ],

    philosophy: {
      title: 'Un sake no se explica, <em>se espera.</em>',
      p1: 'En KASUMI creemos que cada botella guarda el trabajo lento de un arrozal, un agua y unas manos. Elegimos sakes que respetan ese ritmo y los traemos para que se descubran sin prisa.',
      p2: 'Detrás del sake hay siglos de oficio: el cuidado del arroz, el equilibrio del koji, la paciencia de la fermentación. Nuestra tarea es acompañarte en ese descubrimiento con respeto por el producto y por su cultura.',
      quote: '«El sake no se apura: se escucha, se comparte.»',
      facts: [
        { k: 'Desde', v: '[AÑO]' },
        { k: 'Selección', v: '[N.º] sakes' },
        { k: 'Origen', v: '[Regiones de Japón]' }
      ]
    },

    /* PRODUCTOS PROVISIONALES: el tipo y el kanji son categorías reales de sake;
       nombre, procedencia, pulido, graduación, notas y precio son de relleno. */
    products: [
      { kanji: '純米', type: 'Junmai', name: '[Nombre del sake 01]', origin: '[Procedencia]', polish: '[% pulido]', abv: '[% vol.]',
        notes: '[Notas aromáticas y gustativas]', desc: 'Junmai: elaborado solo con arroz, agua, koji y levadura. Suele tener más cuerpo y sabor a arroz.',
        serve: 'Templado o a temperatura ambiente', price: '[00,00 €]', img: 'assets/img/sake-01.webp' },
      { kanji: '吟醸', type: 'Ginjo', name: '[Nombre del sake 02]', origin: '[Procedencia]', polish: '[% pulido]', abv: '[% vol.]',
        notes: '[Notas aromáticas y gustativas]', desc: 'Ginjo: arroz muy pulido y fermentación fría. Aromático, delicado y de perfil frutal.',
        serve: 'Frío (8–12 °C)', price: '[00,00 €]', img: 'assets/img/sake-02.webp' },
      { kanji: '大吟醸', type: 'Daiginjo', name: '[Nombre del sake 03]', origin: '[Procedencia]', polish: '[% pulido]', abv: '[% vol.]',
        notes: '[Notas aromáticas y gustativas]', desc: 'Daiginjo: el pulido más exigente. Un sake elegante y sutil, pensado para saborear despacio.',
        serve: 'Frío (6–10 °C), en copa', price: '[00,00 €]', img: 'assets/img/sake-03.webp' },
      { kanji: '濁り', type: 'Nigori', name: '[Nombre del sake 04]', origin: '[Procedencia]', polish: '[% pulido]', abv: '[% vol.]',
        notes: '[Notas aromáticas y gustativas]', desc: 'Nigori: sin filtrar del todo, de aspecto turbio y textura cremosa. Se agita suavemente antes de servir.',
        serve: 'Bien frío', price: '[00,00 €]', img: 'assets/img/sake-04.webp' },
      { kanji: '本醸造', type: 'Honjozo', name: '[Nombre del sake 05]', origin: '[Procedencia]', polish: '[% pulido]', abv: '[% vol.]',
        notes: '[Notas aromáticas y gustativas]', desc: 'Honjozo: con una pequeña adición de alcohol de destilación. Ligero, seco y muy versátil.',
        serve: 'Frío o caliente', price: '[00,00 €]', img: 'assets/img/sake-05.webp' },
      { kanji: '古酒', type: 'Koshu', name: '[Nombre del sake 06]', origin: '[Procedencia]', polish: '[% pulido]', abv: '[% vol.]',
        notes: '[Notas aromáticas y gustativas]', desc: 'Koshu: sake envejecido. Color ámbar y notas profundas de frutos secos y especias.',
        serve: 'Temperatura ambiente o templado', price: '[00,00 €]', img: 'assets/img/sake-06.webp' }
    ],

    art: {
      title: 'Cinco gestos para <em>un solo sorbo.</em>',
      intro: 'Del grano al vaso, el sake nace de ingredientes sencillos y mucha atención. Así se hace.'
    },

    process: [
      { n: '01', k: '米', title: 'El arroz', text: 'No es el arroz de mesa: se usa arroz específico para sake, de grano grande y corazón rico en almidón. Se pule para retirar las capas externas y se lava, remoja y cuece al vapor con precisión casi de segundos.', img: '' },
      { n: '02', k: '水', title: 'El agua', text: 'El agua es la mayor parte del sake. Su dureza y su pureza marcan el carácter: un agua más blanda suele dar sakes suaves y redondos; una más mineral, sakes firmes y secos.', img: '' },
      { n: '03', k: '麹', title: 'El koji', text: 'Sobre parte del arroz al vapor se cultiva koji, un moho noble. Sus enzimas convierten el almidón del arroz en azúcares, que la levadura podrá fermentar. Sin koji no hay sake.', img: '' },
      { n: '04', k: '酵', title: 'La fermentación', text: 'Arroz, koji, agua y levadura fermentan juntos durante semanas, a baja temperatura y en varias tandas. En el sake, la conversión del almidón y la fermentación ocurren a la vez. Es un trabajo de vigilancia y paciencia.', img: '' },
      { n: '05', k: '酒', title: 'El resultado', text: 'Se prensa, se filtra y suele reposar antes de embotellarse. Según el pulido del arroz, el estilo del maestro cervecero y la temperatura de servicio, el resultado puede ser ligero y floral, cremoso, seco o profundo.', img: '' }
    ],

    /* PERGAMINO INTERACTIVO (dentro de «El arte del sake») */
    scroll: {
      kicker: 'Pergamino · La tradición',
      vertical: '日本酒の道',
      vertical2: '酒は静かに語る',
      title: 'La senda del sake',
      paragraphs: [
        'El sake acompaña a Japón desde hace siglos. Nació junto al cultivo del arroz y se ofrecía en los santuarios antes de sentarse a las mesas de las casas. Aún hoy beberlo es un gesto de agradecimiento y de compañía.',
        'Su elaboración la dirige el tōji, el maestro cervecero, que escucha el arroz y el agua durante todo el invierno. Cada tanda pide tiempo, frío y una atención que no se puede apresurar.',
        'Por eso el sake se sirve para otros antes que para uno mismo, y se bebe despacio. En cada vaso hay un año de paciencia.'
      ],
      sign: '— KASUMI'
    },

    tasting: {
      title: 'Una pequeña guía <em>para beber despacio.</em>',
      glasses: [
        { icon: 'ochoko', name: 'Ochoko', text: 'El vaso pequeño clásico. Para sakes de todo tipo.' },
        { icon: 'guinomi', name: 'Guinomi', text: 'Algo más amplio: pide un sorbo tranquilo.' },
        { icon: 'masu', name: 'Masu', text: 'Cajita de madera. Aporta aroma a cedro.' },
        { icon: 'tokkuri', name: 'Tokkuri', text: 'La jarra para servir y compartir.' }
      ],
      temps: [
        { name: 'Yukihie', deg: '5 °C', text: 'Muy frío. Para sakes ligeros y refrescantes.' },
        { name: 'Hanahie', deg: '10 °C', text: 'Fresco. Realza el aroma de ginjo y daiginjo.' },
        { name: 'Jōon', deg: '20 °C', text: 'Ambiente. Muestra el arroz y el cuerpo.' },
        { name: 'Nurukan', deg: '40 °C', text: 'Templado. Redondea, suaviza y envuelve.' },
        { name: 'Atsukan', deg: '50 °C', text: 'Caliente. Para sakes secos y sin florituras.' }
      ],
      aromas: ['Fruta blanca', 'Flor', 'Arroz', 'Frutos secos', 'Cedro', 'Umami'],
      pairings: [
        'Sashimi y sushi: mejor con sakes ligeros y fríos',
        'Tempura y frituras: sakes secos que limpian el paladar',
        'Quesos suaves y cremosos: junmai y nigori',
        'Platos con salsa de soja o miso: sakes con más cuerpo',
        'Postres con fruta: nigori muy frío'
      ]
    },

    /* Galería: 12 fotos. Si el archivo no existe se ve un recuadro provisional. */
    gallery: [
      { src: 'assets/img/g01.webp', label: 'Botella', ar: '4/5', k: '酒' },
      { src: 'assets/img/g02.webp', label: 'Cerámica', ar: '1/1', k: '陶' },
      { src: 'assets/img/g03.webp', label: 'Vasos', ar: '3/2', k: '盃' },
      { src: 'assets/img/g04.webp', label: 'Etiqueta', ar: '3/4', k: '印' },
      { src: 'assets/img/g05.webp', label: 'Arroz', ar: '4/3', k: '米' },
      { src: 'assets/img/g06.webp', label: 'Koji', ar: '1/1', k: '麹' },
      { src: 'assets/img/g07.webp', label: 'Elaboración', ar: '4/5', k: '造' },
      { src: 'assets/img/g08.webp', label: 'Barriles', ar: '3/2', k: '樽' },
      { src: 'assets/img/g09.webp', label: 'Arrozal', ar: '16/10', k: '田' },
      { src: 'assets/img/g10.webp', label: 'Paisaje', ar: '3/4', k: '山' },
      { src: 'assets/img/g11.webp', label: 'Degustación', ar: '4/3', k: '宴' },
      { src: 'assets/img/g12.webp', label: 'Mesa', ar: '1/1', k: '卓' }
    ],

    contact: {
      address: '[Dirección, ciudad]',
      phone: '[+34 000 000 000]',
      phoneHref: 'tel:+34000000000',
      whatsappHref: 'https://wa.me/34000000000',
      instagram: '[@kasumi.sake]',
      instagramUrl: 'https://instagram.com/kasumi.sake',
      email: 'correo@ejemplo.com',
      hours: '[Mar–Dom · 13:00–23:00]',
      cta: 'Consultar o reservar'
    }
  };
})();
