import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function Notes() {
  return (
    <main className="flex flex-col gap-4 max-w-2xl mx-auto bg-background p-6 pb-24 sm:gap-8 sm:pt-16 sm:pb-28 sm:px-4">
      <ul className="flex flex-1 flex-col gap-2 h-fit">

        <h2 className="mt-8 mb-4 tabular"> Engineering</h2>
        <li>
          <Button asChild variant="ghost">
            <Link className="w-[calc(100%+32px)] justify-between -mx-4" to="/notes/hacking-payment-terminals-to-run-figma"> Hacking Payment Terminals to run Figma
              <Separator className="mx-4 flex grow shrink mix-blend-multiply dark:mix-blend-lighten"></Separator>
              <span className="tabular text-sm font-normal text-muted-foreground self-center">Fieldwork</span>
            </Link>
          </Button>
        </li>

        <h2 className="mt-8 mb-4 tabular"> Design</h2>
        <li>
          <Button asChild variant="ghost">
            <Link className="w-[calc(100%+32px)] justify-between -mx-4" to="/notes/redesigning-my-portfolio"> Redesigning my portfolio
              <Separator className="mx-4 flex grow shrink mix-blend-multiply dark:mix-blend-lighten"></Separator>
              <span className="tabular text-sm font-normal text-muted-foreground self-center">Process</span>
            </Link>
          </Button>
        </li>

        <h2 className="mt-8 mb-4 tabular"> Productivity</h2>
        <li>
          <Button asChild variant="ghost">
            <Link className="w-[calc(100%+32px)] justify-between -mx-4" to="/notes/the-zettelkasten-method"> The Zettelkasten method
              <Separator className="mx-4 flex grow shrink mix-blend-multiply dark:mix-blend-lighten"></Separator>
              <span className="tabular text-sm font-normal text-muted-foreground self-center">Learning</span>
            </Link>
          </Button>
        </li>
        <li>
          <Button asChild variant="ghost">
            <Link className="w-[calc(100%+32px)] justify-between -mx-4" to="/notes/how-to-study-&-learn"> How to study &amp; learn
              <Separator className="mx-4 flex grow shrink mix-blend-multiply dark:mix-blend-lighten"></Separator>
              <span className="tabular text-sm font-normal text-muted-foreground self-center">Learning</span>
            </Link>
          </Button>
        </li>

        <h2 className="mt-8 mb-4 tabular"> Product</h2>
        <li>
          <Button asChild variant="ghost">
            <Link className="w-[calc(100%+32px)] justify-between -mx-4" to="/notes/conversational-interfaces"> Conversational interfaces
              <Separator className="mx-4 flex grow shrink mix-blend-multiply dark:mix-blend-lighten"></Separator>
              <span className="tabular text-sm font-normal text-muted-foreground self-center">Research</span>
            </Link>
          </Button>
        </li>

      </ul>
    </main>
  );
}
