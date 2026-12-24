// Extract pure logic from index.html and verify it. Run: node tests/test.js
const fs=require('fs'),path=require('path'),assert=require('assert');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const m=html.match(/\/\/PURE_START([\s\S]*?)\/\/PURE_END/);
assert.ok(m,'PURE block not found');
const {totalShares,computeOwnership,pricePerShare,applyRound,optionPoolShares,dilutionPercent,vestingShares,waterfall,validateHolder,formatNum}=new Function(m[1]+';return {totalShares,computeOwnership,pricePerShare,applyRound,optionPoolShares,dilutionPercent,vestingShares,waterfall,validateHolder,formatNum}')();

const h=[{name:'A',shares:600,pref:0},{name:'B',shares:400,pref:100}];
assert.strictEqual(totalShares(h),1000);
assert.strictEqual(computeOwnership(h)[0].pct,60);
assert.strictEqual(pricePerShare(1000000,1000),1000);
const r=applyRound(h,'C',250,2);assert.strictEqual(r.raised,500);assert.strictEqual(r.totalShares,1250);assert.strictEqual(r.investorPct,20);
assert.strictEqual(optionPoolShares(h,20),250);
assert.ok(Math.abs(dilutionPercent(60,48)-20)<1e-9);
assert.strictEqual(vestingShares(1000,6,12,48),0);assert.strictEqual(vestingShares(1000,24,12,48),500);
const w=waterfall(1100,h);assert.strictEqual(w[1].prefPaid,100);assert.ok(Math.abs(w.reduce((s,x)=>s+x.total,0)-1100)<1e-9);
assert.strictEqual(validateHolder({name:' X ',shares:1}),true);assert.strictEqual(validateHolder({name:'',shares:1}),false);
assert.strictEqual(formatNum(1234.5),'1,234.5');

console.log('All captable-steroid tests passed');
