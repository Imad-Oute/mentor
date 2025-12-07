import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import "./styles/typography.css";
import "./styles/animations.css";
import "./styles/animations-advanced.css";
import { validateEnvironment, logEnvironmentConfig } from "./lib/envValidator";
import { initLenis } from "./lib/lenis.config";

// Validate environment on app startup
const envValidation = validateEnvironment();
logEnvironmentConfig();

if (!envValidation.valid) {
  console.warn("⚠️  Environment validation failed. Some features may not work correctly.");
  console.warn("Please check your .env file and ensure all required variables are set.");
}

// Initialize smooth scrolling
initLenis();

createRoot(document.getElementById("root")!).render(<App />);
