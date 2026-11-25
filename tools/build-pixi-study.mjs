import {build} from 'esbuild';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {gzipSync} from 'node:zlib';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {writeBundleHashes} from './update-bundle-hashes.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const pixi=path.join(root,'node_modules/pixi.js');
const version=JSON.parse(await readFile(path.join(pixi,'package.json'),'utf8')).version;
if(version!=='8.22.0')throw new Error('Review the subset and rerun GPU tests before updating PixiJS.');
const exports={WebGLRenderer:'rendering/renderers/gl/WebGLRenderer',Container:'scene/container/Container',Mesh:'scene/mesh/shared/Mesh',MeshGeometry:'scene/mesh/shared/MeshGeometry',Shader:'rendering/renderers/shared/shader/Shader',Texture:'rendering/renderers/shared/texture/Texture',ImageSource:'rendering/renderers/shared/texture/sources/ImageSource',Ticker:'ticker/Ticker'};
await mkdir(path.join(root,'assets/licenses'),{recursive:true});
const outfile=path.join(root,'assets/js/pixi-study.bundle.mjs');
const result=await build({entryPoints:[path.join(root,'assets/js/pixi-study-renderer.mjs')],outfile,bundle:true,format:'esm',platform:'browser',target:['es2020'],minify:true,legalComments:'eof',metafile:true,define:{'process.env.NODE_ENV':'"production"'},plugins:[{name:'pinned-pixi-subset',setup(builder){builder.onResolve({filter:/^pixi\.js$/},()=>({path:'pixi-subset',namespace:'study'}));builder.onLoad({filter:/.*/,namespace:'study'},()=>({contents:Object.entries(exports).map(([name,file])=>'export {'+name+'} from '+JSON.stringify(path.join(pixi,'lib',file+'.mjs'))+';').join('\n'),resolveDir:root}));}}]});
const packages=[...new Set(Object.keys(result.metafile.inputs).map(file=>file.match(/node_modules\/((?:@[^/]+\/)?[^/]+)/)?.[1]).filter(Boolean))].sort();
const notices=[];
for(const name of packages){
  const directory=path.join(root,'node_modules',name),metadata=JSON.parse(await readFile(path.join(directory,'package.json'),'utf8'));
  let license='';
  for(const filename of ['LICENSE','LICENSE.txt','LICENSE.md','LICENSE-MIT']){try{license=await readFile(path.join(directory,filename),'utf8');break;}catch(_){}}
  // @pixi/colord's published tarball omits its MIT notice. Preserve the
  // upstream notice from https://github.com/omgovich/colord/blob/master/LICENSE.md.
  if(!license&&name==='@pixi/colord'&&metadata.version==='2.9.6')license=await readFile(path.join(root,'tools/licenses/colord-LICENSE.md'),'utf8');
  if(!license)throw new Error('Missing license notice for '+name);
  notices.push(name+' '+metadata.version+'\n'+license.trim());
}
await writeFile(path.join(root,'assets/licenses/pixi-study.txt'),notices.join('\n\n------------------------------\n\n')+'\n');
const bytes=await readFile(outfile);await writeBundleHashes();console.log(JSON.stringify({pixi:version,bytes:bytes.length,gzipBytes:gzipSync(bytes).length,packages}));
