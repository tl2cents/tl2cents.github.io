/* Build-only entry. A single direct PixiJS WebGL mesh; no 3D or offscreen filter. */
import { WebGLRenderer, Container, Mesh, MeshGeometry, Shader, Texture, ImageSource, Ticker } from 'pixi.js';
import { regions, coverCrop, inside, actionsFor } from './pixi-study-geometry.mjs';

function polygonShader(name, points) {
  const vector=p=>'vec2('+p.map(v=>v.toFixed(5)).join(',')+')';
  const edges=points.map((a,i)=>'{vec2 a='+vector(a)+';vec2 b='+vector(points[(i+points.length-1)%points.length])+';vec2 e=b-a;vec2 w=q-a;vec2 h=w-e*clamp(dot(w,e)/dot(e,e),0.,1.);d=min(d,dot(h,h));bvec3 c=bvec3(q.y>=a.y,q.y<b.y,e.x*w.y>e.y*w.x);if(all(c)||all(not(c)))s=-s;}').join('');
  return 'float '+name+'(vec2 q){float d=1.;float s=1.;'+edges+'return 1.-smoothstep(-.002,.0015,s*sqrt(d));}';
}
const vertex='attribute vec2 aPosition;attribute vec2 aUV;varying vec2 vUV;void main(){gl_Position=vec4(aPosition,0.,1.);vUV=aUV;}';
const fragment=`
precision highp float;
varying vec2 vUV;
uniform sampler2D uTexture;
uniform vec4 uCrop;
uniform float uTime;
uniform float uLamp;
uniform float uBreeze;
uniform vec4 uRipple0;
uniform vec4 uRipple1;
uniform vec4 uRipple2;
${polygonShader('lakeA',regions.lake)}
${polygonShader('lakeB',regions.lakeFar)}
${polygonShader('curtainMask',regions.curtain)}
${polygonShader('leafMask',regions.foliage)}
float ellipse(vec2 p,vec2 center,vec2 radius){float d=length((p-center)/radius);return 1.-smoothstep(.35,1.,d);}
float ripple(vec2 p,vec4 r){float age=uTime-r.z;if(r.w<.5||age<0.||age>3.6)return 0.;float d=length((p-r.xy)*vec2(1586.,2380.));return sin(d*.58-age*9.)*exp(-pow((d-age*26.)/18.,2.))*exp(-age*.7);}
void main(){
 vec2 p=uCrop.xy+vUV*uCrop.zw;
 vec3 base=texture2D(uTexture,p).rgb;
 vec2 offset=vec2(0.);float light=0.;
 float water=0.;
 if(p.x>.23&&p.x<.56&&p.y>.35&&p.y<.48){
  water=max(lakeA(p),lakeB(p));
  water*=smoothstep(.012,.07,base.b-base.r)*smoothstep(-.025,.045,base.b-base.g);
  float wave=sin(p.y*740.+uTime*1.8)+sin(p.x*310.-uTime*1.2)*.4;
  float rings=ripple(p,uRipple0)+ripple(p,uRipple1)+ripple(p,uRipple2);
  offset=vec2(wave*.25/1586.,sin(p.x*560.+uTime*1.4)*.18/992.)*water;
  light=(wave*.018+rings*.065)*water;
 }
 if(p.x>.75&&p.x<.85&&p.y<.54){
  float cloth=curtainMask(p)*smoothstep(.52,.77,base.r);
  float freeEnd=smoothstep(.09,.49,p.y);
  offset.x+=sin(uTime*.9+p.y*13.)*freeEnd*cloth*(.65+uBreeze*.5)/1586.;
  light+=sin(p.x*195.+uTime*.7+p.y*8.)*cloth*freeEnd*(.008+uBreeze*.004);
 }
 if(p.x<.36&&p.y<.26){
  float leaf=leafMask(p)*smoothstep(.025,.11,base.g-(base.r+base.b)*.5);
  offset+=vec2(sin(uTime*.72+p.y*19.),cos(uTime*.64+p.x*15.)*.4)*leaf*(.75+uBreeze*.65)/vec2(1586.,992.);
  light+=sin(uTime*.8+p.x*44.+p.y*31.)*leaf*.011;
 }
 vec3 color=texture2D(uTexture,clamp(p+offset,vec2(.00001),vec2(.99999))).rgb+vec3(light);
 float shade=ellipse(p,vec2(.718,.522),vec2(.045,.017));
 float table=ellipse(p,vec2(.699,.696),vec2(.12,.065));
 float glow=(shade*.27+table*.14)*uLamp;
 color=mix(color,vec3(1.,.78,.39),glow);
 gl_FragColor=vec4(clamp(color,0.,1.),1.);
}`;

