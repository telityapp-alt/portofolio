import ImageComponent from "@/components/ImageComponent";
import VideoComponent from "@/components/video-component";

export default function LuminiPage() {
  return (
    <article>
      <h1>Lumini</h1>
      <time> December 03, 2018 </time>

      <p>Lumini is an app that helps you learn about your values, skills, and interests while getting in touch with some professions to make a responsible career choice.</p>
      <p> I was responsible for the interaction design, research, and strategy for Lumini, working with two other visual designers to create our app.</p>

      <ImageComponent width={1280} height={900} className="bg-white" src="/projects/lumini/home.png" alt="Lumini mobile app home screen" />

      <h2> Empowering Students </h2>
      <p> We have all been there. High school is coming to an end, and we still don't have an answer to the famous question: "What do you want to be when you grow up?". </p>
      <p> To understand the scale of this problem, we started looking for quantitative research. We found out that only 41% of students graduate from college in four years. </p>

      <ImageComponent width={2000} height={1112} src="/projects/lumini/Overview_lumini-p-2000.png" alt="Lumini app overview" />

      <h2> Gathering Information </h2>
      <p> At the start of the project, we didn't have a defined scope or specific goals for the career choice experience. To ensure we had viable user value and impact, we conducted a series of user research sessions. </p>

      <ImageComponent width={1260} height={874} src="/projects/lumini/group-photo.png" alt="Group photo of students in user research" />

      <h2> What does "Career" mean to you? </h2>
      <p> We interviewed five high school and ten undergrad students in São Paulo. </p>

      <div className="flex flex-col gap-8 mb-4">
        <div className="flex flex-row gap-8">
          <img className="size-20 sm:w-40 sm:h-40 border-none" src="/projects/lumini/Ilustration-1.svg" alt="Illustration of person with multiple interests" width={290} height={272} />
          <div className="content-center">
            <h3>"I like way too many things"</h3>
            <p>Students were frustrated when they enjoyed too many activities but couldn't find a way to narrow down their options.</p>
          </div>
        </div>
        <div className="flex flex-row gap-8">
          <img className="size-20 sm:w-40 sm:h-40 border-none" src="/projects/lumini/Ilustration-2.svg" alt="Illustration representing career quizzes" width={290} height={272} />
          <div className="content-center">
            <h3>"I've done some career quizzes"</h3>
            <p>Students felt lost when they searched online for solutions and found only superficial information.</p>
          </div>
        </div>
        <div className="flex flex-row gap-8">
          <img className="size-20 sm:w-40 sm:h-40 border-none" src="/projects/lumini/Ilustration-3.svg" alt="Illustration of student who never visited university" width={290} height={272} />
          <div className="content-center">
            <h3>"I've never set foot in a college"</h3>
            <p>Often, high school students never had the opportunity to visit a university.</p>
          </div>
        </div>
        <div className="flex flex-row gap-8">
          <img className="size-20 sm:w-40 sm:h-40 border-none" src="/projects/lumini/Ilustration-4.svg" alt="Illustration of confident student" width={290} height={272} />
          <div className="content-center">
            <h3>"I am sure about my choice"</h3>
            <p>Students that were confident about their decisions had already talked to workers from their desired occupation.</p>
          </div>
        </div>
      </div>

      <h2>Introducing Lumini</h2>
      <p>Life is made up of choices. Sometimes a single decision can inspire people to do the best work of their lives. Lumini is here to help you make one of many important decisions in your life.</p>

      <VideoComponent src="../projects/lumini/onboarding2-transcode.mp4" />

      <h3>Defining your profile</h3>
      <p>We identify the student's professional maturity level through activities and questionnaires and categorize them into five different user models.</p>

      <VideoComponent src="../projects/lumini/Gostos-1-transcode.mp4" />

      <h3>Reflecting on your skills</h3>
      <p>We created activities that encourage students to reflect on their personalities and motivates them to understand that their strengths, passions, and interests correlate to some professions.</p>

      <VideoComponent src="../projects/lumini/Experienciando-1-transcode.mp4" />

      <h3> Getting in touch with professions </h3>
      <p>We suggest students select at least three occupations and search for information about these jobs.</p>

      <VideoComponent src="../projects/lumini/jornada-transcode.mp4" />

      <h3>Ending the journey</h3>
      <p>Lastly, we help students find their desired occupation no matter how many times they want to iterate on the journey.</p>
    </article>
  );
}
