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
 return <html lang="en"><body>{children} <Script
  src="https://metricflow-self.vercel.app/metricflow.js"
  data-site="mf_c6ea4640c193bb329d46f1e80e6fce53"
  strategy="afterInteractive"
/></body></html>;
}
