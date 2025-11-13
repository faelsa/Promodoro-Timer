import { useState } from "react"

export default function Tarefas() {
    const [ tarefa, setTarefa ] = useState("");
    const [ tarefas, setTarefas ] = useState([]);
    
    function adicionarTarefa() {
        if(tarefa?.trim()) {
            setTarefas([...tarefas, tarefa]);
            console.log('Tarefa adicionada com sucesso!')
            setTarefa("");
        }
    }

    return (
        <div className="flex flex-col gap-6 justify-center items-center">
            <h1 className="text-neutral-700 text-5xl font-bold">Tarefas</h1>
            <div className="flex items-center gap-2">
                <input 
                    type="text" 
                    placeholder="Adicione uma nova tarefa"
                    value={tarefa}
                    onChange={(e) => setTarefa(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && adicionarTarefa()}
                    className="flex-1 px-4 py-2 border border-neutral-300 rounded-md placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-slate-400"
                />
                <button 
                    onClick={adicionarTarefa}
                    className="p-2 bg-slate-400 rounded-md hover:bg-slate-500 transition-all"
                >
                    ✓
                </button>
            </div>
            <div className="container  rounded-[5px] px-15 py-2 max-h-80 max-w-80 w-full overflow-y-auto">
                <div className="flex flex-col m-1.5 gap-3">
                    { tarefas.map((t, index) => (
                        <div key={index}>
                            <h1 className="text-neutral-700 text-base font-normal"><span>{String(index + 1).padStart(2, "0")} -</span> {t}</h1>
                            <div className="px-22 outline outline-offset-[-0.50px] outline-zinc-400" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}