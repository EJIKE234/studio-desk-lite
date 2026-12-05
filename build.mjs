import {readFile,writeFile} from 'node:fs/promises';
const dir=new URL('./',import.meta.url);
const get=n=>readFile(new URL(n,dir),'utf8');
const [html,css,model,app]=await Promise.all(['index.html','styles.css','model.js','app.js'].map(get));
const script=model.replace(/^export /gm,'')+'\n'+app.replace(/^import .*?from '\.\/model\.js';\n/m,'');
await writeFile(new URL('studio-desk-lite.html',dir),html.replace('<link rel="stylesheet" href="styles.css">','<style>'+css+'</style>').replace('<script type="module" src="app.js"></script>','<script>'+script.replaceAll('</script','<\\/script')+'</script>'));
console.log('Built self-contained studio-desk-lite.html');