export async function createStudyRenderer({host,image,onFatal}) {
  const canvas=document.createElement('canvas');
  canvas.className='pixi-study-canvas';canvas.setAttribute('aria-hidden','true');canvas.hidden=true;
  const renderer=new WebGLRenderer();
  let stage,texture,geometry,shader,ticker,destroyed=false,running=false,frames=0,time=0,lamp=0,lampOn=false,breeze=0,hover=0,crop,hostRect,actions={availableActions:[]};
  const uniforms={uCrop:{value:new Float32Array([0,0,1,1]),type:'vec4<f32>'},uTime:{value:0,type:'f32'},uLamp:{value:0,type:'f32'},uBreeze:{value:0,type:'f32'},uRipple0:{value:new Float32Array(4),type:'vec4<f32>'},uRipple1:{value:new Float32Array(4),type:'vec4<f32>'},uRipple2:{value:new Float32Array(4),type:'vec4<f32>'}};
  let rippleIndex=0,resolution=1,fps=30;
  const lost=event=>{event.preventDefault();pause();onFatal('context-lost');};
  canvas.addEventListener('webglcontextlost',lost);
  function resize() {
    if(destroyed)return;
    const rect=host.getBoundingClientRect(),imageRect=image.getBoundingClientRect();
    hostRect=rect;
    if(!rect.width||!rect.height||!image.naturalWidth)throw new Error('Empty scene layout');
    crop=coverCrop(rect,imageRect,image.naturalWidth,image.naturalHeight,getComputedStyle(image).objectPosition);
    shader.resources.study.uniforms.uCrop.set([crop.x,crop.y,crop.width,crop.height]);
    resolution=Math.min(devicePixelRatio||1,1.5,Math.sqrt(2000000/(rect.width*rect.height)));
    fps=matchMedia('(max-width: 760px), (pointer: coarse)').matches?30:45;
    renderer.resize(rect.width,rect.height,resolution);ticker.maxFPS=fps;actions=actionsFor(crop);
    if(running)draw(0);
  }
  function draw(delta) {
    if(destroyed)return;
    time+=Math.min(delta,.1);lamp+=(Number(lampOn)-lamp)*Math.min(1,delta*8);breeze=Math.max(0,breeze-delta*.38);
    const u=shader.resources.study.uniforms;u.uTime=time;u.uLamp=lamp;u.uBreeze=breeze+hover;
    renderer.render({container:stage});frames++;
  }
  function pause(){running=false;hover=0;ticker?.stop();Ticker.system.stop();canvas.hidden=true;}
  function start(){if(destroyed)return;resize();draw(0);if(renderer.gl.isContextLost())throw new Error('WebGL context lost');running=true;canvas.hidden=false;ticker.start();Ticker.system.start();}
  function destroy(){if(destroyed)return;pause();destroyed=true;canvas.removeEventListener('webglcontextlost',lost);canvas.remove();ticker?.destroy();stage?.destroy({children:true});geometry?.destroy();shader?.destroy(true);texture?.destroy(true);try{renderer.destroy({removeView:true});}catch(_){} }
  try {
    await renderer.init({canvas,width:1,height:1,resolution:1,antialias:false,backgroundAlpha:0,clearBeforeRender:true,preference:'webgl',powerPreference:'low-power',skipExtensionImports:true,hello:false});
    // No asset loader or second URL fetch: this is the already decoded atlas image.
    texture=new Texture({source:new ImageSource({resource:image,autoGenerateMipmaps:false,scaleMode:'linear'})});
    geometry=new MeshGeometry({positions:new Float32Array([-1,1,1,1,1,-1,-1,-1]),uvs:new Float32Array([0,0,1,0,1,1,0,1]),indices:new Uint32Array([0,1,2,0,2,3])});
    shader=Shader.from({gl:{vertex,fragment},resources:{uTexture:texture.source,study:uniforms}});
    stage=new Container();stage.addChild(new Mesh({geometry,shader,texture}));
    ticker=new Ticker();ticker.minFPS=10;ticker.add(t=>{if(!running)return;try{draw(t.deltaMS/1000);}catch(_){pause();onFatal('render-failed');}});
    Ticker.system.stop();resize();draw(0);
    if(renderer.gl.getError()!==renderer.gl.NO_ERROR||renderer.gl.isContextLost())throw new Error('WebGL first frame failed');
  } catch(error) {error.studyReason=renderer.gl?'render-failed':'unsupported';destroy();throw error;}
  return {canvas,image,start,pause,resize,destroy,
    getState:()=>({lampOn,availableActions:[...actions.availableActions],frames,running,fps,resolution,crop:{...crop},width:canvas.width,height:canvas.height}),
    pointer(x,y){if(!running)return;const p=[crop.x+(x-hostRect.left)/hostRect.width*crop.width,crop.y+(y-hostRect.top)/hostRect.height*crop.height];hover=(inside(p,regions.curtain)||inside(p,regions.foliage)) ? .18 : 0;},
    pickAction(x,y){const r=host.getBoundingClientRect(),p=[crop.x+(x-r.left)/r.width*crop.width,crop.y+(y-r.top)/r.height*crop.height];if(Math.hypot((p[0]-.721)/.055,(p[1]-.56)/.11)<1)return {kind:'lamp',point:p};if(inside(p,regions.lake)||inside(p,regions.lakeFar))return {kind:'water',point:p};if(inside(p,regions.curtain)||inside(p,regions.foliage))return {kind:'breeze',point:p};return null;},
    interact(kind,point){if(!running||!actions.availableActions.includes(kind))return false;if(kind==='lamp')lampOn=!lampOn;else if(kind==='breeze')breeze=1;else if(kind==='water'){const p=point||actions.water;if(!p)return false;shader.resources.study.uniforms['uRipple'+rippleIndex].set([p[0],p[1],time,1]);rippleIndex=(rippleIndex+1)%3;}return true;}
  };
}
