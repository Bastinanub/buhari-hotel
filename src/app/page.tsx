import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import SignatureDishesSection from '../components/SignatureDishesSection';
import BranchesSection from '../components/BranchesSection';

export default function Home() {
    return (
        <main className="overflow-hidden">
            <Hero />
            <AboutSection />
            <SignatureDishesSection />
            <BranchesSection />
        </main>
    );
}
