/*
 * script.js
 *
 * Este archivo controla la interactividad de la página: genera la lista de invitados,
 * permite arrastrarlos y soltarlos sobre el plano y guarda la posición de cada
 * invitado en el almacenamiento local del navegador para que la organización se
 * mantenga al recargar la página.
 */

// Lista predeterminada de invitados. Modifica esta lista para personalizar los nombres.
const defaultGuests = [
  "ALEGRIA CAMPUZANO",
  "ALEGRIA VELEZ",
  "ALEJANDRA RIVAS",
  "ALEJANDRA NUÑEZ",
  "ALEX KRATOCHVILE",
  "AMELIA GRANDA",
  "ANA GARCIA",
  "ANITA NARVAEZ",
  "ANA BELEN BERMEO",
  "ANA LUCIA BERMEO",
  "ANDREA SEGOVIA",
  "ANDREA MALDONADO",
  "ANDREA MANTILLA",
  "ANDRES IZURIETA",
  "ANTONIA CARRION",
  "ANTONIO VASCONEZ",
  "ARIANA GRILLO",
  "ARMANDO FLORES",
  "BEGOÑA LEIVA",
  "BERTHA BORJA",
  "BLANCA MANCERO",
  "CAMILA PAZMIÑO",
  "CAMILA PROCEL",
  "CAMILA CADENA",
  "CAMILA GUARDERAS",
  "CARIDAD BERMEO",
  "CARLOS MARTIN SARZOSA",
  "CARMEN CORAL",
  "CARMEN VÁSCONEZ",
  "CAROLINA BERMEO",
  "CAROLINA VELASCO",
  "CAYETANO BERMEO",
  "CLAUDIA SEGOVIA",
  "CLAUDIA GARCIA SEGOVIA",
  "CRISTINA FLORES",
  "CRISTINA MANCERO",
  "DANIEL STREUBEL",
  "DANIEL VASQUEZ",
  "DANIEL PINTO",
  "DARIO GARCIA",
  "DAVID GARCIA",
  "DAVID BERGER",
  "DAVID MANCERO",
  "DAVID VITERI",
  "DIEGO BERMEO",
  "DOLORES FLORES",
  "DOMENICA RUEDA",
  "EDUARDO HERODIER",
  "ELENA ABASCAL",
  "ELIZABETH TERAN",
  "EMILIA ALVAREZ",
  "EMILIA FLORES",
  "EMILIO ARRIETA",
  "ENITA BERMEO",
  "ERIKA ROSALES",
  "ESTEBAN BERMEO",
  "ESTEBAN GARCIA",
  "ESTEBAN BERMEO SEVILLA",
  "FABIAN GARNIER",
  "ANA JULIA GUZMÁN",
  "FELIPE GARCIA",
  "FELIPE LARREA",
  "FELIPE GARCIA SEGOVIA",
  "FERNANDO GARZA",
  "FRANCISCO CASILLAS",
  "FRANCISCO VILLACRESES",
  "GABRIEL GARCIA",
  "GABRIELA MURRAY",
  "GABRIELA ULLOA",
  "GABRIELA IZURIETA",
  "GABRIELA MALO",
  "GIL BERMEO",
  "GINA VILLAREAL",
  "GLORIA DORADO",
  "GONZALO COBA",
  "HERNANDO RICO",
  "HUBERT OLBRICH",
  "HUGO ERAZO",
  "ILEANA BRUNA",
  "IÑIGO CARRILLO",
  "ISABEL TABORGA",
  "IVAN BELTRAN",
  "JACOBO CAMPUZANO",
  "JAEL ALVAREZ",
  "JAIME BENITEZ",
  "JAVIER MONTERROSA",
  "JESSICA BOLAÑOS",
  "JIMENA DEL SOLAR",
  "JOAQUIN ARRIETA",
  "JORGE BERMEO",
  "JOSE ESTEFAN",
  "JOSE MALO",
  "JOSE GARCIA",
  "JOSE RAMIREZ",
  "JUAN CARLOS ESPINOSA",
  "JUAN DIEGO BERMEO",
  "JUAN FRANCISCO BERMEO",
  "JUAN JAVIER GARCIA GUZMAN",
  "JUAN JORGE VILLOTA",
  "JUAN JOSÉ JARRÍN",
  "JUAN MARTIN FLORES",
  "JUAN MIGUEL GARCIA",
  "JULIA ARGUIÑANO",
  "KAROLA BOLAÑOS",
  "KATRINA RAWSON-MACKENZIE",
  "KEVIN WRIGHT",
  "LUCAS OUTUMURO",
  "LUCAS BERMEO",
  "LUCIA LANDIVAR",
  "LUIS MIGUEL BERMEO",
  "LUISA CADENA",
  "MANUEL SANMARTIN",
  "MANUEL JARAMILLO",
  "MARGARITA ORMAZA",
  "MARO CHRONOPOULOU",
  "MARIA SORIA",
  "MARIA ALEJANDRA BAZANTE",
  "MARIA AUGUSTA ORMAZA",
  "MARIA CLARA GUZMAN",
  "MARIA DE LOURDES MANCERO",
  "MARIA ELENA HOLGUIN",
  "MARIA EMILIA MOYANO",
  "MARIA ESTHER VASCONEZ",
  "MARIA FERNANDA ORMAZA",
  "MARIA ISABEL SEVILLA",
  "MARIA MERCEDES MONTALVO",
  "MARIA PAULA CARRILLO",
  "MARIA ZULEMA PACHECO",
  "MARIELENA MACIAS",
  "MARINA PUIGVENTOS",
  "MARTA WROBLEWSKA",
  "MARTHA DE GUZMAN",
  "MARTIN LOOR",
  "MARTIN CORDOVEZ",
  "MARTIN SANCHEZ",
  "MARTIN GARCIA GUZMAN",
  "MARTIN GARCIA",
  "MATEO DAVILA",
  "MATIAS DIB",
  "MICHAEL ROGERS",
  "MIGUEL GARCIA",
  "MONICA JARRIN",
  "MONICA PAZ Y MIÑO",
  "MONICA BERMEO",
  "NICOLAS BERMEO",
  "NICOLE MUÑOZ",
  "NICOLE DEL ALCAZAR",
  "NIEVES NAVARRETE",
  "PALOMA PIERINI",
  "PAMELA SALAZAR",
  "PAOLA CHIRIBOGA",
  "PAULA CASTILLO",
  "PAZ BERMEO",
  "PEDRO BARROS",
  "PERLA SANCHEZ",
  "PIERRE ZAGDOUN",
  "RAFAEL BERMEO",
  "RAFAELA BERMEO",
  "REGINA FLORES",
  "RICARDO VIEJO",
  "RICARDO CORAL",
  "ROBERTO PARRA",
  "RODRIGO JIMENEZ",
  "ROSA SEVILLA",
  "RYDER SEAMONS",
  "SARA BERMEO",
  "SEBASTIAN BERMEO",
  "SEBASTIAN CORTEZ",
  "SERGEY KATZ",
  "SILVANA ROMERO",
  "SOFIA SERRANO",
  "STEPHANIE SLOAN",
  "STEPHANIE CAÑAR",
  "TATI ALVAREZ",
  "TATIANA COSTA",
  "TREVOR HILTZ",
  "VERONICA BERMEO",
  "WENDY BUSTAMANTE",
  "XIMENA SANCHEZ",
  "DANIELA BELTRÁN",
  "FANNY ROMÁN",
  "IVÁN DARÍO BOTERO",
  "ASTRID SOLANO",
  "LAURA BOTERO Y NOVIO",
  "CAMILA CRUZ",
  "MARÍA PAULA DURÁN",
  "MAURICIO  BERMEO",
  "DAVID ZAMBRANO",
  "DIANA PONCE",
  "ALEXIS COSTA",
  "HIJA ALEXIS COSTA",
  "ALFONSO DARQUEA",
  "ESPOSA ALFONSO DARQUEA",
  "ANDRES AGUILAR",
  "ESPOSA ANDRÉS AGUILAR",
  "ANTONIO HOLGUIN",
  "PAREJA DE ANTONIO HOLGUIN",
  "FABIÃN MORA ALBAN",
  "PAREJA DE FABIÃN MORA ALBAN",
  "FERNANDO VILLACRESES",
  "PAREJA DE FERNANDO VILLACRESES",
  "FRANCISCO SALGADO E IVON PARDO",
  "PAREJA DE FRANCISCO SALGADO E IVON PARDO",
  "GONZALO LEON",
  "IVANA DACARETT",
  "JONNY SAA",
  "PAREJA DE JONNY SAA",
  "JOSE LUIS VITERI",
  "PAREJA DE JOSE LUIS VITERI",
  "JUAN CARLOS BERMEO",
  "ARIEL MANTILLA",
  "PABLO RIVADENEIRA",
  "PAREJA DE PABLO RIVADENEIRA",
  "RAUL AULESTIA  EDDY AUZ",
  "PAREJA DE RAUL AULESTIA  EDDY AUZ",
  "SEBASTIAN PUENTE",
  "KAROL THOMPSON",
  "SEBASTIAN SUASNAVAS",
  "PAREJA DE SEBASTIAN SUASNAVAS",
  "ISABEL CALISTO",
  "PAREJA DE ISABEL CALISTO",
  "SOLEDAD CALISTO",
  "PAREJA DE SOLEDAD CALISTO",
  "ESTEBAN CANDO",
  "PAREJA DE ESTEBAN CANDO",
  "ESTEBAN BERMEO VALENCIA",
  "CAROLINA REYES",
  "JUAN JOSÉ MUÑOZ",
  "DANIELA CASTILLO",
  "MARIO SALVADOR",
  "ANA REDROBÁN",
  "SAMANTHA AGUILAR"
];

