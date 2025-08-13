import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App.tsx";
import {
  IgrLegendModule,
  IgrDataChartCoreModule,
  IgrDataChartCategoryCoreModule,
  IgrDataChartCategoryModule,
  IgrDataChartInteractivityModule,
  IgrDataChartVerticalCategoryModule,
  IgrDataChartAnnotationModule,
  IgrDataChartExtendedAxesModule,
  IgrAnnotationLayerProxyModule,
  IgrNumberAbbreviatorModule,
  IgrItemToolTipLayerModule,
  IgrDataChartStackedModule,
  IgrColumnFragmentModule,
} from "@infragistics/igniteui-react-charts";

declare module "react" {
  interface CSSProperties {
    "--ig-size"?: "var(--ig-size-small)" | "var(--ig-size-medium)" | "var(--ig-size-large)";
  }
}

[
  IgrLegendModule,
  IgrDataChartCoreModule,
  IgrDataChartCategoryCoreModule,
  IgrDataChartCategoryModule,
  IgrDataChartInteractivityModule,
  IgrDataChartVerticalCategoryModule,
  IgrDataChartAnnotationModule,
  IgrDataChartExtendedAxesModule,
  IgrAnnotationLayerProxyModule,
  IgrNumberAbbreviatorModule,
  IgrItemToolTipLayerModule,
  IgrDataChartStackedModule,
  IgrColumnFragmentModule,
].forEach((module) => module.register());
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
