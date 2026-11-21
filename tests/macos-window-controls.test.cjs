const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '../assets/js/retro.js'), 'utf8');

// Geometry is explicit. This exercises the real manager, not browser layout.
function harness() {
  const elements = [], media = { matches:false }, events = [];
  let document;
  class Element {
    constructor(attrs = {}, parent = null) {
      this.attrs = { ...attrs }; this.dataset = {}; this.style = { setProperty() {} };
      this.children = []; this.listeners = {}; this.classes = new Set((attrs.class || '').split(' ').filter(Boolean));
      this.hidden = false; this.disabled = false;
      this.classList = { contains:n=>this.classes.has(n), add:n=>this.classes.add(n), remove:n=>this.classes.delete(n), toggle:(n,on)=>on?this.classes.add(n):this.classes.delete(n) };
      for (const [k,v] of Object.entries(attrs)) this.setAttribute(k,v);
      if(parent) parent.append(this); elements.push(this);
    }
    setAttribute(k,v) { this.attrs[k] = String(v); if(k.startsWith('data-')) this.dataset[k.slice(5).replace(/-([a-z])/g,(_,c)=>c.toUpperCase())] = String(v); }
    getAttribute(k) { return this.attrs[k] ?? null; }
    hasAttribute(k) { return k in this.attrs; }
    matches(selector) { return selector.split(',').some(s=>{ s=s.trim(); return [...s.matchAll(/\.([\w-]+)/g)].every(m=>this.classes.has(m[1])) && [...s.matchAll(/\[([\w-]+)(?:="([^"]*)")?\]/g)].every(([,k,v])=>k in this.attrs && (v===undefined||this.attrs[k]===v)); }); }
    querySelectorAll(s) { return this.children.flatMap(c=>[...(c.matches(s)?[c]:[]),...c.querySelectorAll(s)]); }
    querySelector(s) { return this.querySelectorAll(s)[0] || null; }
    closest(s) { return this.matches(s)?this:this.parent?.closest(s); }
    append(child) { if(child.parent) child.parent.children=child.parent.children.filter(c=>c!==child);child.parent=this;this.children.push(child); }
    addEventListener(type,fn) { (this.listeners[type] ||= []).push(fn); }
    emit(type,event={}) { for(const fn of this.listeners[type]||[]) fn({ target:this,...event }); }
    focus() { document.activeElement=this; }
    getClientRects() { return this.hidden?[]:[this.getBoundingClientRect()]; }
    getBoundingClientRect() { return this.bounds || { left:parseFloat(this.style.left)||100,top:(parseFloat(this.style.top)||56)+(this.dataset.window?34:0),width:parseFloat(this.style.width)||600,height:parseFloat(this.style.height)||400 }; }
  }
  const html = new Element(); html.dataset.desktopLocked='false';
  const desktop = new Element({id:'desktop'}); desktop.bounds={left:0,top:34,width:1000,height:766,bottom:800};
  const taskList=new Element({id:'task-list'}), start=new Element({id:'start-button'}), settings=new Element({id:'start-menu'}), announcement=new Element({id:'desktop-announcement'}), menuTitle=new Element({id:'menubar-active-app'});
  const dock=new Element({class:'taskbar'}); dock.bounds={top:710,height:80};
  const header=new Element({class:'desktop-menubar'}); header.bounds={bottom:34,height:34};
  const app=new Element({'data-window':'workbench',class:'os-window'},desktop); app.hidden=true;
  Object.assign(app.style,{left:'100px',top:'56px',width:'600px',height:'400px',maxHeight:'500px'});
  const titlebar=new Element({'data-drag':'',class:'window-titlebar'},app);titlebar.bounds={height:44};
  const controls=new Element({class:'window-controls'},titlebar);
  new Element({'data-minimize':'workbench'},controls);new Element({'data-close':'workbench'},controls);
  new Element({class:'window-content'},app);
  const launcher=new Element({'data-open':'workbench',class:'scene-app'});
  document={documentElement:html,activeElement:null,getElementById:id=>elements.find(e=>e.attrs.id===id)||null,querySelectorAll:s=>elements.filter(e=>e.matches(s)),querySelector(s){return this.querySelectorAll(s)[0]||null;},addEventListener(){},contains:e=>elements.includes(e),createElement:()=>new Element()};
  const window={matchMedia:()=>media,addEventListener(){},dispatchEvent:e=>events.push(e)};
  vm.runInNewContext(source,{document,window,innerHeight:800,localStorage:{getItem:()=>null},setTimeout(){},requestAnimationFrame(){return 1;},CustomEvent:class {constructor(type,options){this.type=type;this.detail=options.detail;}}});
  return {app,controls,titlebar,launcher,media,window,menuTitle,html,events};
}

test('traffic lights are in close/minimize/maximize order and restore the original frame',()=>{
  const h=harness();
  assert.deepEqual(h.controls.children.map(e=>Object.keys(e.dataset)[0]),['close','minimize','maximize']);
  h.window.TangDesktop.openWindow('workbench',h.launcher);
  const before={...h.app.style};
  const zoom=h.controls.children[2];zoom.emit('click');
  assert.equal(h.app.classList.contains('is-maximized'),true);
  assert.equal(h.app.style.left,'12px');assert.equal(h.app.style.top,'12px');
  assert.equal(h.app.style.width,'976px');assert.equal(h.app.style.height,'652px');
  assert.equal(zoom.getAttribute('aria-pressed'),'true');
  assert.equal(zoom.getAttribute('aria-label'),'Restore Terminal');
  assert.equal(h.menuTitle.textContent,'Terminal');
  zoom.emit('click');
  assert.equal(h.app.classList.contains('is-maximized'),false);
  for(const key of ['left','top','width','height','maxHeight']) assert.equal(h.app.style[key],before[key]);
  assert.equal(zoom.getAttribute('aria-pressed'),'false');
  assert.equal(zoom.getAttribute('aria-label'),'Maximize Terminal');
});

test('maximize is unavailable for locked, hidden and compact windows',()=>{
  const h=harness();h.window.TangDesktop.toggleMaximize('workbench');
  assert.equal(h.app.classList.contains('is-maximized'),false);
  h.window.TangDesktop.openWindow('workbench',h.launcher);h.html.dataset.desktopLocked='true';
  h.window.TangDesktop.toggleMaximize('workbench');assert.equal(h.app.classList.contains('is-maximized'),false);
  h.html.dataset.desktopLocked='false';h.media.matches=true;
  h.window.TangDesktop.toggleMaximize('workbench');assert.equal(h.app.classList.contains('is-maximized'),false);
});

test('double-click titlebar toggles size while controls are excluded; minimize preserves size',()=>{
  const h=harness();h.window.TangDesktop.openWindow('workbench',h.launcher);
  h.titlebar.emit('dblclick',{target:{closest:()=>null}});
  assert.equal(h.app.classList.contains('is-maximized'),true);
  h.titlebar.emit('dblclick',{target:{closest:()=>h.controls.children[0]}});
  assert.equal(h.app.classList.contains('is-maximized'),true);
  h.controls.children[1].emit('click');assert.equal(h.app.hidden,true);
  h.window.TangDesktop.openWindow('workbench',h.launcher);assert.equal(h.app.classList.contains('is-maximized'),true);
  h.window.TangDesktop.closeWindow('workbench');assert.equal(h.menuTitle.textContent,'Desktop');
  assert.equal(h.events.at(-1).detail.id,null);
});

test('dark-mode CSS keeps active window traffic lights vivid red/yellow/green instead of dark grey', () => {
  const shellCss = fs.readFileSync(path.join(__dirname, '../assets/css/macos-shell.css'), 'utf8');
  assert.equal(
    shellCss.includes(':root[data-theme="dark"] .window-controls button::before'),
    false,
    'dark-mode CSS must not override active window traffic light dots with higher specificity'
  );
  assert.ok(
    shellCss.includes(':root[data-theme="dark"] .os-window:not(.is-active) .window-controls:not(:hover) button::before'),
    'dark-mode CSS scopes grey dots strictly to inactive unfocused windows'
  );
  assert.ok(shellCss.includes('#ff5f57') && shellCss.includes('#febc2e') && shellCss.includes('#28c840'));
});
