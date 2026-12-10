import {existsSync} from 'node:fs';
const basePath=process.env.GITHUB_PAGES==='true'?'/my-portofolio':'';
export default {output:'export',trailingSlash:true,basePath,images:{unoptimized:true},env:{NEXT_PUBLIC_BASE_PATH:basePath,NEXT_PUBLIC_PORTRAIT:existsSync('portrait.webp')?'portrait.webp':'Mukasaya.jpeg',NEXT_PUBLIC_PRIVATE_PHOTOS:existsSync('candid.webp')&&existsSync('working.webp')?'true':'false',NEXT_PUBLIC_UZANN:existsSync('uzann.webp')?'true':'false'}};