// ---------------------------------------------------------------------------
// Configuración de mesas y asignaciones

// Constantes: número de mesas y número de asientos por mesa
const TABLE_COUNT = 23;
const SEATS_PER_TABLE = 10;

/*
 * Definición de la distribución de mesas por filas. Cada subarray representa
 * una fila en el plano y contiene los índices de las mesas (0‑basado) en
 * el orden en que se mostrará. Esta disposición sigue aproximadamente la
 * distribución del plano original para una visualización más intuitiva,
 * pero mantiene la misma distancia y tamaño para todas las mesas.  Las filas
 * contienen 4, 4, 5, 5 y 5 mesas respectivamente (4+4+5+5+5=23).
 */
//
// Disposición de las mesas en filas.
//
// Cada subarreglo representa una fila en el plano. Los valores son los índices
// de las mesas (0‑basado). El orden de estas filas y los índices de las mesas
// se han elegido para aproximar el plano original: hay dos filas de 4 mesas
// y tres filas de 5 mesas. La primera fila comienza en la parte superior del
// plano cerca de la pared, la segunda justo debajo, y así sucesivamente
// hasta la última fila.  Al renderizar, reservaremos un margen a la izquierda
// para representar el escenario y pista de baile.
const layoutRows = [
  [4, 3, 2, 1],         // Fila superior: mesas 5, 4, 3, 2
  [0, 5, 6, 7],         // Segunda fila: mesas 1, 6, 7 (novios), 8
  [12, 11, 10, 9, 8],   // Tercera fila: mesas 13, 12, 11, 10, 9
  [13, 14, 15, 16, 17], // Cuarta fila: mesas 14, 15, 16, 17, 18
  [22, 21, 20, 19, 18]  // Fila inferior: mesas 23, 22, 21, 20, 19
];

