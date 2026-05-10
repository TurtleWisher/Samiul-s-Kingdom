import { ThemeToggle } from "@/components/ui/ThemeToggle";

export default function Home() {
  return (
    <main style={{ padding: "2rem" }}>
      <ThemeToggle />
      <h1 style={{ marginTop: "1rem" }}>{"Samiul's Kingdom"}</h1>
    </main>
  );
}