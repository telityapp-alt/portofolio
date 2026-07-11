import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import ImageComponent from "@/components/ImageComponent";
import VideoComponent from "@/components/video-component";

export default function StoneLinkPage() {
  return (
    <article>
      <h1> Link.me </h1>
      <time> December 03, 2020 </time>

      <ImageComponent priority width={3840} height={2670} src="/projects/stone-link/images/stone-link.png" alt="Stone Link payment app interface" className="bg-white" />

      <h2> About </h2>
      <p>Link.me is a payment link app created to help businesses sell online without a website. With over 100 million payments across 10,000 companies, its core audience is made up of brick-and-mortar business owners.</p>
      <p> I was a Senior Product Designer in Link.me, where I led the product strategy and design for the mobile team. Later the product got incorporated by Stone.</p>

      <h2> Context </h2>
      <p> In 2019, Brazil started the lockdown due to Covid-19, and merchants were forced to completely suspend their physical operations. What product can we build to help small businesses survive by selling online and shift into digital? </p>

      <h2>Research</h2>
      <p> When I joined the team as their first product designer, they were stuck deciding features to match our competitors in the market. Even though this strategy has its benefits, it was not helping us to increase our activation rate and reduce our churn. </p>
      <p> To distinguish ourselves in an already competitive and mature market, we needed user research to help us translate insights into features that address customer's behaviors and motivations. </p>

      <h2>Research Insights</h2>
      <p> We interviewed 15 customers to learn about the expectations and ideas for improvement they had about our product. We also asked customers to walk us through how they complete their management tasks and their daily frustrations. </p>

      <div className="flex flex-col gap-8 mb-4">
        <div className="flex flex-row gap-8">
          <img className="bg-white size-20 sm:w-40 sm:h-40 rounded-full" src="/projects/stone-link/illustrations/5.svg" alt="Icon representing account permissions" width={160} height={160} />
          <div className="content-center">
            <h3> I need different account permissions. </h3>
            <p> The business owner did not feel protected inviting employees to his company account because they would see all its balance, sales, and withdrawal money. </p>
          </div>
        </div>
        <div className="flex flex-row gap-8">
          <img className="bg-white size-20 sm:w-40 sm:h-40 rounded-full" src="/projects/stone-link/illustrations/4.svg" alt="Icon representing desktop management" width={160} height={160} />
          <div className="content-center">
            <h3> I need a desktop version to manage my business. </h3>
            <p> Customers needed a consolidated view and flow to manage the spreadsheets from custom tools on their computers besides Link.me. </p>
          </div>
        </div>
        <div className="flex flex-row gap-8">
          <img className="bg-white size-20 sm:w-40 sm:h-40 rounded-full" src="/projects/stone-link/illustrations/3.svg" alt="Icon representing tax reporting" width={160} height={160} />
          <div className="content-center">
            <h3> I need to know how much taxes I paid </h3>
            <p> Customers expressed that executing payment conciliation at the end of the month was extremely hard considering Link.me didn't provide expense reports. </p>
          </div>
        </div>
        <div className="flex flex-row gap-8">
          <img className="p-2 bg-white size-20 sm:w-40 sm:h-40 rounded-full" src="/projects/stone-link/illustrations/1.svg" alt="Icon representing faster cash flow" width={160} height={160} />
          <div className="content-center">
            <h3> "I need a faster cash flow." </h3>
            <p> Link.me only offered two anticipation models, 30 days and 15 days. Still, it wasn't fast enough to ensure cash flow for some kinds of businesses. </p>
          </div>
        </div>
      </div>

      <h2> Improving Link.me </h2>
      <ImageComponent width={3840} height={2670} src="/projects/stone-link/images/home.png" alt="Stone Link mobile app home screen" className="bg-white" />
      <ImageComponent width={3840} height={2670} src="/projects/stone-link/images/flow-preview.png" alt="Stone Link app flow preview" className="bg-white" />
      <ImageComponent width={3840} height={2670} src="/projects/stone-link/images/flow-preview-2.png" alt="Stone Link app flow preview 2" className="bg-white" />
      <ImageComponent width={3840} height={2670} src="/projects/stone-link/images/flow-preview-3.png" alt="Stone Link app flow preview 3" className="bg-white" />
      <ImageComponent width={3840} height={2670} src="/projects/stone-link/images/link-details.png" alt="Stone Link payment link details" className="bg-white" />

      <h3> New management levels for merchants </h3>
      <ImageComponent width={4698} height={3252} src="/projects/stone-link/images/permissions-1.png" alt="Stone Link permissions screen 1" className="p-10 bg-white" />
      <ImageComponent width={4698} height={3252} src="/projects/stone-link/images/permissions-2.png" alt="Stone Link permissions screen 2" className="p-10 bg-white" />

      <h3> From mobile to desktop </h3>
      <ImageComponent width={4698} height={3252} src="/projects/stone-link/images/desktop-2.png" alt="Stone Link desktop web interface" className="p-10 bg-white" />
      <ImageComponent width={4698} height={3252} src="/projects/stone-link/images/desktop-1.png" alt="Stone Link desktop dashboard" className="p-10 bg-white" />
      <ImageComponent width={4698} height={3252} src="/projects/stone-link/images/desktop-4.png" alt="Stone Link desktop analytics" className="p-10 bg-white" />
      <ImageComponent width={4650} height={3252} src="/projects/stone-link/images/desktop-3.png" alt="Stone Link desktop financial tools" className="p-10 bg-white" />

      <h2> Results </h2>
      <div className="grid grid-rows mt-4 gap-6 sm:grid-cols-3 lg:grid-cols-3">
        <Card><CardHeader className="py-4"><CardDescription> Activation rate </CardDescription><CardTitle>+24%</CardTitle></CardHeader></Card>
        <Card><CardHeader className="py-4"><CardDescription> Revenue </CardDescription><CardTitle>+20%</CardTitle></CardHeader></Card>
        <Card><CardHeader className="py-4"><CardDescription> Churn </CardDescription><CardTitle>-17%</CardTitle></CardHeader></Card>
      </div>
    </article>
  );
}
