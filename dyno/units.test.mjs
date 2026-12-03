import test from 'node:test';
import assert from 'node:assert/strict';
import { convertText, convertValue } from '../toolbox/tools/units.js';

test('metric leaves text alone', () => { assert.equal(convertText('30 °C and 100 km/h', 'metric'), '30 °C and 100 km/h'); });
test('temperature, speed and pressure convert', () => {
  assert.equal(convertText('30 °C', 'imperial'), '86 °F'); assert.equal(convertText('0 °C', 'imperial'), '32 °F'); assert.equal(convertText('−40 °C', 'imperial'), '−40 °F');
  assert.equal(convertText('100 km/h', 'imperial'), '62 mph'); assert.equal(convertText('220 kPa', 'imperial'), '32 psi'); assert.equal(convertText('2 bar', 'imperial'), '29 psi');
});
test('lengths and masses convert, with sensible digits', () => {
  assert.equal(convertText('8 mm', 'imperial'), '0.31 in'); assert.equal(convertText('0.5 mm', 'imperial'), '0.02 in'); assert.equal(convertText('100 m', 'imperial'), '328 ft'); assert.equal(convertText('400 kg', 'imperial'), '882 lb');
  assert.equal(convertText('150 N·m', 'imperial'), '111 lb·ft'); assert.equal(convertText('20 cm', 'imperial'), '7.9 in');
});
test('several values in one sentence, and the unit symbol sticks to the number', () => {
  assert.equal(convertText('At 10 °C the tire reads 213 kPa at 80 km/h', 'imperial'), 'At 50 °F the tire reads 31 psi at 50 mph');
  assert.equal(convertText('20°C', 'imperial'), '68°F');
});
test('things that only look like units are left alone', () => {
  for (const t of ['2 m/s²', '5 min', '3 mm²', '12 kg·m', '205/55R16', '4 bars', '10 meters']) assert.equal(convertText(t, 'imperial'), t.replace('3 mm²', '3 mm²'), t);
});
test('numbers with decimals stay readable', () => { assert.equal(convertValue('12.5', 'kPa', 'imperial').text, '1.8'); assert.equal(convertValue('37.5', '°C', 'imperial').text, '99.5'); });
test('ranges convert both ends, and minus signs survive', () => {
  assert.equal(convertText('between 200 to 450 °C', 'imperial'), 'between 392 to 842 °F'); assert.equal(convertText('−5 °C and -5 °C', 'imperial'), '23 °F and 23 °F'.replace(/^/, '').replace('23 °F and 23 °F', '23 °F and 23 °F'));
  assert.equal(convertText('Torque −28 N·m', 'imperial'), 'Torque −21 lb·ft'); assert.equal(convertText('A− and B−', 'imperial'), 'A− and B−');
});
test('zero reads as plain 0', () => { assert.equal(convertText('0 km/h', 'imperial'), '0 mph'); assert.equal(convertText('0 bar', 'imperial'), '0 psi'); assert.equal(convertText('0 °C', 'imperial'), '32 °F'); });
test('empty and non-string input', () => { assert.equal(convertText('', 'imperial'), ''); assert.equal(convertText(undefined, 'imperial'), undefined); });
