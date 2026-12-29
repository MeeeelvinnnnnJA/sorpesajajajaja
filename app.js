'use strict';

(function () {
  const REASONS = [
    'Porque sigues siendo igual de linda y hasta mas',
    'Porque eres la mejor mujer del fucking mundo',
    'Porque amas a mi mamá al igual que ella te ama a ti',
    'Porque nunca existira nadie como ustedddd',
    'Por su adiccion al anime JAJAJAJAJ',
    'Por todo literalmente, o sea no hay cosa de usted que no me guste, literal me acuerdo de sus besos y la adoro aun mas, simplemente usted es perfecta mi niñaaaa'
  ];

  const PHOTOS = [
    { id: 'foto-1', label: 'Foto 1', src: 'assets/fotos/foto-1.jpeg' },
    { id: 'foto-2', label: 'Foto 2', src: 'assets/fotos/foto-2.jpeg' },
    { id: 'foto-3', label: 'Foto 3', src: 'assets/fotos/foto-3.jpeg' },
    { id: 'foto-4', label: 'Foto 4', src: 'assets/fotos/foto-4.jpeg' },
    { id: 'foto-5', label: 'Foto 5', src: 'assets/fotos/foto-5.jpeg' }
  ];

  const MEMORIES = [
    {
      id: 'tamales',
      title: 'Los tamales',
      desc: '',
      optionalSrc: 'assets/recuerdos/tamales.jpg',
      hint: 'Foto de tamales'
    },
    {
      id: 'tokyo-revengers',
      title: 'Tokyo Revengers',
      desc: '',
      optionalSrc: 'assets/recuerdos/mitsuya.jpg',
      hint: 'Foto de Mitsuya'
    },
    {
      id: 'black-clover',
      title: 'Black Clover',
      desc: 'Black Clover simplemente es hermoso',
      optionalSrc: 'assets/recuerdos/asta.jpg',
      hint: 'Foto de Asta'
    },
    {
      id: 'kuromi',
      title: 'Kuromi',
      desc: 'Literalmente es usted',
      optionalSrc: 'assets/recuerdos/kuromi.png',
      defaultArt: 'assets/art/kuromi-mood-emblem.jpg',
      hint: 'Kuromi'
    },
    {
      id: 'nieve',
      title: 'Los gatos (Nieve)',
      desc: 'nieve es el mejor gatito del mundo enserio',
      optionalSrc: 'assets/recuerdos/nieve.jpg',
      svgKey: 'nieve',
      hint: 'Nieve'
    },
    {
      id: 'chinamall',
      title: 'Chinamall',
      desc: 'puntos muy importante de su plata JAJJAAJ',
      optionalSrc: 'assets/recuerdos/chinamall.jpg',
      hint: 'Foto de Chinamall'
    },
    {
      id: 'sin-senos',
      title: 'Las 3 novelas de Sin senos no hay paraíso',
      desc: 'el titi es su mayor amor JAJAJAJA',
      optionalSrc: 'assets/recuerdos/sin-senos.jpg',
      hint: 'Foto de la novela / El Titi'
    },
    {
      id: 'ana-gabriel',
      title: 'Ana Gabriel',
      desc: 'desde que le empece a hablar me di cuenta que la amaba',
      optionalSrc: 'assets/recuerdos/ana-gabriel.jpg',
      hint: 'Foto de Ana Gabriel'
    },
    {
      id: 'paulo-londra',
      title: 'Paulo Londra',
      desc: 'poquitos sabemos que le gusta (O eso me habia dicho usted JAJJA)',
      optionalSrc: 'assets/recuerdos/paulo-londra.jpg',
      hint: 'Foto de Paulo Londra'
    },
    {
      id: 'alvaro-diaz',
      title: 'Álvaro Díaz',
      desc: 'Alvaro diazzzzz, uno de sus cantantes mas amados de este universo, y el que mas me hace recordarme de ti',
      optionalSrc: 'assets/recuerdos/alvaro-diaz.jpg',
      hint: 'Foto de Álvaro Díaz'
    },
    {
      id: 'quesadillas',
      title: 'Las quesadillas',
      desc: 'amo como le encantan las quesadillas',
      optionalSrc: 'assets/recuerdos/quesadillas.jpg',
      svgKey: 'quesadillas',
      hint: 'Quesadillas'
    }
  ];

  const resolvedPhotos = {};
  const resolvedMemories = {};

  const lightbox = document.getElementById('lightbox');
  const lbTitle = document.getElementById('lightbox-title');
  const lbContent = document.getElementById('lightbox-content');
  const lbText = document.getElementById('lightbox-text');

  function makeEl(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function makeSVG(key) {
    const t = document.createElement('template');
    if (key === 'nieve') {
      t.innerHTML = `<svg viewBox="0 0 220 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nieve el gatito blanco">
        <ellipse cx="110" cy="142" rx="72" ry="17" fill="#dfc8ff" stroke="#302038" stroke-width="3"/>
        <path d="M58 136c0-26 22-46 52-46s52 20 52 46" fill="#fff" stroke="#302038" stroke-width="3"/>
        <path d="M68 72 58 28l34 22h36l34-22-10 44c8 10 10 22 6 34-6 18-24 28-48 28s-42-10-48-28c-4-12-2-24 6-34Z" fill="#fff" stroke="#302038" stroke-width="3" stroke-linejoin="round"/>
        <path d="M70 60 66 39l17 12ZM150 60l4-21-17 12Z" fill="#ffb6d8"/>
        <circle cx="92" cy="82" r="5" fill="#302038"/>
        <circle cx="128" cy="82" r="5" fill="#302038"/>
        <path d="M105 89h10l-5 5Z" fill="#ff9ac7"/>
        <path d="M110 94c-3 5-8 5-10 2M110 94c3 5 8 5 10 2" fill="none" stroke="#302038" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M110 118c-8-10-22-12-26-4-3 7 6 14 17 11 4-1 7-4 9-7ZM110 118c8-10 22-12 26-4 3 7-6 14-17 11-4-1-7-4-9-7Z" fill="#b983ff" stroke="#302038" stroke-width="2.4"/>
        <circle cx="110" cy="118" r="5" fill="#ff9ac7" stroke="#302038" stroke-width="2"/>
      </svg>`;
      return t.content.firstChild;
    }
    if (key === 'quesadillas') {
      t.innerHTML = `<svg viewBox="0 0 220 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Quesadillas">
        <ellipse cx="110" cy="130" rx="80" ry="20" fill="#efe3ff" stroke="#302038" stroke-width="3"/>
        <path d="M46 118a62 56 0 0 1 106-38Z" fill="#f7c86b" stroke="#302038" stroke-width="3" transform="rotate(-12 100 100)"/>
        <path d="M64 126a62 56 0 0 1 112-26Z" fill="#ffd98a" stroke="#302038" stroke-width="3"/>
        <path d="M76 118c16-4 32 6 48-2s30 4 44-4" fill="none" stroke="#fff3b5" stroke-width="7" stroke-linecap="round"/>
        <path d="M166 130c-5-8-16-10-20-3-3 6 4 12 13 9 3-1 6-3 7-6ZM166 130c5-8 16-10 20-3 3 6-4 12-13 9-3-1-6-3-7-6Z" fill="#ff9ac7" stroke="#302038" stroke-width="2.2"/>
        <circle cx="166" cy="130" r="4" fill="#302038"/>
      </svg>`;
      return t.content.firstChild;
    }
    return null;
  }

  function renderReasons() {
    const list = document.getElementById('reasons-list');
    list.replaceChildren();
    REASONS.forEach((text) => list.appendChild(makeEl('li', '', text)));
  }

  function openLightbox(title, text, src, svgKey) {
    lbTitle.textContent = title;
    lbText.textContent = text;
    lbContent.replaceChildren();
    if (src) {
      const img = document.createElement('img');
      img.src = src;
      img.alt = title;
      lbContent.appendChild(img);
    } else if (svgKey) {
      lbContent.appendChild(makeSVG(svgKey));
    } else {
      lbContent.appendChild(makeEl('span', '', 'Espacio listo para la foto'));
    }
    lightbox.showModal();
  }

  function renderPhotos() {
    const grid = document.getElementById('photos-grid');
    grid.replaceChildren();
    PHOTOS.forEach((photo) => {
      const card = makeEl('div', 'photo-card');
      const src = resolvedPhotos[photo.id];
      const slot = makeEl('button', `photo-slot${src ? ' has-img' : ''}`);
      slot.type = 'button';
      if (src) {
        const img = document.createElement('img');
        img.src = src;
        img.alt = photo.label;
        slot.appendChild(img);
      } else {
        slot.textContent = photo.label;
      }
      slot.addEventListener('click', () => openLightbox(photo.label, photo.label, src, null));

      card.append(slot, makeEl('span', 'photo-label', photo.label));
      grid.appendChild(card);
    });
  }

  function renderMemories() {
    const grid = document.getElementById('memories-grid');
    grid.replaceChildren();
    MEMORIES.forEach((mem) => {
      if (mem.noPhoto) {
        const card = makeEl('div', 'memory-card no-photo');
        const body = makeEl('div', 'memory-body');
        body.append(makeEl('h3', '', mem.title), makeEl('p', '', mem.desc));
        card.appendChild(body);
        grid.appendChild(card);
        return;
      }

      const card = makeEl('div', 'memory-card');
      const src = resolvedMemories[mem.id];
      const media = makeEl('button', 'memory-media');
      media.type = 'button';
      if (src) {
        const img = document.createElement('img');
        img.src = src;
        img.alt = mem.title;
        media.appendChild(img);
      } else if (mem.svgKey) {
        media.appendChild(makeSVG(mem.svgKey));
      } else {
        media.textContent = mem.hint;
      }
      media.addEventListener('click', () => openLightbox(mem.title, mem.desc, src, mem.svgKey));

      const body = makeEl('div', 'memory-body');
      body.append(makeEl('h3', '', mem.title), makeEl('p', '', mem.desc));

      card.append(media, body);
      grid.appendChild(card);
    });
  }

  function probeAssets() {
    PHOTOS.forEach((p) => {
      const img = new Image();
      img.onload = () => {
        resolvedPhotos[p.id] = p.src;
        renderPhotos();
      };
      img.src = p.src;
    });

    MEMORIES.forEach((m) => {
      if (m.defaultArt) resolvedMemories[m.id] = m.defaultArt;
      if (m.optionalSrc) {
        const img = new Image();
        img.onload = () => {
          resolvedMemories[m.id] = m.optionalSrc;
          renderMemories();
        };
        img.src = m.optionalSrc;
      }
    });
  }

  document.getElementById('lightbox-close').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.close();
  });

  probeAssets();
  renderReasons();
  renderPhotos();
  renderMemories();
})();
