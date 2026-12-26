import type { ComponentType } from "react";
import type { FigureName } from "@/lib/content/types";
import Apostrophe from "./apostrophe";
import Cache from "./cache";
import ContextMenu from "./context-menu";
import Forecast from "./forecast";
import Movynn from "./movynn";
import Registration from "./registration";
import Spotlight from "./spotlight";

export const FIGURES: Record<FigureName, ComponentType> = {
  apostrophe: Apostrophe,
  cache: Cache,
  "context-menu": ContextMenu,
  forecast: Forecast,
  movynn: Movynn,
  registration: Registration,
  spotlight: Spotlight,
};
