import test from 'node:test';
import assert from 'node:assert/strict';
import {coverCrop,clipPolygon,polygonArea,inside,actionsFor,regions} from '../assets/js/pixi-study-geometry.mjs';

test('cover mapping matches native object-position at desktop, portrait and short landscape',()=>{
  const crop=(w,h,pos,iw=1586,ih=992)=>{const r={left:0,top:56,width:w,height:h};return coverCrop(r,r,iw,ih,pos);};
  const desktop=crop(1280,844,'50% 52%');
  assert.ok(Math.abs(desktop.x-.0257077628)<1e-8);assert.equal(desktop.height,1);
  const mobile=crop(390,788,'77% 50%',960,601);
  assert.ok(Math.abs(mobile.x-.53142092322)<1e-8);assert.equal(mobile.height,1);
  const landscape=crop(844,334,'50% 52%');
  assert.ok(Math.abs(landscape.y-.19099774499)<1e-8);assert.equal(landscape.width,1);
  // A bottom-origin scale changes the actual image box, which is part of mapping.
  const source=coverCrop({left:0,top:56,width:844,height:334},{left:-84.4,top:-10.8,width:1012.8,height:400.8},1586,992,'50% 52%');
  assert.ok(source.width<landscape.width);assert.ok(source.height<landscape.height);
});

test('polygon clipping computes actual visible area, not coarse sample overestimates',()=>{
  const square=[[0,0],[1,0],[1,1],[0,1]];
  assert.equal(polygonArea(clipPolygon({x:.5,y:.5,width:1,height:1},square)),.25);
  assert.equal(polygonArea(clipPolygon({x:2,y:0,width:1,height:1},square)),0);
  assert.equal(inside([.5,.5],square),true);assert.equal(inside([2,.5],square),false);
  assert.deepEqual(square,[[0,0],[1,0],[1,1],[0,1]],'clipping does not mutate source masks');
});

test('water actions disappear when only an unusable portrait sliver is visible',()=>{
  for(const [w,h,pos,expected] of [[1280,844,'50% 52%',true],[390,788,'77% 50%',false],[320,512,'77% 50%',false],[844,334,'50% 52%',true]]){
    const rect={left:0,top:56,width:w,height:h},crop=coverCrop(rect,rect,1586,992,pos),actions=actionsFor(crop);
    assert.equal(actions.availableActions.includes('water'),expected,w+' water availability');
    assert.equal(actions.availableActions.includes('lamp'),true);assert.equal(actions.availableActions.includes('breeze'),true);
    if(actions.water)assert.ok(inside(actions.water,regions.lake)||inside(actions.water,regions.lakeFar));
  }
});
