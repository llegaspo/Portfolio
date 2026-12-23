import ContactSection from "../components/contact/contactSection";
import BestProjects from "../components/home/bestProjects";
import FirstScreen from "../components/home/firstScreen";
import Jobs from "../components/home/jobs";
import MoreWork from "../components/home/moreWork";
import RoadBar from "../components/home/roadBar";

export default function Home() {
  return (
    <div className="home">
      <FirstScreen />
      <main>
        <Jobs />
        <BestProjects />
        <MoreWork />
        <ContactSection heading="h2" />
      </main>
      <RoadBar />
    </div>
  );
}
