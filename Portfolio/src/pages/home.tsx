import BestProjects from "../components/home/bestProjects";
import FirstScreen from "../components/home/firstScreen";
import Jobs from "../components/home/jobs";
import MoreWork from "../components/home/moreWork";

export default function Home() {
  return (
    <>
      <FirstScreen />
      <main>
        <Jobs />
        <BestProjects />
        <MoreWork />
      </main>
    </>
  );
}
