import { mkdir, copyFile, access } from 'node:fs/promises';
const images=['Mukasaya.jpeg','Simetri.jpg','bali.jpg','sertifpjbl.jpeg','arsena.png','film.png','opentrip.png','smartgym.png'];
await mkdir('public/images',{recursive:true});
await Promise.all(images.map(name=>copyFile(name,'public/images/'+name)));
for(const name of ['portrait.webp','uzann.webp','candid.webp','working.webp']){
  try {await access(name);await copyFile(name,'public/images/'+name)}catch{}
}
