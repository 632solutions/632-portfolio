import { createRoot } from "react-dom/client";
import Studio from "../components/Studio";

const root = document.getElementById("studio");
if (root) createRoot(root).render(<Studio />);
