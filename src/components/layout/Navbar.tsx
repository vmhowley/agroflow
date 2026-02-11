import { useUIStore } from "@store/uiStore"

export default function Navbar() {
    const toggleSidebar = useUIStore((s) => s.toggleSidebar)

    return (
        <header className="h-14 dark:bg-slate-900 bg-white dark:shadow-slate-900 shadow-slate-200 dark:text-white text-slate-900 shadow px-4 flex items-center justify-between">
            <button
                onClick={toggleSidebar}
                className="md:hidden text-xl"
            >
                ☰
            </button>

            <span className="font-semibold">Panel</span>
        </header>
    )
}
