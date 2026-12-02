import { defineConfig } from "vite";
import CsvWorker from "./parse_csv.js?worker";

const worker = new CsvWorker();

export default defineConfig({
  base: "https://caaaaab.github.io/music-tech-final-proj/",
});