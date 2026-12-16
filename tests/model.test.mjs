import test from 'node:test';
import assert from 'node:assert/strict';
import { counts, csvText, dateKey, filterApplications, seedApplications, shiftedDate, upcoming, validUrl, weeklyActivity } from '../src/app/core/model.ts';

const demo = seedApplications();
test('seed contains 12 distinct records and all stages', () => {
  assert.equal(demo.length, 12);
  assert.equal(new Set(demo.map(a => a.id)).size, 12);
  assert.equal(counts(demo).reduce((sum, row) => sum + row.count, 0), 12);
  assert.ok(counts(demo).every(row => row.count > 0));
});
test('search is case-insensitive and combines stage and mode', () => {
  assert.equal(filterApplications(demo,'northSTAR','Interview','Remote').length,1);
  assert.equal(filterApplications(demo,'northstar','Offer','Remote').length,0);
  assert.equal(filterApplications(demo,' no such company ','','').length,0);
});
test('filter returns newest first without changing source', () => {
  const before=demo.map(a=>a.id);
  const result=filterApplications(demo,'','','');
  assert.ok(result.every((a,i)=>i===0 || a.date<=result[i-1].date));
  assert.deepEqual(demo.map(a=>a.id),before);
});
test('upcoming ignores past interviews and non-interview stages', () => {
  const now=new Date(2026,0,10,10);
  const records=[
    {...demo[0],interview:'2026-01-12T09:00',status:'Interview'},
    {...demo[1],interview:'2026-01-11T09:00',status:'Interview'},
    {...demo[2],interview:'2026-01-09T09:00',status:'Interview'},
    {...demo[3],interview:'2026-01-13T09:00',status:'Offer'}
  ];
  assert.deepEqual(upcoming(records,now).map(a=>a.id),[demo[1].id,demo[0].id]);
});
test('weekly activity includes six disjoint weeks and excludes future dates', () => {
  const today=new Date(2026,0,10,12);
  const rows=[0,-6,-7,-41,-42,1].map((n,i)=>({...demo[i],date:shiftedDate(n,today)}));
  const weeks=weeklyActivity(rows,today);
  assert.deepEqual(weeks.map(w=>w.count),[1,0,0,0,1,2]);
  assert.equal(dateKey(today),'2026-01-10');
});
test('empty workspace counts and weeks are zero', () => {
  assert.ok(counts([]).every(s=>s.count===0));
  assert.ok(weeklyActivity([]).every(w=>w.count===0));
  assert.equal(upcoming([]).length,0);
});
test('CSV escaping and spreadsheet formula protection', () => {
  const csv=csvText([{...demo[0],company:'=1+1',notes:'Line one, "quoted"\nLine two'}]);
  assert.ok(csv.includes('"\'=1+1"'));
  assert.ok(csv.includes('"Line one, ""quoted""\nLine two"'));
  assert.ok(csv.startsWith('company,role,location,mode,source,status,date,interview,url,notes'));
});
test('link validation accepts only HTTP(S) absolute links', () => {
  for(const v of ['','http://example.com','https://example.com/jobs'])assert.ok(validUrl(v));
  for(const v of ['javascript:alert(1)','file:///tmp/x','example.com','data:text/html,test'])assert.ok(!validUrl(v));
});
