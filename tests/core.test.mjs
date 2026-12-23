import {test} from 'node:test';import assert from 'node:assert';
import {parseCsv,validateBatch,dryRun,auditorExport,hashCommit} from '../src/core.js';
const csv=`employee,wallet,amount
An,0x1111111111111111111111111111111111111111,1200
Binh,0x2222222222222222222222222222222222222222,950`;
test('parse',()=>assert.equal(parseCsv(csv).length,2));
test('valid pass',()=>{const r=dryRun(parseCsv(csv));assert.equal(r.verdict,'PASS');assert.equal(r.total,2150);});
test('invalid wallet fails',()=>assert.ok(validateBatch([{employee:'X',wallet:'bad',amount:1}]).length));
test('duplicate wallet fails',()=>assert.ok(validateBatch(parseCsv(csv.replaceAll('2','1'))).some(e=>e.includes('duplicate'))));
test('public view hides amount',()=>{const r=dryRun(parseCsv(csv));assert.equal(r.receipts[0].publicView.amount,undefined);});
test('auditor export rows',()=>assert.equal(auditorExport(dryRun(parseCsv(csv))).split('\n').length,2));
test('commitment stable',()=>assert.equal(hashCommit('a'),hashCommit('a')));
test('zero amount fails',()=>assert.ok(validateBatch([{employee:'X',wallet:'0x'+'1'.repeat(40),amount:0}]).length));
