import React, { useState } from "react";
import { Link } from "react-router-dom";
import { GAMES } from "../data/game-data";

export const Dashboard: React.FC = () => {
	const [searchQuery, setSearchQuery] = useState("");

	// Filter games based on search query
	const filteredGames = GAMES.filter(
		(game) =>
			game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
			game.description.toLowerCase().includes(searchQuery.toLowerCase()),
	);

	return (
		<div className="min-h-screen flex flex-col transition-colors duration-300 scrollbar-thin bg-slate-50 text-slate-950 scrollbar-thumb-slate-300 scrollbar-track-slate-50 dark:bg-slate-950 dark:text-slate-100 dark:scrollbar-thumb-slate-800 dark:scrollbar-track-slate-950">
			{/* Hero Section */}
			<section className="relative overflow-hidden border-b py-16 px-6 transition-colors duration-300 border-slate-200 bg-gradient-to-b from-indigo-50/50 via-white to-slate-50 text-slate-900 dark:border-slate-800 dark:bg-gradient-to-b dark:from-indigo-950/40 dark:via-slate-900/40 dark:to-slate-950 dark:text-slate-100">
				<div className="w-full px-6 flex flex-col items-center text-center space-y-6 relative z-10">
					<span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-500 border border-indigo-500/20 text-xs font-bold uppercase tracking-widest">
						Arcade & Simulation Hub
					</span>
					<h1 className="text-4xl md:text-6xl font-black tracking-tight max-w-3xl">
						Explore and Test Games
					</h1>
					<p className="text-base md:text-lg max-w-2xl text-slate-600 dark:text-slate-400">
						Browse our game collection and test them across different
						screen layouts.
					</p>
				</div>
			</section>

			{/* Main Content Dashboard */}
			<main className="flex-1 w-full px-6 py-12">
				<div className="max-w-[1600px] mx-auto">
					<div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
						<div>
							<h2 className="text-3xl md:text-4xl font-black tracking-tight mb-2">
								Select Your Mission
							</h2>
							<p className="text-base max-w-xl text-slate-600 dark:text-slate-400">
								Launch directly into your built Phaser projects
								instantly with full audio and controls support.
							</p>
						</div>

						{/* Search Bar with Clear Button */}
						<div className="relative w-full md:w-80">
							<span className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-slate-400">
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
										d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
									/>
								</svg>
							</span>
							<input
								type="text"
								placeholder="Search games..."
								value={searchQuery}
								onChange={(e) => setSearchQuery(e.target.value)}
								className="w-full pl-11 pr-10 py-3.5 rounded-2xl border text-sm transition-all outline-none focus:ring-2 focus:ring-indigo-500 bg-white border-slate-200 text-slate-900 placeholder-slate-400 shadow-sm dark:bg-slate-900 dark:border-slate-800 dark:text-white dark:placeholder-slate-500 dark:shadow-inner"
							/>
							{searchQuery && (
								<button
									onClick={() => setSearchQuery("")}
									className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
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
											strokeWidth="2"
											d="M6 18L18 6M6 6l12 12"
										/>
									</svg>
								</button>
							)}
						</div>
					</div>

					{/* Thumbnail Cards Grid */}
					{filteredGames.length === 0 ? (
						<div className="text-center py-20">
							<p className="text-lg font-medium text-slate-400 dark:text-slate-500">
								No games found matching "{searchQuery}".
							</p>
						</div>
					) : (
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
							{filteredGames.map((game) => (
								<div
									key={game.id}
									className="group relative border rounded-2xl overflow-hidden transition-all duration-300 flex flex-col hover:-translate-y-1 hover:border-indigo-500/50 bg-white border-slate-200 shadow-md hover:shadow-xl dark:bg-slate-900/80 dark:border-slate-800/80 glow-hover"
								>
									{/* Thumbnail Container */}
									<div className="relative h-52 w-full overflow-hidden bg-slate-100 dark:bg-slate-950">
										<img
											src={game.thumbnail}
											alt={game.title}
											className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
											onError={(e) => {
												const target = e.target as HTMLElement;
												target.style.display = "none";
											}}
										/>
										<div className="absolute inset-0 bg-gradient-to-t opacity-80 from-slate-900/40 via-transparent to-transparent dark:from-slate-900 dark:via-transparent dark:to-transparent" />

										{/* Game Types Badges Overlay */}
										<div className="absolute top-3 right-3 flex flex-wrap gap-1.5 justify-end">
											{game.type && game.type.length > 0 ? (
												game.type.map((t, idx) => (
													<span
														key={idx}
														className="bg-slate-950/80 backdrop-blur-md border border-slate-700/50 text-indigo-400 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-md"
													>
														{t}
													</span>
												))
											) : (
												<span className="bg-slate-950/70 backdrop-blur-md border border-slate-700/50 text-indigo-400 text-xs font-bold px-2.5 py-1 rounded-full shadow-md">
													Phaser 3
												</span>
											)}
										</div>
									</div>

									{/* Card Body */}
									<div className="p-6 flex flex-col flex-1 justify-between">
										<div>
											<h3 className="text-xl font-bold mb-2 group-hover:text-indigo-500 transition-colors">
												{game.title}
											</h3>
											<p className="text-sm mb-6 line-clamp-2 leading-relaxed text-slate-600 dark:text-slate-400">
												{game.description}
											</p>
										</div>

										<Link
											to={`/play/${game.id}`}
											className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-bold text-sm rounded-xl transition-all shadow-lg shadow-indigo-600/25 flex items-center justify-center space-x-2 group-hover:shadow-indigo-500/40 text-center cursor-pointer"
										>
											<span>PLAY NOW</span>
											<svg
												className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
												fill="none"
												stroke="currentColor"
												viewBox="0 0 24 24"
											>
												<path
													strokeLinecap="round"
													strokeLinejoin="round"
													strokeWidth="2.5"
													d="M9 5l7 7-7 7"
												/>
											</svg>
										</Link>
									</div>
								</div>
							))}
						</div>
					)}
				</div>
			</main>
		</div>
	);
};
