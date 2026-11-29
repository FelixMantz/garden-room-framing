import assert from 'node:assert/strict';
import test,{after} from 'node:test';
import {createServer} from 'vite';
const vite=await createServer({configFile:false,appType:'custom',server:{middlewareMode:true,hmr:false}});
const {defaultSettings}=await vite.ssrLoadModule('/app/framing.ts');
const {bathroomModel}=await vite.ssrLoadModule('/app/bathroom.ts');
after(()=>vite.close());
test('finished bathroom clear space and divider butt lengths close exactly',()=>{
 const b=bathroomModel(defaultSettings());
 assert.equal(b.rightFinish-b.leftFinish,1500);assert.equal(b.frontFinish-b.rearFinish,800);
 assert.equal(b.frontLength,1600);assert.equal(b.sideLength,825);
 assert.equal(b.soleTop,47);
 assert.equal(b.studCut,2263);
 assert.equal(b.jambCut,2116.5);
 assert.equal(b.soleTop+b.studCut+b.timberThickness,b.top);
});
test('floor PIR panels and timber supports cover slab infill without panel overlaps',()=>{
 const s=defaultSettings(),b=bathroomModel(s);
 for(const [i,p] of b.panels.entries()){
 assert.ok(p.w>0&&p.w<=2400&&p.h>0&&p.h<=1200);
 for(const q of b.panels.slice(i+1))assert.ok(Math.min(p.x+p.w,q.x+q.w)<=Math.max(p.x,q.x)||Math.min(p.y+p.h,q.y+q.h)<=Math.max(p.y,q.y));
 }
 const area=b.panels.reduce((a,p)=>a+p.w*p.h,0)+75*b.doorStart+75*(b.frontInner-b.doorEnd)+75*(s.brickInternalLength-b.leftOuter);
 assert.equal(area,s.brickInternalLength*s.brickInternalDepth);
});
test('686 door lining and full-width corner posts fit the short-wall junction',()=>{
 const b=bathroomModel(defaultSettings());
 assert.equal(b.roughWidth,757);assert.equal(b.centreOffset,34);
 assert.equal(b.doorLining,30);assert.equal(b.roughWidth-2*b.fittingGap,752);
 assert.equal(b.doorStart-b.rearStud,68);
 assert.equal(b.hingePostStart-b.rearStud,21);
 assert.equal(b.doorEnd,b.frontInner);
 assert.equal(b.headerCut,804);
 const [end,rotated]=b.cornerPosts;
 assert.equal(end.y,rotated.y);
 assert.equal(end.x+end.w,rotated.x);
 assert.deepEqual([end.w,end.h,rotated.w,rotated.h],[47,75,75,47]);
 assert.equal(b.jambCut+b.soleTop,b.roughHead);
 assert.equal(b.roughHead+47+b.crippleCut,b.plateBottom);
});

test('roof-height enclosure meets the rafter underside and keeps the flat ceiling',()=>{
 for(const roofPitch of [20,25,35]){
  const s={...defaultSettings(),roofPitch},b=bathroomModel(s),rise=Math.tan(roofPitch*Math.PI/180);
  assert.ok(Math.abs(b.sideRoofRear-b.top)<1e-8);
  assert.ok(Math.abs(b.frontRoofTop-b.top-(b.frontOuter-b.rearStud)*rise)<1e-8);
  assert.ok(Math.abs(b.sideRoofFront-b.frontRoofShort)<1e-8);
  assert.equal(b.ceilingUnderside-b.ffl,2100);
  assert.ok(b.ceilingUnderside<b.top);
  assert.ok(b.upperStuds.every(p=>p.shortCut>0&&p.cut>p.shortCut));
 }
});
test('oak tie penetration follows the roof grid and retains the lower bathroom doorway',()=>{
 const s=defaultSettings(),b=bathroomModel(s);
 assert.deepEqual(b.enclosureTies,[{x:250,w:100,bottom:2357,depth:100}]);
 assert.ok(b.upperStuds.every(p=>b.enclosureTies.every(t=>p.x+p.w<=t.x||p.x>=t.x+t.w)));
 assert.equal(b.roughWidth,757);assert.equal(b.door,686);
 const shifted=bathroomModel({...s,tieCount:5,tieEvery:2});
 assert.deepEqual(shifted.enclosureTies.map(t=>t.x),[650]);
 assert.ok(shifted.enclosureTies.every(t=>t.bottom===b.top));
});
