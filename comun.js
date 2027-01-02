(function () {
  var fmt = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
  var pct = function (x) { return x.toFixed(2).replace('.', ',') + ' %'; };
  var anios = function (d) { return '~' + (d / 365.25).toFixed(1).replace('.', ',') + ' años'; };
  var DIA = 86400000;
  var hoy = new Date();
  var san = Math.floor((Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()) - Date.UTC(2018, 5, 2)) / DIA);
  var COL = { PSOE: '#B3121F', PP: '#1F4E8C', UCD: '#2E7D32' };
  var $ = function (id) { return document.getElementById(id); };

  // Fecha de la barra superior
  var meses = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  var dias = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
  if ($('fecha')) $('fecha').textContent = dias[hoy.getDay()] + ', ' + hoy.getDate() + ' de ' + meses[hoy.getMonth()] + ' de ' + hoy.getFullYear();

  // Pie de todas las páginas: coletilla en rojo tras la frase en tagalo
  var pie = document.querySelector('footer.pie span');
  if (pie) pie.insertAdjacentHTML('beforeend', ', <span style="color:var(--rojo)">o lo que aquí diríamos: ¡¿Pero esto qué es?!</span>');

  // Banderas de las 17 comunidades y las 2 ciudades autónomas
  var B = [
    ['Andalucía','linear-gradient(#0F7A3A 0 33.3%, #FFFFFF 33.3% 66.6%, #0F7A3A 66.6%)'],
    ['Aragón','repeating-linear-gradient(#F6C700 0 11.11%, #C8102E 11.11% 22.22%)'],
    ['Asturias','linear-gradient(90deg, transparent 44%, #F6C700 44% 52%, transparent 52%), linear-gradient(transparent 30%, #F6C700 30% 40%, transparent 40%), #0067B1'],
    ['Baleares','linear-gradient(#5B2C83, #5B2C83) 0 0 / 40% 56% no-repeat, repeating-linear-gradient(#F6C700 0 11.11%, #C8102E 11.11% 22.22%)'],
    ['Canarias','linear-gradient(90deg, #FFFFFF 0 33.3%, #0069B4 33.3% 66.6%, #F6C700 66.6%)'],
    ['Cantabria','linear-gradient(#FFFFFF 0 50%, #C8102E 50%)'],
    ['Castilla-La Mancha','linear-gradient(90deg, #A0153E 0 50%, #FFFFFF 50%)'],
    ['Castilla y León','conic-gradient(from 90deg at 50% 50%, #FFFFFF 0 90deg, #A0153E 90deg 180deg, #FFFFFF 180deg 270deg, #A0153E 270deg)'],
    ['Cataluña','repeating-linear-gradient(#F6C700 0 11.11%, #C8102E 11.11% 22.22%)'],
    ['C. Valenciana','linear-gradient(90deg, #0067B1 0 24%, transparent 24%), repeating-linear-gradient(#F6C700 0 11.11%, #C8102E 11.11% 22.22%)'],
    ['Extremadura','linear-gradient(#0F7A3A 0 33.3%, #FFFFFF 33.3% 66.6%, #1B1A17 66.6%)'],
    ['Galicia','linear-gradient(to top right, #FFFFFF 42%, #3A8FD0 42% 58%, #FFFFFF 58%)'],
    ['Madrid','radial-gradient(circle, #FFFFFF 0 1.6px, transparent 2px) center / 14% 40% repeat-x, #C8102E'],
    ['Murcia','#A0153E'],
    ['Navarra','#C8102E'],
    ['País Vasco','linear-gradient(90deg, transparent 45%, #FFFFFF 45% 55%, transparent 55%), linear-gradient(transparent 42%, #FFFFFF 42% 58%, transparent 58%), linear-gradient(to top right, transparent 46%, #0F7A3A 46% 54%, transparent 54%), linear-gradient(to bottom right, transparent 46%, #0F7A3A 46% 54%, transparent 54%), #C8102E'],
    ['La Rioja','linear-gradient(#C8102E 0 25%, #FFFFFF 25% 50%, #0F7A3A 50% 75%, #F6C700 75%)'],
    ['Ceuta','repeating-conic-gradient(#1B1A17 0 45deg, #FFFFFF 45deg 90deg)'],
    ['Melilla','#5FB4E6']
  ];
  if ($('banderas')) $('banderas').innerHTML = B.map(function (b) {
    return '<div class="bandera" title="' + b[0] + '"><i style="background:' + b[1] + '"></i><span>' + b[0] + '</span></div>';
  }).join('');

  // Retratos de la portada (las fotos van en la carpeta /fotos con estos nombres)
  var R = [
    ['Adolfo Suárez','UCD','1978–81','suarez'],
    ['Leopoldo Calvo-Sotelo','UCD','1981–82','calvo-sotelo'],
    ['Felipe González','PSOE','1982–96','gonzalez'],
    ['José María Aznar','PP','1996–2004','aznar'],
    ['José Luis R. Zapatero','PSOE','2004–11','zapatero'],
    ['Mariano Rajoy','PP','2011–18','rajoy'],
    ['Pedro Sánchez','PSOE','2018–hoy','sanchez']
  ];
  if ($('retratos')) $('retratos').innerHTML = R.map(function (r) {
    var c = COL[r[1]];
    return '<a class="retrato" href="dato.html"><div class="marco" style="border-color:' + c + '">' +
      '<img src="foto-' + r[3] + '.jpg" alt="' + r[0] + '" loading="lazy" onerror="this.replaceWith(\'[Foto]\')"></div>' +
      '<b>' + r[0] + '</b><small style="color:' + c + '">' + r[1] + ' · ' + r[2] + '</small></a>';
  }).join('');

  // Página del dato
  var L = [
    ['Felipe González','PSOE','1982–1996',4903],
    ['Pedro Sánchez','PSOE','2018–hoy',san],
    ['José María Aznar','PP','1996–2004',2904],
    ['José Luis Rodríguez Zapatero','PSOE','2004–2011',2804],
    ['Mariano Rajoy','PP','2011–2018',2355],
    ['Adolfo Suárez','UCD','1978*–1981',790],
    ['Leopoldo Calvo-Sotelo','UCD','1981–1982',644]
  ];
  var maxD = Math.max.apply(null, L.map(function (p) { return p[3]; }));
  var psoe = 4903 + 2804 + san, pp = 2904 + 2355, ucd = 790 + 644, total = psoe + pp + ucd;
  if ($('lista')) $('lista').innerHTML = L.map(function (p) {
    var c = COL[p[1]];
    return '<div class="fila"><span><b>' + p[0] + '</b> (' + p[1] + ') · ' + p[2] + '</span>' +
      '<span class="n" style="color:' + c + '">' + fmt(p[3]) + '</span>' +
      '<div class="barra-d"><div style="width:' + (p[3] / maxD * 100).toFixed(1) + '%;background:repeating-linear-gradient(45deg,' + c + ' 0 3px,#F3ECDD 3px 5px)"></div></div></div>';
  }).join('');
  if ($('partidos')) $('partidos').innerHTML = [['PSOE', psoe], ['PP', pp], ['UCD', ucd]].map(function (t) {
    return '<div class="partido" style="background:' + COL[t[0]] + '"><p style="font-size:16px;letter-spacing:.14em;font-weight:700">' + t[0] + '</p>' +
      '<p class="pct">' + pct(t[1] / total * 100) + '</p><p style="margin-top:6px;font-size:15px">' + fmt(t[1]) + ' días · ' + anios(t[1]) + '</p></div>';
  }).join('');
  var put = function (id, v) { if ($(id)) $(id).textContent = v; };
  put('bloqueIzq', fmt(psoe) + ' días (' + pct(psoe / total * 100) + ')');
  put('bloqueDer', fmt(pp + ucd) + ' días (' + pct((pp + ucd) / total * 100) + ')');
  put('trio', fmt(4903 + san + 2904));
  put('totalDemocracia', fmt(total));

  // Formularios: se envían a un Formulario de Google (GFORM). Sin él, se abre el correo.
  var GFORM = {
    accion: 'https://docs.google.com/forms/d/e/1FAIpQLSeSYktXHRC3Ip5lNl6h1K89SpENf-HW119DBnxIIuevryI3xA/formResponse',
    campos: { tipo: 'entry.1077641278', nombre: 'entry.456407858', email: 'entry.2131271427', localidad: 'entry.1318231711',
      ocupacion: 'entry.293052793', titulo: 'entry.122496863', opinion: 'entry.675233831', mensaje: 'entry.1901230410',
      fuente: 'entry.1775313358', acepto: 'entry.1958562971' }
  };
  var f = $('form-web');
  if (f) f.addEventListener('submit', function (e) {
    e.preventDefault();
    var fd = new FormData(f);
    if (fd.get('no-rellenar')) return;
    var listo = function () { f.classList.add('oculto'); $('gracias').classList.remove('oculto'); };
    if (GFORM.accion) {
      var cuerpo = new URLSearchParams();
      cuerpo.append(GFORM.campos.tipo, f.getAttribute('name'));
      Object.keys(GFORM.campos).forEach(function (k) { if (k !== 'tipo' && fd.get(k)) cuerpo.append(GFORM.campos[k], fd.get(k)); });
      fetch(GFORM.accion, { method: 'POST', mode: 'no-cors', body: cuerpo }).then(listo)
        .catch(function () { alert('No se ha podido enviar. Inténtelo de nuevo en unos minutos.'); });
    } else {
      var txt = []; fd.forEach(function (v, k) { if (k !== 'form-name' && k !== 'no-rellenar') txt.push(k + ': ' + v); });
      location.href = 'mailto:contacto@anotopat.site?subject=' + encodeURIComponent('Anotopat · ' + f.getAttribute('name')) + '&body=' + encodeURIComponent(txt.join('\n\n'));
    }
  });

  // Viñetas: basta con subir el dibujo con su nombre (vineta-....jpg). Si no está, no pasa nada.
  var V = {
    'prioridad-nacional': ['Una misma cola: emigrantes españoles de los años sesenta con maletas de cartón y trabajadores de hoy, ante una ventanilla', 'La cola es la misma. Cambian las maletas.'],
    'indultos': ['Dos políticos inventados en un balancín: el que está arriba firma perdones con una pluma gigante y el de abajo se escandaliza', 'Según le toque el asiento, firma o se escandaliza.'],
    'gaza-masacre-genocidio': ['Unos señores con paraguas esquivan un charco mientras una niña espera al otro lado con una olla vacía', 'El arte de no mojarse.'],
    'ego-te-absolvo': ['Un concejal inventado se confiesa ante un teléfono móvil gigante', 'Ego te absolvo. Siguiente publicación.'],
    'feijoo-guante-blanco': ['Un político de espaldas se prueba unos guantes blancos ante el espejo del sastre; cerca cuelgan unos guantes de boxeo', 'Traje de estreno o sentido de Estado: lo dirá el uso.'],
    'ayuso-sin-sanchez': ['Una boxeadora de espaldas, en guardia, mira el rincón vacío del cuadrilátero', 'El rincón de enfrente, vacío.'],
    'dignidad-sin-pasaporte': ['En un muelle, al amanecer, voluntarios reciben con mantas a personas recién llegadas', 'La dignidad no tiene pasaporte.'],
    'vox-buxade': ['Un inspector con lupa espera ante un archivador con llave; detrás se marchan varias personas', 'Enseñar los papeles antes de que los pidan.'],
    'barbastro-barbate': ['Una barca de pesca varada en la plaza nevada de un pueblo de montaña; un técnico corta una cinta de película', 'Un segundo, tres fotogramas y ningún mar.'],
    'justicia-pp-psoe': ['La Justicia, con los ojos vendados, sostiene un reloj enorme; dos equipos protestan a la vez', 'Los dos equipos protestan. El reloj sigue.'],
    'dato': ['Un sillón grande rodeado de siete relojes de arena de distinto tamaño', 'Mismo sillón, distinta arena.']
  };
  var conDibujo = function (k, fn) {
    var ext = ['jpg', 'png'], prueba = function () {
      var e = ext.shift(); if (!e) return;
      var i = new Image(); i.onload = function () { fn(i); }; i.onerror = prueba; i.src = 'vineta-' + k + '.' + e;
    }; prueba();
  };
  var pag = location.pathname.split('/').pop().replace('.html', ''), art = document.querySelector('article, .articulo-indultos');
  if (V[pag] && art) conDibujo(pag, function (i) {
    var g = document.createElement('figure'), c = document.createElement('figcaption');
    g.className = 'vin'; i.alt = V[pag][0]; c.textContent = V[pag][1] + ' Ilustración hecha con IA.';
    g.append(i, c); art.prepend(g);
  });
  if ($('noticias')) Object.keys(V).forEach(function (k) {
    var a = document.querySelector('.columnas a[href="' + k + '.html"], #verificaciones a[href="' + k + '.html"]');
    var caja = a && a.closest('.columnas > div, article'); if (!caja) return;
    conDibujo(k, function (i) {
      var n = document.createElement('a'); n.className = 'vin-p'; n.href = k + '.html'; n.tabIndex = -1; n.setAttribute('aria-hidden', 'true');
      i.alt = ''; i.className = 'v'; n.append(i); caja.classList.add('con-vin'); caja.prepend(n);
    });
  });
})();
