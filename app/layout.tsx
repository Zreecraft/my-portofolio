import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'Difka Fauzan — Software Engineering & UI/UX',description:'Portfolio of Difka Fauzan, software engineering student and UI/UX designer. Explore projects in AI, web engineering and data.'};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>}
