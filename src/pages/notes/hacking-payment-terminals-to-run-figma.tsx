import { Separator } from "@/components/ui/separator";
import { Code } from "@/components/code";
import { SoundButton } from "@/components/sound-button";

export default function HackingPaymentTerminals() {
  return (
    <>
      <h1>Hacking Payment Terminals to run Figma</h1>
      <time> October 26, 2024 </time>

      <p>This post addresses the issue of running Figma on low-end devices, but not in the way you may consider it an optimal engineering solution; it's more of a hack, a gambiarra.</p>

      <Separator className="my-6" />

      <div className="flex flex-col gap-6">
        <div className="flex flex-row gap-4">
          <SoundButton />
          <div className="flex flex-col">
            <span className="text-base"> Gambiarra </span>
            <span className="text-sm text-muted-foreground"> ɡɐ̃bɪaʁa </span>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-sm text-muted-foreground"> noun </span>
          <em> Clever, makeshift, and often temporary solution to a problem, typically created using available materials and ingenuity. A "MacGyver" style improvisation.</em>
        </div>
      </div>

      <Separator className="my-6" />

      <h2>Context</h2>
      <p>This happened when I was working at Stone, a fintech company that powers payments through credit card machines.</p>
      <p>My team wanted to redesign the main sales app from Stone, which moves millions of dollars every single day. As you might imagine, convincing a director's board of a big company to touch something of this magnitude was no small feat.</p>
      <p>Our best shot was to make the directors feel it in their hands. Not a presentation, not a slide deck — the product itself. Our job was to build the most remarkable version yet, put it in front of them, and let the experience do the talking.</p>

      <h2>The prototype</h2>
      <p>My process for creating prototypes is usually simple: design the screens, wire the flows, and run it on the device through Figma. We did all that — except test it on the payment terminal.</p>
      <p>When I asked the terminal design team how they handled demos, they told me they take screenshots of every screen and play them back in the gallery app. I knew this wouldn't work for us, so I set out to find a better way.</p>

      <h2>The Struggle</h2>
      <p>At first, I tried the obvious path — install Figma Mirror directly.</p>

      <img src="/notes/payment-terminal/update_devices_os.png" width={3840} height={2862} alt="Device OS update screen" className="bg-gray-100 rounded-sm object-cover mb-6" />

      <p>Okay, let's run it with an older version of the app and install it via USB.</p>

      <img src="/notes/payment-terminal/figma-sign-in.png" width={3840} height={2862} alt="Figma sign in screen" className="bg-gray-100 rounded-sm object-cover mb-6" />

      <p>Success! The app was installed successfully. Now I just have to sign in ...</p>

      <img src="/notes/payment-terminal/browser-error-message.png" width={3840} height={2862} alt="Browser error message" className="bg-gray-100 rounded-sm object-cover mb-6" />

      <p>The browser was not opening up, so I tried logging in from the browser before launching the app. After a few tries I managed to sign in successfully!</p>

      <img src="/notes/payment-terminal/home-page.png" width={3840} height={2862} alt="Figma home page on terminal" className="bg-gray-100 rounded-sm object-cover mb-6" />

      <p>Now for the easy part. I just had to open my design file and ...</p>

      <h2>The Major Problem</h2>

      <img src="/notes/payment-terminal/os-dead.png" width={3840} height={2862} alt="OS crash screen" className="bg-gray-100 rounded-sm object-cover mb-6" />

      <p>The whole OS crashed and restarted in the middle of the process. I thought this could only be a bug, and tried again. Same thing — crash and reboot.</p>

      <Code code={"```bash\n    lowmemorykiller lmkd Kill 'com.figma.mirror';\n    reason: low watermark is breached and swap is low\n  ```"} />

      <Code code={"```bash\n    MemTotal: 0.843 GB\n    MemFree: 0.022 GB\n    MemAvailable: 0.355 GB\n  ```"} />

      <p>Quite shocking! Figma requires 2 GB of RAM, but my device barely had 300 MB available.</p>

      <h2>A New Perspective</h2>
      <p>So I downloaded Chrome Remote Desktop, hosted a session on my MacBook, adjusted the aspect ratio to vertical, zoomed in, and opened the session on the payment terminal. Suddenly, it worked. Interactive, responsive, and on the very device the directors already knew.</p>

      <div className="flex w-full justify-center gap-4 mb-6">
        <video src="/notes/payment-terminal/timeline1.mp4" className="my-0 border w-1/2 bg-gray-100 rounded-lg object-contain" autoPlay loop muted playsInline />
        <video src="/notes/payment-terminal/timeline2.mp4" className="my-0 border w-1/2 bg-gray-100 rounded-lg object-contain" autoPlay loop muted playsInline />
      </div>

      <h2>The Moment</h2>
      <blockquote>"Wait… is this already developed? When can we launch this to customers?"</blockquote>
      <p>Exactly the response we wanted. They were convinced. We got the green light to bring in a new development team and push the project forward.</p>

      <h2>Final Thoughts</h2>
      <p>This experience taught me a lasting lesson: no amount of words, slides, or decks is worth a product demo. When people can touch the future, they don't need convincing.</p>
    </>
  );
}
