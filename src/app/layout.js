import Navbar from '@/components/Navbar';
import './globals.css';
import Footerr from '@/components/Footerr';

export const metadata = {
  title: 'Next JS Quiz App',
  description: 'A simple quiz app built with Next.js',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head />
      <body cz-shortcut-listen="true">
        <Navbar/>
        
        {children}
        
        <Footerr/>
        
        </body>
    </html>
  );
}