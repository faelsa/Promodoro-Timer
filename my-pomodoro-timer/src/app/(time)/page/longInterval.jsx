import { useState } from "react"

export default function LongInterval() {
    const [time, setTime] = useState(15 * 60)
    const [isRunning, setIsRunning] = useState(false)

    async function startTimer() {
        setIsRunning(true)
        try {
            let currentTime = time
            while (currentTime > 0) {
                await new Promise((resolve) => setTimeout(resolve, 1000))
                currentTime -= 1
                setTime(currentTime)
                if (currentTime === 0) {
                    alert("Tempo esgotado!")
                }
            }
        } catch (err) {
            console.error("Erro ao iniciar o temporizador:", err)
        } finally {
            setIsRunning(false)
            setTime(15 * 60)
        }
    }

    return (
        <div className="flex flex-col py-4 px-3 gap-14 items-center justify-center">
            <h2 className="text-neutral-700 text-9xl font-bold">{`${Math.floor(time / 60)}:${String(time % 60).padStart(2, "0")}`}</h2>
            <button disabled={isRunning} onClick={() => startTimer()} className="py-2 px-12 bg-slate-400 rounded-sm shadow-[0px_4px_1px_0px_rgba(42,64,84,0.60)] text-slate-700 text-2xl font-bold hover:bg-slate-500 transition-all hover:text-slate-300 disabled:opacity-50 disabled:cursor-not-allowed">
                Começar
            </button>
        </div>
    )
}