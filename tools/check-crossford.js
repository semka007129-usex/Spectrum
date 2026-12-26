// Run from the project root with node tools/check-crossford.js.
"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const source = fs.readFileSync(path.join(__dirname, "../web/js/crossford.js"), "utf8");
const ctx = { SP: { pages: {}, i18n: {}, store: {data: {games: {crossford: {}}}} } };
vm.runInNewContext(source.replace(/\}\)\(\);\s*$/, "globalThis.bank = puzzles; globalThis.build = layout; })();"), ctx);
for (const lang of ["ru", "en"]) {
  const games = ctx.bank[lang];
  const alphabet = lang === "en" ? /^[A-Z]+$/ : /^[А-ЯЁ]+$/;
  assert.equal(games.length, 50);
  assert.equal(new Set(games.map(s => s[0])).size, 50);
  const grids = {};
  ctx.SP.store.data.games.crossford[lang] = { grids };
  ctx.SP.i18n.language = lang;
  assert.equal(ctx.SP.crossfordProgress(), 0);
  let total = 0, crossings = 0;
  games.forEach(([title, entries], n) => {
    const {cells, words, byPosition} = ctx.build([title, entries]);
    const expected = new Set();
    assert.equal(words.length, 10 + Math.floor(n / 10) * 2, title);
    assert.ok([0,1].every(d => words.filter(w => w.down === d).length >= 4), title);
    assert.equal(new Set(entries.map(e => e[3])).size, words.length, title);
    assert.equal(new Set(entries.map(e => e[4])).size, words.length, title);
    entries.forEach(([x, y, down, answer, question], j) => {
      assert.match(answer, alphabet, title);
      assert.ok(answer.length > 2 && question.length > 15, title);
      const word = words[j];
      assert.equal(word.cells.map(c => c.letter).join(""), answer, title);
      assert.equal(word.number, word.cells[0].number, title);
      assert.ok(!new RegExp("(^|[^А-ЯЁA-Z])" + answer + "([^А-ЯЁA-Z]|$)", "u").test(question.toUpperCase()), title + " " + answer);
      expected.add([y * 100 + x, down, answer].join("/"));
    });
    const connected = new Set([words[0]]);
    connected.forEach(w => w.cells.forEach(c => c.words.forEach(other => connected.add(other))));
    assert.equal(connected.size, words.length, title);
    // Every adjacent run of two or more cells must have exactly one corresponding clue.
    const runs = new Set();
    cells.forEach(cell => {
      assert.equal(new Set(cell.words.map(w => w.down)).size, cell.words.length, title);
      if (cell.words.length === 2) ++crossings;
      for (const step of [1, 100]) {
        if (byPosition.has(cell.key - step)) continue;
        let str = "";
        for (let k = cell.key; byPosition.has(k); k += step) str += byPosition.get(k).letter;
        if (str.length > 1) runs.add([cell.key, +(step === 100), str].join("/"));
      }
    });
    assert.deepEqual(runs, expected, title);
    grids[n] = cells.map(c => c.letter).join("").replaceAll("Ё", "Е");
    assert.equal(ctx.SP.crossfordProgress(), n + 1);
    total += words.length;
  });
  grids[0] = "." + grids[0].slice(1);
  assert.equal(ctx.SP.crossfordProgress(), 49);
  console.log(lang, games.length, "crosswords,", total, "words,", crossings, "crossings");
}
