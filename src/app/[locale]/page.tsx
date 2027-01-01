import { SiteHeader } from "@/components/site/SiteHeader";
import { Hero } from "@/components/site/Hero";
import { Profile } from "@/components/site/Profile";
import { Journey } from "@/components/site/Journey";
import { Stack } from "@/components/site/Stack";
import { Goals } from "@/components/site/Goals";
import { Projects } from "@/components/site/Projects";
import { Studio } from "@/components/site/Studio";
import { Contact } from "@/components/site/Contact";

// HomePage is a single static-feeling page: who I am, how I got here, the work, how I work, stack, goals, then the hand-off to Noctra Studio.
export default function HomePage() {
  return (
    <div className="site min-h-screen">
      <SiteHeader />
      <main>
        <Hero />
        <Journey />
        <Projects />
        <Profile />
        <Stack />
        <Goals />
        <Studio />
      </main>
      <Contact />
    </div>
  );
}
