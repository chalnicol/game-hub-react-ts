import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { GAMES } from "../data/game-data";

export const GamePage: React.FC = () => {
	const { id } = useParams<{ id: string }>();

	const game = GAMES.find((g) => g.id === id);

	const [activeView, setActiveView] = useState<string>(() => {
		return game && game.type && game.type.length > 0
			? game.type[0].toLowerCase()
			: "web";
	});

	useEffect(() => {
		if (game && game.type && game.type.length > 0) {
			setActiveView(game.type[0].toLowerCase());
		}
	}, [game]);

	if (!game) {
		return (
			<div className="flex-1 flex flex-col items-center justify-center p-6 bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
				<h2 className="text-2xl font-bold mb-4">Game Not Found</h2>
				<p className="mb-6 text-slate-600 dark:text-slate-400">
					The game you are looking for does not exist.
				</p>
				<Link
					to="/"
					className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 font-bold text-white rounded-xl transition-colors shadow-lg shadow-indigo-600/30"
				>
					Return to Hub
				</Link>
			</div>
		);
	}

	const isMobileView = activeView === "mobile";

	return (
		<div className="flex-1 flex flex-col lg:flex-row w-full min-h-[calc(100vh-5rem)] overflow-hidden">
			{/* Dynamic Game Container Area */}
			<div className="flex-1 flex items-center justify-center p-4 lg:p-6 relative overflow-hidden bg-slate-100/50 dark:bg-slate-950/40">
				{game.type.length > 1 && (
					<div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 lg:bottom-auto lg:left-6 lg:top-1/2 lg:-translate-y-1/2 z-30 flex flex-row lg:flex-col items-center p-2 rounded-2xl border backdrop-blur-md shadow-xl bg-white/80 border-slate-200 text-slate-700 dark:bg-slate-900/80 dark:border-slate-800 dark:text-slate-300">
						<span className="hidden lg:block text-[9px] font-extrabold uppercase tracking-widest mb-2 px-1 text-indigo-500">
							View
						</span>
						<div className="flex flex-row lg:flex-col space-x-2 lg:space-x-0 lg:space-y-2">
							{game.type.map((t) => {
								const isSelected = activeView === t.toLowerCase();
								const isMobile = t.toLowerCase() === "mobile";
								return (
									<button
										key={t}
										onClick={() => setActiveView(t.toLowerCase())}
										title={`${t.toUpperCase()} View`}
										className={`p-3 rounded-xl transition-all cursor-pointer flex items-center justify-center group relative ${
											isSelected
												? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
												: "bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 dark:bg-slate-800/50 dark:hover:bg-slate-800 dark:text-slate-400 dark:hover:text-white"
										}`}
									>
										{isMobile ? (
											<svg
												className="w-5 h-5"
												fill="none"
												stroke="currentColor"
												viewBox="0 0 24 24"
											>
												<path
													strokeLinecap="round"
													strokeLinejoin="round"
													strokeWidth="2"
													d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
												/>
											</svg>
										) : (
											<svg
												className="w-5 h-5"
												fill="none"
												stroke="currentColor"
												viewBox="0 0 24 24"
											>
												<path
													strokeLinecap="round"
													strokeLinejoin="round"
													strokeWidth="2"
													d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
												/>
											</svg>
										)}

										<span className="absolute bottom-full mb-3 lg:bottom-auto lg:left-full lg:ml-3 lg:mb-0 px-2 py-1 bg-slate-900 text-white text-[10px] font-bold uppercase tracking-wider rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-md border border-slate-700">
											{t} View
										</span>
									</button>
								);
							})}
						</div>
					</div>
				)}

				{/* Both iframe components are conditionally switched using standard rendering here. 
            Because switching views completely swaps the container layout structural dimensions (9:19 vs 16:9), 
            unmounting/remounting ensures the aspect-ratio calculations and CSS constraints properly fit 
            within the available parent screen space without breaking flex scaling. */}
				<div className="relative w-full h-full flex items-center justify-center">
					{isMobileView ? (
						<div className="relative h-[80vh] min-h-[480px] max-h-[650px] lg:max-h-[850px] aspect-[9/19] rounded-[40px] p-3 shadow-2xl border-4 flex flex-col shrink-0 transition-colors duration-300 bg-white border-slate-300 shadow-slate-300/50 dark:bg-slate-900 dark:border-slate-700">
							<div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-28 h-3.5 rounded-full z-10 flex items-center justify-center transition-colors duration-300 bg-slate-200 dark:bg-slate-950">
								<div className="w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-800"></div>
							</div>
							<div className="w-full h-full bg-black rounded-[30px] overflow-hidden relative mt-2">
								<iframe
									src={game.path}
									title={`${game.title}-mobile`}
									className="w-full h-full border-none"
									allow="autoplay; fullscreen; gamepad"
								/>
							</div>
						</div>
					) : (
						<div className="relative xl:h-[82vh] xl:max-h-[750px] xl:w-auto xl:max-w-full h-auto w-full aspect-[16/9] max-w-6xl rounded-2xl overflow-hidden shadow-2xl border-4 flex flex-col shrink-0 transition-colors duration-300 bg-white border-slate-300 shadow-slate-300/50 dark:bg-slate-900 dark:border-slate-700">
							<div className="h-10 border-b px-4 flex items-center justify-between shrink-0 transition-colors duration-300 bg-slate-100 border-slate-200 dark:bg-slate-950 dark:border-slate-800">
								<div className="flex items-center space-x-2">
									<div className="w-3 h-3 rounded-full bg-red-500/80"></div>
									<div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
									<div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
								</div>
								<div className="border px-4 py-1 rounded-md text-[11px] font-mono w-72 text-center truncate transition-colors duration-300 bg-white border-slate-300 text-slate-600 shadow-sm dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400">
									{game.path}
								</div>
								<div className="w-12"></div>
							</div>
							<div className="w-full flex-1 bg-black overflow-hidden relative">
								<iframe
									src={game.path}
									title={`${game.title}-web`}
									className="w-full h-full border-none"
									allow="autoplay; fullscreen; gamepad"
								/>
							</div>
						</div>
					)}
				</div>
			</div>

			{/* Details Sidebar */}
			<aside className="w-full lg:w-96 border-t lg:border-t-0 lg:border-l p-6 flex flex-col space-y-6 shrink-0 overflow-y-auto self-stretch transition-colors duration-300 bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-800">
				<div>
					<h2 className="text-2xl font-black mb-1">{game.title}</h2>
					{/* <p className="text-xs text-indigo-500 font-semibold uppercase tracking-wider">
						Active View: {activeView}
					</p> */}

					{game.type && game.type.length > 0 && (
						<div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
							{game.type.map((t, idx) => (
								<span key={idx}>
									{t}
									{idx < game.type.length - 1 ? " • " : ""}
								</span>
							))}
						</div>
					)}
				</div>

				<div>
					<h3 className="text-xs font-bold uppercase tracking-wider mb-2 text-slate-500 dark:text-slate-400">
						Description
					</h3>
					<p className="text-sm leading-relaxed p-4 rounded-xl border bg-slate-50 border-slate-200 text-slate-700 dark:bg-slate-950/50 dark:border-slate-800 dark:text-slate-300">
						{game.description}
					</p>
				</div>

				<div>
					<h3 className="text-xs font-bold uppercase tracking-wider mb-2 text-slate-500 dark:text-slate-400">
						Tech Stack
					</h3>
					<div className="flex flex-wrap gap-2">
						{game.techStack.map((tech, idx) => (
							<span
								key={idx}
								className="text-xs font-semibold px-3 py-1.5 rounded-lg border bg-slate-100 border-slate-200 text-slate-800 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200"
							>
								{tech}
							</span>
						))}
					</div>
				</div>

				<div>
					<h3 className="text-xs font-bold uppercase tracking-wider mb-2 text-slate-500 dark:text-slate-400">
						Source Target
					</h3>
					<div className="text-xs font-mono px-3 py-2 rounded-lg border truncate bg-slate-50 border-slate-200 text-slate-600 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-400">
						{game.path}
					</div>
				</div>

				<Link
					to="/"
					className="flex items-center mt-auto space-x-2 px-4 py-3 rounded-xl border font-semibold text-sm transition-colors cursor-pointer bg-red-500 border-red-400 text-white hover:bg-red-400 shadow-sm"
				>
					<svg
						className="w-4 h-4"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth="2.5"
							d="M15 19l-7-7 7-7"
						/>
					</svg>
					<span>Back to Dashboard</span>
				</Link>
			</aside>
		</div>
	);
};
