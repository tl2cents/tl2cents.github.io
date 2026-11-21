/* Coordinates belong to the unchanged 1586x992 study artwork. */
export const regions = Object.freeze({
  lake: [[.245,.437],[.30,.419],[.345,.407],[.400,.403],[.386,.427],[.352,.446],[.307,.458],[.269,.463],[.248,.455]],
  lakeFar: [[.372,.370],[.421,.359],[.463,.362],[.485,.374],[.55,.389],[.548,.402],[.512,.402],[.466,.387],[.417,.382]],
  curtain: [[.777,.027],[.812,.027],[.813,.17],[.831,.35],[.843,.49],[.804,.523],[.768,.485],[.769,.36]],
  foliage: [[.01,.012],[.35,.012],[.286,.119],[.194,.226],[.073,.208],[.014,.249]],
  lamp: [.721,.518]
});

export function coverCrop(scene, image, naturalWidth, naturalHeight, objectPosition = '50% 50%') {
  const parts = objectPosition.split(/\s+/).map(value => parseFloat(value) / 100);
  const px = Number.isFinite(parts[0]) ? parts[0] : .5, py = Number.isFinite(parts[1]) ? parts[1] : .5;
  const scale = Math.max(image.width / naturalWidth, image.height / naturalHeight);
  const width = naturalWidth * scale, height = naturalHeight * scale;
  const left = image.left + (image.width - width) * px, top = image.top + (image.height - height) * py;
  return { x:(scene.left-left)/width, y:(scene.top-top)/height, width:scene.width/width, height:scene.height/height };
}
export function inside(point, polygon) {
  let hit = false;
  for (let i=0,j=polygon.length-1;i<polygon.length;j=i++) {
    const a=polygon[i],b=polygon[j];
    if ((a[1]>point[1]) !== (b[1]>point[1]) && point[0]<(b[0]-a[0])*(point[1]-a[1])/(b[1]-a[1])+a[0]) hit=!hit;
  }
  return hit;
}
export function clipPolygon(crop, polygon) {
  let result=polygon.map(point=>[...point]);
  for(const [axis,edge,sign] of [[0,crop.x,1],[0,crop.x+crop.width,-1],[1,crop.y,1],[1,crop.y+crop.height,-1]]) {
    const previous=result;result=[];
    for(let i=0;i<previous.length;i++) {
      const a=previous[(i+previous.length-1)%previous.length],b=previous[i];
      const aIn=(a[axis]-edge)*sign>=0,bIn=(b[axis]-edge)*sign>=0;
      if(aIn!==bIn){const t=(edge-a[axis])/(b[axis]-a[axis]);result.push([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])]);}
      if(bIn)result.push(b);
    }
  }
  return result;
}
export function polygonArea(polygon) {
  return Math.abs(polygon.reduce((sum,a,i)=>{const b=polygon[(i+1)%polygon.length];return sum+a[0]*b[1]-b[0]*a[1];},0))*.5;
}
export function visiblePoint(crop, polygon, minimum = .0006) {
  const clipped=clipPolygon(crop,polygon);
  if(polygonArea(clipped)<minimum)return null;
  const center=clipped.reduce((sum,p)=>[sum[0]+p[0]/clipped.length,sum[1]+p[1]/clipped.length],[0,0]);
  if(inside(center,polygon))return center;
  for(let y=0;y<32;y++)for(let x=0;x<32;x++){
    const p=[crop.x+(x+.5)*crop.width/32,crop.y+(y+.5)*crop.height/32];
    if(inside(p,polygon))return p;
  }
  return null;
}
export function actionsFor(crop) {
  const pointVisible=p=>p[0]>crop.x&&p[0]<crop.x+crop.width&&p[1]>crop.y&&p[1]<crop.y+crop.height;
  const water=visiblePoint(crop,regions.lake,.002)||visiblePoint(crop,regions.lakeFar,.002);
  const breeze=visiblePoint(crop,regions.curtain)||visiblePoint(crop,regions.foliage);
  return { availableActions:[...(pointVisible(regions.lamp)?['lamp']:[]),...(water?['water']:[]),...(breeze?['breeze']:[])], water };
}
