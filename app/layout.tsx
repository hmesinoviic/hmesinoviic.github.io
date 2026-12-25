import type {Metadata} from 'next';
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/manrope';
import './globals.css';
import Script from 'next/script';
export const metadata:Metadata={
 title:{default:'Hasan Mesinovic — Software Engineering Portfolio',template:'%s | Hasan Mesinovic'},
 description:'Software engineering student focused on web applications, databases and practical software development. View selected projects and experience.',
 openGraph:{type:'website',title:'Hasan Mesinovic — Software Engineering Portfolio',description:'Projects, skills and experience of Hasan Mesinovic.'},
};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en"><body>{children} <script defer src="http://127.0.0.1:3000/metricflow.js" data-site="mf_488410a6478d56bc83fac529fc3ddf78"></script></body></html>;
}