/*
 * Forma de cada mesa. Algunas mesas son redondas y otras rectangulares en el
 * plano original. Para simplificar la experiencia y lograr un estilo
 * uniforme y amigable, todos los asientos se disponen de manera circular
 * alrededor de la mesa, independientemente de su forma real. Sin embargo,
 * se proporciona este array por si se desea implementar lógica de forma
 * específica en el futuro. Los valores permitidos son 'round' o 'rect'.
 */
const tableShapes = [
  'round', // Mesa 1
  'round', // Mesa 2
  'rect',  // Mesa 3
  'round', // Mesa 4
  'rect',  // Mesa 5
  'rect',  // Mesa 6
  'round', // Mesa 7 (mesa de novios)
  'rect',  // Mesa 8
  'round', // Mesa 9
  'rect',  // Mesa 10
  'round', // Mesa 11
  'rect',  // Mesa 12
  'round', // Mesa 13
  'rect',  // Mesa 14
  'round', // Mesa 15
  'rect',  // Mesa 16
  'round', // Mesa 17
  'rect',  // Mesa 18
  'rect',  // Mesa 19
  'rect',  // Mesa 20
  'rect',  // Mesa 21
  'rect',  // Mesa 22
  'rect'   // Mesa 23
];

/*
 * Número de puestos por mesa.
 *
 * Según el plano original, la mesa de los novios (mesa 7, índice 6) tiene 18
 * puestos. Todas las demás mesas tienen 10 puestos. Si se desea
 * modificar la capacidad de una mesa en particular, se puede ajustar el
 * número correspondiente en esta lista.
 */
const tableSeatCounts = [
  10, // Mesa 1
  10, // Mesa 2
  10, // Mesa 3
  10, // Mesa 4
  10, // Mesa 5
  10, // Mesa 6
  18, // Mesa 7: 18 puestos
  10, // Mesa 8
  10, // Mesa 9
  10, // Mesa 10
  10, // Mesa 11
  10, // Mesa 12
  10, // Mesa 13
  10, // Mesa 14
  10, // Mesa 15
  10, // Mesa 16
  10, // Mesa 17
  10, // Mesa 18
  10, // Mesa 19
  10, // Mesa 20
  10, // Mesa 21
  10, // Mesa 22
  10  // Mesa 23
];

// Colores pastel para las mesas. Cada mesa obtendrá un color distinto de esta
// lista para dar una apariencia más divertida y fácil de distinguir. Si
// hubiera más mesas que colores disponibles, los colores se reutilizarán.
const tableColors = [
  '#FFB3BA', '#FFDFBA', '#FFFFBA', '#BAFFC9', '#BAE1FF',
  '#C4DEF6', '#F6BDF6', '#F6EABF', '#BFF6BF', '#F6BFDA',
  '#D9E2F3', '#E6C1F8', '#FDE6B6', '#D5F5E3', '#F6D2DB',
  '#CDEAF6', '#F3CCE7', '#FFF0B3', '#B3FFF5', '#F4C4C4',
  '#C4F4D9', '#C4D9F4', '#EFD5F2'
];

