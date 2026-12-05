/* Placement public : aucune donnée de réservation. */
(function (root) {
  'use strict';
  const columns = Object.freeze(['Blé', 'Orge', 'Colza', 'Betterave', 'Tournesol']);
  function lookup(code) {
    if (typeof code !== 'string' || !/^[1-5][1-5][1-6]$/.test(code.trim())) return null;
    const [column, row, seat] = Array.from(code.trim(), Number);
    if (column === 3 && row === 5) return null;
    return { table: columns[column - 1] + ' ' + row, column, row, seat };
  }
  function codeFor(table, seat) {
    if (typeof table !== 'string') return null;
    const label = table.trim().match(/^(Blé|Orge|Colza|Betterave|Tournesol) ([1-5])$/);
    if (!label || !Number.isInteger(seat)) return null;
    const code = String(columns.indexOf(label[1]) + 1) + label[2] + seat;
    return lookup(code) ? code : null;
  }
  root.SaintEloiSeatCode = Object.freeze({ columns, lookup, codeFor });
})(typeof window === 'object' ? window : globalThis);
