import { 
  Navbar, 
  Hero, 
  Features, 
  UserFlow,
  HowItWorks, 
  CommunityStats, 
  Footer 
} from '@/components';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <UserFlow />
      <Features />
      <HowItWorks />
      <CommunityStats />
      <Footer />
    </main>
  );
}
