import type {Metadata} from 'next';
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/manrope';
import './globals.css';
export const metadata:Metadata={
 title:{default:'Hasan Mesinovic — Software Engineering Portfolio',template:'%s | Hasan Mesinovic'},
 description:'Software engineering student focused on web applications, databases and practical software development. View selected projects and experience.',
 openGraph:{type:'website',title:'Hasan Mesinovic — Software Engineering Portfolio',description:'Projects, skills and experience of Hasan Mesinovic.'},
};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en"><body>{children}</body></html>;
}
