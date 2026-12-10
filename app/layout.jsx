import './globals.css';
const publicSite=process.env.GITHUB_PAGES==='true';
const site=publicSite?'https://zreecraft.github.io/my-portofolio/':'https://difka-fauzan-portfolio-v2-preview.berwang-6020.chatgpt.site/';
const title='Difka Fauzan — Software Engineering & UI/UX';
const description='Software engineering student and UI/UX designer. Explore internship projects in web applications, generative AI, data engineering and machine learning.';
export const metadata={metadataBase:new URL(site),title,description,applicationName:'Difka Fauzan Portfolio',authors:[{name:'Difka Fauzan'}],alternates:{canonical:site},robots:{index:publicSite,follow:publicSite},openGraph:{type:'website',title,description,url:site,siteName:'Difka Fauzan',images:[{url:site+'social-preview.png',width:1200,height:630,alt:'Difka Fauzan — Software Engineering & UI/UX'}]},twitter:{card:'summary_large_image',title,description,images:[site+'social-preview.png']}};
export default function RootLayout({children}) {return <html lang="en" suppressHydrationWarning><body>{children}</body></html>}
