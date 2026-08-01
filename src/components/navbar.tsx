import React from "react";
import { Link } from "react-router-dom";
import { GAMES } from "../data/game-data";
import { useTheme } from "../context/theme-context";

export const Navbar: React.FC = () => {
	const { toggleTheme } = useTheme();

	return (
		<header className="border-b backdrop-blur-xl sticky top-0 z-50 transition-colors duration-300 border-slate-200/80 bg-white/80 shadow-sm dark:border-slate-800/80 dark:bg-slate-950/80 dark:shadow-lg dark:shadow-black/20">
			<div className="w-full px-6 h-20 flex items-center justify-between">
				<Link to="/" className="flex items-center space-x-3 cursor-pointer">
					<div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
						<span className="text-xl font-black tracking-wider text-white">
							AH
						</span>
					</div>
					<div>
						<h1 className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
							GAME HUB
						</h1>
						<p className="text-xs font-medium text-slate-500 dark:text-slate-400">
							Phaser 3 Game Portal
						</p>
					</div>
				</Link>

				<div className="flex items-center space-x-4">
					{/* Theme Toggle Button */}
					<button
						onClick={toggleTheme}
						className="p-2.5 rounded-xl border transition-colors cursor-pointer bg-white border-slate-200 text-indigo-600 hover:bg-indigo-100 shadow-sm dark:bg-slate-900 dark:border-slate-800 dark:text-amber-400 dark:hover:bg-slate-800"
						title="Toggle Theme"
					>
						{/* Sun Icon (visible in dark mode) */}
						<svg
							className="w-5 h-5 hidden dark:block"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth="2"
								d="M12 3v1m0 16v1m9-9h-1M4 12H3m3.343-5.657l-.707-.707m12.728 12.728l-.707-.707M6.343 17.657l-.707.707m12.728-12.728l-.707.707M12 5a7 7 0 100 14 7 7 0 000-14z"
							/>
						</svg>
						{/* Moon Icon (visible in light mode) */}
						<svg
							className="w-5 h-5 block dark:hidden"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth="2"
								d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
							/>
						</svg>
					</button>

					<div className="hidden sm:flex items-center space-x-2 border px-3 py-1.5 rounded-full bg-white border-slate-200 text-slate-700 shadow-sm dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300">
						<span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
						<span className="text-xs font-semibold">
							{GAMES.length} Games Loaded
						</span>
					</div>
				</div>
			</div>
		</header>
	);
};
