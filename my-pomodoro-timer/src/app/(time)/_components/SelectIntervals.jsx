import { Link } from "react-router-dom";

export default function SelectIntervals() {
    return (
        <div className="flex flex-row gap-3">
            <Link to="/" className="py-2 px-2.5 bg-slate-400/50 rounded-sm hover:bg-slate-400 transition text-center text-slate-700 text-lg font-bold">
                Pomodoro
            </Link>
            <Link to="/short-interval" className="py-2 px-2.5 bg-slate-400/50 rounded-sm hover:bg-slate-400 transition text-center text-slate-700 text-lg font-bold">
                Intervalo Curto
            </Link>
            <Link to="/long-interval" className="py-2 px-2.5 bg-slate-400/50 rounded-sm hover:bg-slate-400 transition text-center text-slate-700 text-lg font-bold">
                Intervalo Longo
            </Link>
        </div>
    )
}