import { mkdir, copyFile, access, rm } from 'node:fs/promises';
const images=['Mukasaya.jpeg','Simetri.jpg','bali.jpg','sertifpjbl.jpeg','arsena.webp','film.webp','opentrip.webp','smartgym.webp','mage12-workshop.webp','mage12-finalist.webp'];
await mkdir('public/images',{recursive:true});
await Promise.all(['arsena.png','film.png','opentrip.png','smartgym.png'].map(name=>rm('public/images/'+name,{force:true})));
await Promise.all(images.map(name=>copyFile(name,'public/images/'+name)));
for(const name of ['portrait.webp','uzann.webp','candid.webp','working.webp','marketradar.webp','photobrut-frame.webp','photobrut-ai.webp','predik-soccer.webp']){
  try {await access(name);await copyFile(name,'public/images/'+name)}catch{}
}
