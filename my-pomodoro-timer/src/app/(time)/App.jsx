import SelectIntervals from "./_components/selectIntervals"
import Time from "./page/tomatoTime"
import { Routes, Route, Link } from 'react-router-dom';
import ShortInterval from "./page/shortInterval"
import LongInterval from "./page/longInterval"
import Tarefas from "./_components/tarefas";

export default function App() {
  return (
    <div className="bg-slate-400/60 min-h-screen w-full justify-center items-center-safe flex">
      <div className="bg-neutral-200/80 rounded-md py-10 px-50 shadow-lg flex flex-row gap-25">
        <section className="flex flex-col justify-center items-center">
          <SelectIntervals />
          <Routes>
            <Route path="/" element={<Time />} />
            <Route path="/short-interval" element={<ShortInterval />} />
            <Route path="/long-interval" element={<LongInterval />} />
          </Routes>
        </section>
        <div className="w-0 h-[645px] origin-top-left outline outline-zinc-400" />
        <section className="flex flex-col gap-4 justify-center items-center">
          <Tarefas />
        </section>
      </div>
    </div>
  )
}
