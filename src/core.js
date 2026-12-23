// Payroll Dry-Run Studio core: simulate AnomaPay-style private payroll batches.
// No real settlement: AnomaPay settlement needs Heliax backend credentials (disclosed).
export function hashCommit(s){let h=5381;for(const c of s)h=((h<<5)+h+c.charCodeAt(0))>>>0;return 'cmt_'+h.toString(16).padStart(8,'0');}
export function parseCsv(text){const [head,...rows]=text.trim().split(/\r?\n/);const cols=head.split(',').map(s=>s.trim());
 return rows.filter(r=>r.trim()).map(r=>{const v=r.split(',').map(s=>s.trim());const o={};cols.forEach((c,i)=>o[c]=v[i]??'');return o;});}
export function validateBatch(rows){const errors=[];const seen=new Set();
 rows.forEach((r,i)=>{const n=i+2;
  if(!r.employee)errors.push(`row ${n}: missing employee`);
  if(!/^0x[0-9a-fA-F]{40}$/.test(r.wallet||''))errors.push(`row ${n}: invalid wallet`);
  if(!(Number(r.amount)>0))errors.push(`row ${n}: amount must be > 0`);
  if(seen.has(r.wallet))errors.push(`row ${n}: duplicate wallet`);seen.add(r.wallet);});
 return errors;}
export function dryRun(rows,{token='USDT',batchId='BATCH-001'}={}){const errors=validateBatch(rows);
 const receipts=rows.map((r,i)=>({id:`${batchId}-${String(i+1).padStart(3,'0')}`,employee:r.employee,
  amount:Number(r.amount),token,wallet:r.wallet,
  commitment:hashCommit(`${batchId}|${r.employee}|${r.amount}|${r.wallet}`),
  publicView:{commitment:hashCommit(`${batchId}|${r.employee}|${r.amount}|${r.wallet}`),status:'shielded'},
  auditorView:{employee:r.employee,amount:Number(r.amount),token}}));
 const total=receipts.reduce((a,r)=>a+r.amount,0);
 return {batchId,token,errors,receipts,total,count:receipts.length,
  verdict:errors.length?'FAIL':'PASS',
  privacy:{publicSees:'commitments + batch total only',employeeSees:'own receipt',auditorSees:'selective disclosure export'}};}
export function auditorExport(run){return run.receipts.map(r=>`${r.id},${r.auditorView.employee},${r.auditorView.amount},${r.token},${r.commitment}`).join('\n');}
