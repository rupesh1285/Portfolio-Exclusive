import Cursor from "@/components/Cursor";
import SiteHeader from "@/components/SiteHeader";
import SceneTwo from "@/components/scene2/SceneTwo";
import SceneOne from "./SceneOne";
import SceneThree from "./SceneThree";
import SceneFour from "./SceneFour";

export default function Home() {
  return (
    <>
      <a href="#work" className="fixed left-4 top-4 z-[60] -translate-y-24 bg-white px-4 py-3 text-sm text-black focus:translate-y-0">
        Skip to work
      </a>
      <Cursor />
      <SiteHeader />
      <main>
        <SceneOne />
        <SceneTwo />
        <SceneThree />
        <SceneFour />
      </main>
    </>
  );
}