// Posiciones de las mesas en el plano. En esta nueva versión calculamos
// dinámicamente las posiciones para distribuir las mesas en una cuadrícula
// regular. La cantidad de columnas se puede ajustar modificando
// LAYOUT_COLUMNS. El tamaño y los márgenes se calculan de forma que
// todas las mesas se repartan equitativamente en el espacio disponible.
const LAYOUT_COLUMNS = 5;

// Estructura de asignaciones por mesa: cada clave es el índice de mesa y el
// valor es un array de longitud SEATS_PER_TABLE con los ids de los invitados
// o null si el asiento está libre.
let tableAssignments = {};
// Mapeo de invitados a su mesa y asiento actual, para evitar duplicados al
// mover a un invitado de una mesa a otra.
let guestAssignment = {};

// Inválido: ID del invitado que se está arrastrando actualmente.
// Utilizado para permitir asignar haciendo clic en un asiento o mesa cuando
// el evento de soltar no se activa correctamente. Se actualiza en
// handleGuestDragStart y handleSeatDragStart y se restablece al finalizar
// el arrastre.
let currentDraggedGuestId = null;

// Carga las asignaciones desde localStorage
// Si el script se actualiza (p. ej. se cambia la cantidad de puestos por mesa o la distribución
// de las mesas), asignamos un número de versión para limpiar las asignaciones almacenadas.
const CURRENT_VERSION = '4';
try {
  if (localStorage.getItem('tableAssignmentsVersion') !== CURRENT_VERSION) {
    localStorage.removeItem('tableAssignments');
    localStorage.setItem('tableAssignmentsVersion', CURRENT_VERSION);
  }
} catch (e) {
  // Si el acceso a localStorage falla, simplemente ignoramos la versión
}
try {
  tableAssignments = JSON.parse(localStorage.getItem('tableAssignments')) || {};
  guestAssignment = {};
  // Asegura que todas las mesas existan y tengan el número correcto de asientos
  for (let i = 0; i < TABLE_COUNT; i++) {
    const seatCount = tableSeatCounts[i] || SEATS_PER_TABLE;
    if (!Array.isArray(tableAssignments[i])) {
      tableAssignments[i] = new Array(seatCount).fill(null);
    } else {
      // Completa con nulls si faltan asientos; recorta si hay de más
      if (tableAssignments[i].length < seatCount) {
        while (tableAssignments[i].length < seatCount) {
          tableAssignments[i].push(null);
        }
      } else if (tableAssignments[i].length > seatCount) {
        tableAssignments[i] = tableAssignments[i].slice(0, seatCount);
      }
    }
    // Construye guestAssignment inverso
    tableAssignments[i].forEach((guestId, seatIndex) => {
      if (guestId !== null && guestId !== undefined) {
        guestAssignment[guestId] = { table: i, seat: seatIndex };
      }
    });
  }
} catch (err) {
  // Inicializa estructuras vacías en caso de error
  tableAssignments = {};
  for (let i = 0; i < TABLE_COUNT; i++) {
    const seatCount = tableSeatCounts[i] || SEATS_PER_TABLE;
    tableAssignments[i] = new Array(seatCount).fill(null);
  }
  guestAssignment = {};
}

// Elimina las asignaciones antiguas basadas en cuadrícula, si existen
try {
  localStorage.removeItem('seatAssignments');
} catch (e) {
  // ignorar errores
}

