// Run from the project root with node tools/check-factoria.js.
"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const read = file => fs.readFileSync(path.join(__dirname, "../web", file), "utf8");
const ctx = {SP:{pages:{},store:{data:{games:{}}}}};
vm.runInNewContext(read("data/factoria-higher.js"),ctx);
vm.runInNewContext(read("js/factoria.js").replace(/\}\)\(\);\s*$/,"globalThis.basic={bank,topics}; })();"),ctx);
const seen = [new Set(),new Set()];
for (const {bank,topics} of [ctx.basic,ctx.SP.higherFacts]) {
  assert.equal(bank.length,100);
  assert.equal(topics.length,10);
  bank.forEach(([id,...versions],i)=>{
    assert.equal(id,i+1);
    assert.equal(versions.length,2);
    versions.forEach((v,lang)=>{
      const [question,,,,,fact] = v;
      assert.equal(v.length,6,question);
      assert.ok(v.every(s=>typeof s==="string" && s.trim()===s && s.length>0),question);
      assert.ok(question.includes("?") && fact.length>10,question);
      assert.equal(new Set(v.slice(1,5).map(s=>s.toLowerCase())).size,4,question);
      if (lang) assert.doesNotMatch(v.join(" "),/[а-яё]/i);
      assert(!seen[lang].has(question),question);
      seen[lang].add(question);
    });
  });
}
const games=ctx.SP.store.data.games;
games.factoria={done:[1,1,2,3,101,-1],repeat:[2,4]};
assert.equal(ctx.SP.factoriaProgress(),3);
games.factoria={basic:{done:[1,2]},higher:{done:[1,2,3]}};
assert.equal(ctx.SP.factoriaProgress(),5);
console.log("Factoria OK, 200 bilingual questions, distinct options and progress totals");
