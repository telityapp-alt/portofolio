export default function ConversationalInterfaces() {
  return (
    <>
      <h1>Edgard, the chatbot</h1>
      <time> December 03, 2018 </time>

      <h2>Abstract</h2>
      <p>There is a growing interest in chatbots, which are applications that involve a dialogue with humans using natural language. This article aims to understand the effects of natural interactions in experiments with conversation robots by analyzing methods used in available digital services and consolidating these learnings through the creation of a conversational interface.</p>

      <h2>The Edgard project</h2>
      <p>The concept of the Edgard robot arises from questioning and satirizing, through its ironic speech, thoughts often associated with the emergence of intelligent machines, such as machines dominating the world and being more intelligent than human beings.</p>
      <p>With insecure and sometimes flawed responses, the robot breaks the expectations of a super-intelligent machine. It exposes a point of view of the machine as a tool, demonstrating that even though they may seem terrifying, all their intentions and actions are still constructed and created by human beings.</p>

      <h2>The context</h2>
      <p>The narrative begins when Senac students find an artificial intelligence abandoned at the university for decades. When they turn on the machine, the robot informs them that it was part of a very advanced project for its time and was built by a big fan of Alan Turing.</p>

      <h2>The prototype</h2>
      <img src="/edgard/edgard-project.png" width={1200} height={475} alt="Edgard chatbot project" className="rounded-sm object-cover mb-6" />
      <p>The website was built using HTML, CSS, and Javascript to expand the possible usage scenarios for the experience. All files were hosted on Heroku, a cloud platform that supports several programming languages and runs the robot application programmed in Python using Watson Assistant.</p>

      <h2>User flow</h2>
      <p>During the interaction with the robot, the project conversation flow occurs in 5 steps:</p>
      <ol>
        <li>A person sends a message to the robot through the website</li>
        <li>The website requests the server to deliver this message's content to the robot application.</li>
        <li>The application makes a content request with the user's message to Watson Assistant.</li>
        <li>Watson Assistant returns a response based on the rules delimited for the application.</li>
        <li>The application delivers the response to the server, which sends the message to the website.</li>
      </ol>

      <h2>Conclusion</h2>
      <p>Chatbots represent a new paradigm for how people will interact with data and services in the future. The results of this study provide much-needed insight into leveraging conversational experiences through human-machine interactions.</p>
    </>
  );
}
