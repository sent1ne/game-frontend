import { GameArena } from "@/components/game/GameArena"

function App() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-background p-4">
      <h1 className="text-center text-2xl font-semibold tracking-tight sm:text-3xl">
        Rock Paper Scissors
      </h1>

      <GameArena />
    </main>
  )
}

export default App