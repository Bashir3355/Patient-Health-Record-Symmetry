// node test tool
import test from 'node:test'; 
import assert from "node:assert";
// import functions from the source file.
import { buildList, ishealthRecordSymmetric } from '../src/healthRecord.js';
 // helper to test arrays quickly.
 const check = (input, expected) => {
  assert.strictEqual(ishealthRecordSymmetric(buildList(input)), expected); // build the list and check the result.
};

//normal case 1: odd symmetric list.
test('odd length symmetric record', () => { // test case for odd length symmetric list.
  check([90, 100, 90], true); // should return true.
});
// normal case 2: even symmetric list.
test('even length symmetric record', () => { // test case for even length symmetric list.
  check([80, 95, 95, 80], true); // should return true.
});
//normal case 3: list is not symmetric.
test('not symmetric record', () => { // test case for non-symmetric list.
  check([70, 85, 90], false); // should return false.
});
// edge case 1: empty list is symmetric.
test('empty record', () => { // test case for empty list.
  check([], true); // should return true.
});
// edge case 2: one value is symmetric.
test('single metric record', () => { // test case for single node list.
  check([100], true); // should return true.
});
 // edge case 3: two different values is not symmetric.
test('two different metrics record', () => { // test case for two node list with different values.
  check([100, 110], false); // should return false.
});