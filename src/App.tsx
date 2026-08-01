import { Routes, Route } from "react-router-dom";
import { Dashboard } from "./pages/dashboard";
import { GamePage } from "./pages/game-page";
import { ThemeProvider } from "./context/theme-context";
import { RootLayout } from "./layouts/root-layout";

export function App() {
	return (
		<ThemeProvider>
			<Routes>
				<Route element={<RootLayout />}>
					<Route path="/" element={<Dashboard />} />
					<Route path="/play/:id" element={<GamePage />} />
				</Route>
			</Routes>
		</ThemeProvider>
	);
}

export default App;
