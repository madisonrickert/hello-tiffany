import AnimatedGreeting from "@/components/animated-greeting";
import ConfettiShow from "@/components/confetti-show";

export default function Page() {
  return (
    <main className="relative grid min-h-dvh w-full place-items-center">
      <AnimatedGreeting />
      <ConfettiShow />
    </main>
  );
}
