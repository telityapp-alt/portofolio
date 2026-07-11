import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { motion, useScroll, useTransform } from "framer-motion";
import { Mail, Github, Twitter, Linkedin } from "@/components/icons/index"

function ScrollScaleElement({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [0.95, 1.05, 0.95]);
  return <motion.div ref={ref} className={className} style={{ scale }}>{children}</motion.div>;
}

export default function About() {
  return (
    <main className="flex flex-col max-w-3xl mx-auto gap-12 sm:gap-16 p-8 sm:pt-16 pb-28 orchestration">
      <section className="flex flex-col gap-4 w-full" style={{ "--stagger": 1 } as React.CSSProperties}>
        <Avatar className="w-20 h-20">
          <AvatarImage src="/profilePicture.png" alt="Profile Picture" />
          <AvatarFallback>AS</AvatarFallback>
        </Avatar>
        <h1> Hey I'm Andre! </h1>
        <div className="flex flex-col gap-6">
          <span className="text-base leading-relaxed">
            Welcome to <em>my space on the internet.</em> I'm a design engineer who codes and crafts product strategies. Currently working at Praia Healthcare.
          </span>
          <div className="flex flex-row gap-4">
            <Button asChild variant="secondary" size="sm" className="gap-2">
              <Link to="https://x.com/andregsweb" target="_blank" rel="noopener noreferrer"><Twitter className="w-5 h-5" />Twitter</Link>
            </Button>
            <Button asChild variant="secondary" size="sm" className="gap-2">
              <Link to="https://www.linkedin.com/in/andregsweb/" target="_blank" rel="noopener noreferrer"><Linkedin className="w-5 h-5" />Linkedin</Link>
            </Button>
            <Button asChild variant="secondary" size="sm" className="gap-2">
              <Link to="https://github.com/andregsweb" target="_blank" rel="noopener noreferrer"><Github className="w-5 h-5" />GitHub</Link>
            </Button>
            <Button asChild variant="secondary" size="sm" className="gap-2">
              <Link to="mailto:hi@andregs.com" target="_blank" rel="noopener noreferrer"><Mail className="w-5 h-5" />Mail</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-10 w-full" style={{ "--stagger": 2 } as React.CSSProperties}>
        <div className="flex justify-between place-items-center">
          <h2> Projects </h2>
          <Button asChild variant="ghost" size="sm"><Link to="/projects"> View all </Link></Button>
        </div>
        <ScrollScaleElement className="flex flex-col gap-2">
          <Link className="flex flex-col gap-2" to="/projects/stone-link">
            <img width={2000} height={1433} alt="" src="/projects/stone-link/stone-link_home.png" className="rounded-lg" />
          </Link>
          <Link className="w-fit justify-between flex flex-col px-2 py-2 items-start inline-flex rounded-md text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground" to="/projects/stone-link">
            <h3 className="text-lg">Link.me</h3>
            <h4 className="text-sm text-muted-foreground">Evolving a payment link app for brick-and-mortar businesses to sell online.</h4>
          </Link>
        </ScrollScaleElement>
        <ScrollScaleElement className="flex flex-col gap-2">
          <Link className="flex flex-col gap-2" to="/projects/stone-payment-terminal">
            <img width={820} height={420} alt="" src="/projects/stone-payment-terminal/stone-payment-terminal-Home-p-1080.png" className="rounded-lg" />
          </Link>
          <Link className="w-fit justify-between flex flex-col px-2 py-2 items-start inline-flex rounded-md text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground" to="/projects/stone-payment-terminal">
            <h3 className="text-lg">Laureate</h3>
            <h4 className="text-sm text-muted-foreground">Redesigning the e-commerce experience for students in distance learning.</h4>
          </Link>
        </ScrollScaleElement>
        <ScrollScaleElement className="flex flex-col gap-2">
          <Link className="flex flex-col gap-2" to="/projects/praia-design-system">
            <img width={820} height={420} alt="" src="/projects/praia-design-system/home_lumini-p-1080.png" className="rounded-lg" />
          </Link>
          <Link className="w-fit justify-between flex flex-col px-2 py-2 items-start inline-flex rounded-md text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground" to="/projects/praia-design-system">
            <h3 className="text-lg">Lumini</h3>
            <h4 className="text-sm text-muted-foreground">Building a career choice experience for students with Lumini App.</h4>
          </Link>
        </ScrollScaleElement>
      </section>

      <section className="flex flex-col gap-6 w-full" style={{ "--stagger": 3 } as React.CSSProperties}>
        <div className="flex justify-between place-items-center">
          <h2> Notes </h2>
          <Button asChild variant="ghost" size="sm"><Link to="/notes"> View all </Link></Button>
        </div>
        <ul className="flex flex-1 flex-col gap-2">
          {[
            { to: "/notes/redesigning-my-portfolio", label: "Redesigning my portfolio", date: "Sep 2024" },
            { to: "/notes/the-zettelkasten-method", label: "The Zettelkasten method", date: "Feb 2023" },
            { to: "/notes/how-to-study-&-learn", label: "How to study & learn", date: "Dec 2018" },
            { to: "/notes/conversational-interfaces", label: "Conversational interfaces", date: "Dec 2018" },
          ].map(({ to, label, date }) => (
            <li key={to}>
              <Button asChild variant="ghost">
                <Link className="w-[calc(100%+32px)] justify-between -mx-4" to={to}>
                  {label}
                  <Separator className="mx-4 flex grow shrink mix-blend-multiply dark:mix-blend-lighten" />
                  <span className="tabular text-sm font-normal text-muted-foreground self-center">{date}</span>
                </Link>
              </Button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
