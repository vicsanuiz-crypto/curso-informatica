/* Niveles de los cursos que el docente asigna a cada alumno desde el panel.
   Lo cargan index.html (app del alumnado) y panel.html (panel docente).
   Para añadir un nivel nuevo basta con añadir una entrada a «lista». */
const NIVELES = {
  ia: { campo: "nivelIA", def: 1, lista: [
    { k: 1, t: ["Nivel 1", "Level 1"], blocks: ["N1"] },
    { k: 2, t: ["Nivel 2", "Level 2"], blocks: ["N2"] },
    { k: 3, t: ["Nivel 3", "Level 3"], blocks: ["N3"] }
  ] },
  esp: { campo: "nivelEsp", def: "INI", lista: [
    { k: "INI", t: ["Inicial", "Beginner"], blocks: ["L", "H", "HR"] },
    { k: "A1", t: ["A1", "A1"], blocks: ["A1", "A1R"] },
    { k: "A2", t: ["A2", "A2"], blocks: ["A2", "A2R", "D2"] },
    { k: "CCSE", t: ["CCSE", "CCSE"], blocks: ["CC", "CS"] },
    { k: "B1", t: ["B1", "B1"], blocks: ["B1", "DB1"] }
  ] }
};
// El valor si es un nivel de ese curso; si no (o el curso no tiene niveles), null
function nivelValido(c, v){ const N = NIVELES[c]; return N && N.lista.some(x => x.k === v) ? v : null; }
// Bloques del nivel k (o del nivel por defecto si k es null); null si el curso no tiene niveles
function bloquesDeNivel(c, k){ const N = NIVELES[c]; if (!N) return null; const x = N.lista.find(l => l.k === (k == null ? N.def : k)) || N.lista.find(l => l.k === N.def); return x.blocks.slice(); }
// Nombre del nivel [español, inglés] o null
function nombreNivel(c, k){ const N = NIVELES[c], x = N && N.lista.find(l => l.k === k); return x ? x.t : null; }
