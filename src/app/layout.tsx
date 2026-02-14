import type { Metadata } from 'next';
import { Cinzel, Lato } from 'next/font/google';
import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const cinzel = Cinzel({
    subsets: ['latin'],
    variable: '--font-cinzel',
    display: 'swap',
});

const lato = Lato({
    subsets: ['latin'],
    weight: ['100', '300', '400', '700', '900'],
    variable: '--font-lato',
    display: 'swap',
});

export const metadata: Metadata = {
    title: 'Buhari Hotel - Since 1951',
    description: 'Chennai\'s Royal Dining Experience. Home of the Legendary Chicken 65.',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className={`${cinzel.variable} ${lato.variable}`}>
            <body className="font-sans bg-[#F8F5E2]">
                <Navbar />
                {children}
                <Footer />
            </body>
        </html>
    );
}
