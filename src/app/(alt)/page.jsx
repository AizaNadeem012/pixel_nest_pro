import HeroAltNeon from "@/components/HeroAltNeon";
import HeroAltLight from "@/components/HeroAltLight";

export default function AltHome() {
  return (
    <main>
      <HeroAltNeon />
      <div className="bg-white text-black">
        <HeroAltLight />
      </div>
    </main>
  );
}


