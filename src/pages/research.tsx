import { CraftBlock } from "@/components/ui/craft-block";
import { Link } from "react-router-dom";

export default function Research() {
  return (
    <main className="flex max-w-[1400px] flex-col items-center justify-center gap-20 p-6 pb-20 md:mx-auto md:gap-56 md:p-5 md:pt-12 md:pb-40">
      <div className="flex w-full flex-col gap-24 md:gap-32">

        <CraftBlock
          title="Hacking Payment Terminals"
          description="Running Figma on a 843MB RAM device. A story about creative constraints and getting a board to say yes."
          badges={["odoo", "research", "fieldwork"]}
        >
          <Link to="/notes/hacking-payment-terminals-to-run-figma" className="w-full h-full">
            <img
              src="/notes/payment-terminal/home-page.png"
              alt="Hacking Payment Terminals to run Figma"
              className="w-full h-full object-cover rounded-lg cursor-pointer"
            />
          </Link>
        </CraftBlock>

        <CraftBlock
          title="Redesigning my Portfolio"
          description="A reflection on identity, iteration, and what it means to build something entirely your own."
          badges={["design", "process", "notes"]}
        >
          <Link to="/notes/redesigning-my-portfolio" className="w-full h-full">
            <img
              src="/notes/portfolio-versions/version3.png"
              alt="Redesigning my portfolio"
              className="w-full h-full object-cover rounded-lg cursor-pointer"
            />
          </Link>
        </CraftBlock>

        <CraftBlock
          title="The Zettelkasten Method"
          description="How a German academic's note-taking system changed the way I think, write, and connect ideas."
          badges={["productivity", "notes", "learning"]}
        >
          <Link to="/notes/the-zettelkasten-method" className="w-full h-full">
            <img
              src="/notes/portfolio-versions/version1.png"
              alt="The Zettelkasten Method"
              className="w-full h-full object-cover rounded-lg cursor-pointer"
            />
          </Link>
        </CraftBlock>

      </div>
    </main>
  );
}
