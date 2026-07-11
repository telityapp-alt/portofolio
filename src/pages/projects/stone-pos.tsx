import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import ImageComponent from "@/components/ImageComponent";
import VideoComponent from "@/components/video-component";

export default function StonePosPage() {
  return (
    <article>
      <h1> Stone Payment Terminal </h1>
      <time> October 10, 2024 </time>

      <ImageComponent width={3840} height={3000} src="/projects/stone-pos/sales-home.png" alt="Stone POS app showing product catalog with clothing items and accessories" className="bg-white" />

      <p> In 2024, we set out to build one of the most ambitious products in Stone's history. A new point-of-sale (POS) product that helps merchants issue invoices, track sales, manage cash flow, and control inventory all in one place. </p>
      <p> It all started with a shift in the market. Brazil had just passed a law requiring SMBs to issue electronic invoices. Most companies responded by building compliance features. But we saw an opportunity to rethink how small businesses run their operations altogether. </p>

      <h2> The Challenge </h2>
      <p> Entrepreneurs usually turn to software when running their business starts to outgrow spreadsheets and gut instinct. They want visibility. They want control. They want tools that make everyday decisions easier. </p>
      <p> But the reality is that most POS systems do not deliver that. They are built decades ago, patched over time, and often too rigid, too expensive, or too complicated for small merchants to use. They solve one piece of the puzzle but force the user to juggle the rest manually. </p>
      <p> We wanted to change that. We believed that if we built sales management features natively into Stone, deeply integrated with payments and banking, we could make those daily decisions seamless and, in doing so, significantly increase customer lifetime value. </p>

      <h2> Who We Built It For </h2>
      <p> We decided to start small, literally. Our first version focused on small retailers: up to five employees, one store, and around 300 SKUs. Most of them still manage sales manually, track inventory with pen and paper, and depend on accountants to stay compliant. </p>
      <p> These are the businesses that do not want complexity. They want clarity. They want tools that work out of the box, require no setup, and integrate naturally into the way they already operate.</p>

      <h2> Introducing the POS </h2>

      <ImageComponent className="bg-white" width={5168} height={3876} src="/projects/stone-pos/onboarding-1.png" alt="Stone POS onboarding screen showing benefits of selling with registered products" />
    </article>
  );
}
