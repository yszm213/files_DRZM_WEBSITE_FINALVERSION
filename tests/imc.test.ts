import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculerImc } from '../src/scripts/imc.ts';

test('catégories et seuils', () => {
  const cat = (p: string, t: string) => {
    const r = calculerImc(p, t);
    assert.ok(r.ok);
    return r.categorie;
  };
  assert.equal(cat('50', '1.75'), 'sous-poids'); // 16,3
  assert.equal(cat('75', '1.75'), 'normal'); // 24,5
  assert.equal(cat('85', '1.75'), 'surpoids'); // 27,8
  assert.equal(cat('100', '1.75'), 'obesite'); // 32,7
});

test('taille en cm et virgule décimale', () => {
  const r = calculerImc('75', '175');
  const s = calculerImc('75', '1,75');
  assert.ok(r.ok && s.ok);
  assert.equal(r.imc, 24.5);
  assert.equal(s.imc, 24.5);
  assert.match(r.message, /^Votre IMC est de 24,5\./);
});

test('saisies vides ou absurdes refusées', () => {
  assert.equal(calculerImc('', '1.75').ok, false);
  assert.equal(calculerImc('75', 'abc').ok, false);
  assert.equal(calculerImc('5', '1.75').ok, false);
});