// Al cargar el DOM construimos la interfaz
document.addEventListener('DOMContentLoaded', () => {
  const guestsContainer = document.getElementById('guests');
  // El contenedor de mesas ya no existe, ya que las mesas se dibujan sobre el plano
  const assignmentTableBody = document.querySelector('#assignment-table tbody');
  const exportButton = document.getElementById('export-button');
  const exportImageButton = document.getElementById('export-image-button');
  const floorPlan = document.getElementById('floor-plan');
  const floorPlanWrapper = document.getElementById('floor-plan-wrapper');
  const zoomRange = document.getElementById('zoom-range');
  const guestPanel = document.getElementById('guest-panel');

  // Configurar zoom inicial del plano
  if (zoomRange) {
    floorPlan.style.transform = 'scale(' + parseFloat(zoomRange.value) + ')';
    zoomRange.addEventListener('input', (e) => {
      const zoomValue = parseFloat(e.target.value);
      floorPlan.style.transform = 'scale(' + zoomValue + ')';
    });
  }

  // Panning mediante arrastre con el mouse
  let isPanning = false;
  let startX, startY, scrollLeft, scrollTop;
  floorPlanWrapper.addEventListener('mousedown', (e) => {
    // sólo drag izquierdo
    if (e.button !== 0) return;
    isPanning = true;
    floorPlanWrapper.classList.add('panning');
    startX = e.clientX;
    startY = e.clientY;
    scrollLeft = floorPlanWrapper.scrollLeft;
    scrollTop = floorPlanWrapper.scrollTop;
  });
  document.addEventListener('mousemove', (e) => {
    if (!isPanning) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    floorPlanWrapper.scrollLeft = scrollLeft - dx;
    floorPlanWrapper.scrollTop = scrollTop - dy;
  });
  document.addEventListener('mouseup', () => {
    if (isPanning) {
      isPanning = false;
      floorPlanWrapper.classList.remove('panning');
    }
  });
  floorPlanWrapper.addEventListener('mouseleave', () => {
    if (isPanning) {
      isPanning = false;
      floorPlanWrapper.classList.remove('panning');
    }
  });

  // Permitir que los eventos de arrastre pasen al interior del plano
  // Si no se llama preventDefault en dragover sobre el plano, el drop
  // no se activará en los elementos hijos (mesas o asientos). Esta
  // función garantiza que se pueda soltar un invitado en cualquier
  // punto del plano.
  if (floorPlan) {
    floorPlan.addEventListener('dragover', (e) => {
      e.preventDefault();
    });
  }

  // Construye la lista de invitados disponibles (no asignados)
  const guests = defaultGuests.map((name, index) => ({ id: index.toString(), name }));
  function renderGuests() {
    guestsContainer.innerHTML = '';
    guests.forEach((guest) => {
      if (guestAssignment[guest.id] !== undefined) return; // skip assigned
      const li = document.createElement('li');
      li.textContent = guest.name;
      li.classList.add('guest');
      li.setAttribute('draggable', 'true');
      li.dataset.id = guest.id;
      li.addEventListener('dragstart', handleGuestDragStart);
      li.addEventListener('dragend', handleDragEnd);
      guestsContainer.appendChild(li);
    });
  }

  // Construye las mesas con sus asientos
  function renderTables() {
    // Referencia al plano donde se insertarán las mesas
    const floorPlanEl = document.getElementById('floor-plan');
    // Elimina mesas previas de la versión anterior
    floorPlanEl.querySelectorAll('.table').forEach((el) => el.remove());
    // Calcular altura de filas y márgenes. Utilizamos un margen vertical fijo
    // para separar las filas y hacemos que todas las mesas tengan un tamaño
    // uniforme (cuadrado) igual a la altura de la fila. El tamaño se calcula
    // para que todas las filas ocupen el espacio disponible de forma homogénea.
    const rowCount = layoutRows.length;
    const verticalMargin = 4; // porcentaje de margen superior e inferior por fila
    // Reservamos un margen a la izquierda para el escenario y pista de baile. Este margen
    // deja un espacio libre que simula el área de tarima y pista de baile en el plano.
    const leftMargin = 30;    // porcentaje del ancho reservado a la izquierda
    const rowHeight = (100 - (rowCount + 1) * verticalMargin) / rowCount;
    const tableSize = rowHeight; // Ancho y alto iguales para todas las mesas

    layoutRows.forEach((rowTables, rowIndex) => {
      const numTables = rowTables.length;
      const horizontalMargin = 3; // margen horizontal entre mesas
      const totalMargin = (numTables + 1) * horizontalMargin;
      // Ancho disponible dentro de la zona utilizable (restando el margen izquierdo)
      const availableWidth = 100 - leftMargin;
      const cellWidth = (availableWidth - totalMargin) / numTables;
      rowTables.forEach((tableIndex, colIndex) => {
        const left = leftMargin + horizontalMargin + colIndex * (cellWidth + horizontalMargin) + (cellWidth - tableSize) / 2;
        const top = verticalMargin + rowIndex * (rowHeight + verticalMargin);
        // Crea el contenedor de la mesa
        const tableEl = document.createElement('div');
        tableEl.classList.add('table');
        // Guarda la forma de la mesa en un atributo de datos para poder aplicar
        // estilos específicos (redonda vs rectangular)
        tableEl.dataset.shape = tableShapes[tableIndex];
        tableEl.dataset.tableIndex = tableIndex.toString();
        // Establece la forma de la mesa (round o rect) según la configuración
        tableEl.dataset.shape = tableShapes[tableIndex];
        tableEl.style.left = left + '%';
        tableEl.style.top = top + '%';
        tableEl.style.width = tableSize + '%';
        tableEl.style.height = tableSize + '%';
        // Eventos de arrastre: permitir soltar un invitado sobre el contenedor
        tableEl.addEventListener('dragover', (e) => {
          e.preventDefault();
        });
        tableEl.addEventListener('drop', (e) => {
          e.preventDefault();
          const guestId = e.dataTransfer.getData('guest-id');
          if (!guestId) return;
          assignGuestToTable(guestId, tableIndex);
        });
        // Permitir asignar mediante clic en el contenedor de la mesa cuando
        // se esté arrastrando un invitado. Si no se arrastra a nadie, no hace nada.
        tableEl.addEventListener('click', (e) => {
          // Evita que el clic en un asiento se propague hasta el contenedor
          if (e.target.classList && e.target.classList.contains('seat')) return;
          if (currentDraggedGuestId) {
            assignGuestToTable(currentDraggedGuestId, tableIndex);
            currentDraggedGuestId = null;
          }
        });
        // Crea el círculo central y el número de mesa
        const circleEl = document.createElement('div');
        circleEl.classList.add('table-circle');
        // Asigna un color distintivo a la mesa
        const color = tableColors[tableIndex % tableColors.length];
        circleEl.style.borderColor = color;
        // Hacemos el fondo ligeramente translúcido para dar un efecto suave
        circleEl.style.backgroundColor = hexToRGBA(color, 0.15);
        tableEl.appendChild(circleEl);
        const numberEl = document.createElement('div');
        numberEl.classList.add('table-number');
        numberEl.textContent = (parseInt(tableIndex, 10) + 1).toString();
        // El número hereda el color de la mesa para mayor cohesión
        numberEl.style.color = color;
        tableEl.appendChild(numberEl);
        // Crea los asientos para la mesa
        createSeatsForTable(tableEl, parseInt(tableIndex, 10));
        // Agrega la mesa al plano
        floorPlanEl.appendChild(tableEl);
      });
    });
  }

  /**
   * Crea y posiciona los asientos para una mesa concreta de forma circular.
   * @param {HTMLElement} seatsContainer - contenedor (.seats-grid) donde se insertan los asientos
   * @param {number} tableIndex - índice de la mesa
   */
  function createSeatsForTable(overlayEl, tableIndex) {
    // El contenedor de la mesa se pasa como overlayEl (en la nueva versión
    // overlayEl es el propio elemento .table). Se limpia cualquier asiento
    // existente para volver a generarlos.
    overlayEl.querySelectorAll('.seat').forEach((el) => el.remove());
    const seatCount = tableSeatCounts[tableIndex] || SEATS_PER_TABLE;
    // Determina la forma de la mesa (round o rect)
    const shape = tableShapes[tableIndex] || 'round';
    // Selecciona el color de la mesa para aplicar a sus asientos
    const color = tableColors[tableIndex % tableColors.length];
    // Función auxiliar para crear un asiento y configurar sus eventos y estilo
    const createSeat = (seatIndex, leftPercent, topPercent, seatSize) => {
      const seatEl = document.createElement('div');
      seatEl.classList.add('seat');
      seatEl.dataset.tableIndex = tableIndex.toString();
      seatEl.dataset.seatIndex = seatIndex.toString();
      seatEl.style.width = seatSize + '%';
      seatEl.style.height = seatSize + '%';
      seatEl.style.left = leftPercent + '%';
      seatEl.style.top = topPercent + '%';
      // Establecer color de borde y fondo con transparencia según ocupación
      seatEl.style.borderColor = color;
      const occupied = tableAssignments[tableIndex][seatIndex] !== null && tableAssignments[tableIndex][seatIndex] !== undefined;
      const occupancyAlpha = occupied ? 0.35 : 0.12;
      seatEl.style.backgroundColor = hexToRGBA(color, occupancyAlpha);
      const guestId = tableAssignments[tableIndex][seatIndex];
      if (guestId !== null && guestId !== undefined) {
        seatEl.classList.add('occupied');
        seatEl.dataset.guestId = guestId;
        // Agrega el nombre abreviado del invitado
        const seatNameEl = document.createElement('span');
        seatNameEl.classList.add('seat-name');
        const fullName = defaultGuests[parseInt(guestId, 10)];
        seatNameEl.textContent = getInitials(fullName);
        seatNameEl.title = fullName;
        seatEl.appendChild(seatNameEl);
        // Permitir arrastrar la silla para mover al invitado
        seatEl.setAttribute('draggable', 'true');
        seatEl.addEventListener('dragstart', handleSeatDragStart);
      }
      // Permitir soltar invitados en asientos específicos
      seatEl.addEventListener('dragover', (e) => {
        e.preventDefault();
      });
      seatEl.addEventListener('drop', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const newGuestId = e.dataTransfer.getData('guest-id');
        if (!newGuestId) return;
        assignGuestToSeat(newGuestId, tableIndex, seatIndex);
      });
      // Permitir asignar mediante clic cuando se arrastra un invitado
      seatEl.addEventListener('click', (e) => {
        e.stopPropagation();
        if (seatEl.classList.contains('occupied')) {
          if (!currentDraggedGuestId) {
            // Elimina al invitado de la mesa y lo devuelve a la lista
            const gid = tableAssignments[tableIndex][seatIndex];
            if (gid !== null && gid !== undefined) {
              removeGuestFromTable(tableIndex, seatIndex, gid);
            }
          } else {
            assignGuestToSeat(currentDraggedGuestId, tableIndex, seatIndex);
            currentDraggedGuestId = null;
          }
        } else {
          if (currentDraggedGuestId) {
            assignGuestToSeat(currentDraggedGuestId, tableIndex, seatIndex);
            currentDraggedGuestId = null;
          }
        }
      });
      overlayEl.appendChild(seatEl);
    };
    // Lógica para mesas rectangulares: posiciones predefinidas a lo largo del perímetro
    if (shape === 'rect') {
      const seatSize = 14;
      const positions = [
        { left: 15, top: 0 },   // asiento 0 (arriba)
        { left: 50, top: 0 },   // asiento 1 (arriba)
        { left: 85, top: 0 },   // asiento 2 (arriba)
        { left: 100, top: 25 }, // asiento 3 (derecha)
        { left: 100, top: 75 }, // asiento 4 (derecha)
        { left: 85, top: 100 }, // asiento 5 (abajo)
        { left: 50, top: 100 }, // asiento 6 (abajo)
        { left: 15, top: 100 }, // asiento 7 (abajo)
        { left: 0, top: 75 },   // asiento 8 (izquierda)
        { left: 0, top: 25 }    // asiento 9 (izquierda)
      ];
      for (let j = 0; j < seatCount; j++) {
        const pos = positions[j % positions.length];
        // Ajustar para centrar la silla según su tamaño
        const leftPercent = pos.left - seatSize / 2;
        const topPercent = pos.top - seatSize / 2;
        createSeat(j, leftPercent, topPercent, seatSize);
      }
      return;
    }
    // Mesas redondas (u otras formas): distribución circular
    let seatSizePercent;
    let radiusPercent;
    if (seatCount >= 13) {
      seatSizePercent = 10; // mesas grandes tienen sillas pequeñas
      radiusPercent = 45;
    } else {
      seatSizePercent = 14; // mesas de 10 tienen sillas más grandes
      radiusPercent = 42;
    }
    for (let j = 0; j < seatCount; j++) {
      const angle = (2 * Math.PI * j) / seatCount - Math.PI / 2;
      const leftPercent = 50 + radiusPercent * Math.cos(angle) - seatSizePercent / 2;
      const topPercent = 50 + radiusPercent * Math.sin(angle) - seatSizePercent / 2;
      createSeat(j, leftPercent, topPercent, seatSizePercent);
    }
  }

  // Actualiza la tabla de asignaciones a la derecha
  function updateAssignmentTable() {
    if (!assignmentTableBody) return;
    assignmentTableBody.innerHTML = '';
    for (let i = 0; i < TABLE_COUNT; i++) {
      const seatCount = tableSeatCounts[i] || SEATS_PER_TABLE;
      for (let j = 0; j < seatCount; j++) {
        const guestId = tableAssignments[i][j];
        if (guestId !== null && guestId !== undefined) {
          const tr = document.createElement('tr');
          const tdTable = document.createElement('td');
          tdTable.textContent = i + 1;
          const tdName = document.createElement('td');
          tdName.textContent = defaultGuests[parseInt(guestId, 10)];
          tr.appendChild(tdTable);
          tr.appendChild(tdName);
          assignmentTableBody.appendChild(tr);
        }
      }
    }
  }

  // Exporta un archivo CSV con las asignaciones actuales
  if (exportButton) {
    exportButton.addEventListener('click', () => {
      let csvContent = 'Mesa,Invitado\n';
      for (let i = 0; i < TABLE_COUNT; i++) {
        const seatCount = tableSeatCounts[i] || SEATS_PER_TABLE;
        for (let j = 0; j < seatCount; j++) {
          const guestId = tableAssignments[i][j];
          if (guestId !== null && guestId !== undefined) {
            const name = defaultGuests[parseInt(guestId, 10)];
            csvContent += `${i + 1},${name}\n`;
          }
        }
      }
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'asignaciones.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  // Exporta la imagen del seating chart utilizando html2canvas
  if (exportImageButton) {
    exportImageButton.addEventListener('click', () => {
      const target = document.getElementById('floor-plan');
      if (!target || typeof html2canvas === 'undefined') return;
      // Genera una captura con mayor escala para mejor resolución
      html2canvas(target, { scale: 3, useCORS: true, backgroundColor: null }).then((canvas) => {
        const link = document.createElement('a');
        link.download = 'seating-chart.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
      });
    });
  }

  // Función para asignar un invitado a la primera silla libre de una mesa
  function assignGuestToTable(guestId, tableIndex) {
    const seatCount = tableSeatCounts[tableIndex] || SEATS_PER_TABLE;
    // Busca la primera silla vacía
    for (let seatIndex = 0; seatIndex < seatCount; seatIndex++) {
      if (tableAssignments[tableIndex][seatIndex] === null || tableAssignments[tableIndex][seatIndex] === undefined) {
        assignGuestToSeat(guestId, tableIndex, seatIndex);
        // Limpiar la referencia actual de arrastre tras la asignación
        currentDraggedGuestId = null;
        return;
      }
    }
    // Si no hay sillas libres, no se realiza la asignación
  }

  // Función para asignar un invitado a una silla específica de una mesa
  function assignGuestToSeat(guestId, tableIndex, seatIndex) {
    // Si el invitado ya está asignado a otra silla, lo removemos primero
    if (guestAssignment[guestId]) {
      const prevTable = guestAssignment[guestId].table;
      const prevSeat = guestAssignment[guestId].seat;
      if (prevTable !== tableIndex || prevSeat !== seatIndex) {
        // Elimina de la mesa anterior
        tableAssignments[prevTable][prevSeat] = null;
      }
    }
    // Si la silla objetivo está ocupada por otro invitado, lo eliminamos
    const existingGuestId = tableAssignments[tableIndex][seatIndex];
    if (existingGuestId !== null && existingGuestId !== undefined && existingGuestId !== guestId) {
      tableAssignments[tableIndex][seatIndex] = null;
      delete guestAssignment[existingGuestId];
    }
    // Actualiza la estructura de asignaciones
    tableAssignments[tableIndex][seatIndex] = guestId;
    guestAssignment[guestId] = { table: tableIndex, seat: seatIndex };
    // Actualiza el almacenamiento local
    updateLocalStorage();
    // Vuelve a pintar la interfaz
    renderGuests();
    renderTables();
    updateAssignmentTable();
    // Limpia la referencia del invitado arrastrado
    currentDraggedGuestId = null;
  }

  // Elimina a un invitado de una mesa específica
  function removeGuestFromTable(tableIndex, seatIndex, guestId) {
    tableAssignments[tableIndex][seatIndex] = null;
    delete guestAssignment[guestId];
    updateLocalStorage();
    renderGuests();
    renderTables();
    updateAssignmentTable();
  }

  // Maneja el inicio del arrastre desde la lista de invitados
  function handleGuestDragStart(e) {
    const id = e.currentTarget.dataset.id;
    currentDraggedGuestId = id;
    e.dataTransfer.setData('guest-id', id);
  }

  // Maneja el inicio del arrastre desde un asiento ocupado
  function handleSeatDragStart(e) {
    const guestId = e.currentTarget.dataset.guestId;
    const tableIndex = e.currentTarget.dataset.tableIndex;
    const seatIndex = e.currentTarget.dataset.seatIndex;
    currentDraggedGuestId = guestId;
    e.dataTransfer.setData('guest-id', guestId);
    e.dataTransfer.setData('from-table-index', tableIndex);
    e.dataTransfer.setData('from-seat-index', seatIndex);
  }

  // Maneja el fin del arrastre (para resetear estilos si se necesitara)
  function handleDragEnd(e) {
    // No limpiamos currentDraggedGuestId aquí para permitir asignar con un clic
    // El valor se restablecerá en assignGuestToSeat/assignGuestToTable
  }

  // Permitir eliminar un asiento soltándolo de vuelta en el panel de invitados
  guestPanel.addEventListener('dragover', (e) => {
    e.preventDefault();
  });
  guestPanel.addEventListener('drop', (e) => {
    e.preventDefault();
    const guestId = e.dataTransfer.getData('guest-id');
    const fromTable = e.dataTransfer.getData('from-table-index');
    const fromSeat = e.dataTransfer.getData('from-seat-index');
    if (guestId && fromTable !== '' && fromSeat !== '') {
      // Elimina la asignación de la mesa y devuelve al invitado
      removeGuestFromTable(parseInt(fromTable, 10), parseInt(fromSeat, 10), guestId);
    }
  });

  // Al cargar la página renderiza todo
  renderGuests();
  renderTables();
  updateAssignmentTable();
});

// Guarda las asignaciones en localStorage
function updateLocalStorage() {
  localStorage.setItem('tableAssignments', JSON.stringify(tableAssignments));
}

// Obtiene las iniciales o primeras palabras de un nombre completo para mostrar en el asiento
function getInitials(fullName) {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length >= 2) {
    return parts[0] + ' ' + parts[1][0] + '.';
  }
  return parts[0];
}

// Convierte un color hexadecimal a una representación rgba con opacidad.
// hex debe tener el formato "#RRGGBB". El parámetro alpha es un número
// entre 0 y 1 que indica la transparencia (0 = transparente, 1 = opaco).
function hexToRGBA(hex, alpha) {
  const bigint = parseInt(hex.replace('#', ''), 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return 'rgba(' + r + ', ' + g + ', ' + b + ', ' + alpha + ')';
}