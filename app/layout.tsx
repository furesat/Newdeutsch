import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'NewDeutsch A1/A2', description: 'Avusturya odaklı interaktif Almanca eğitim web app' };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="tr"><body>{children}</body></html>}
