import { useState, useEffect, useRef } from "react";
import {
  IgrDataChart,
  IgrCategoryXAxis,
  IgrNumericYAxis,
  IgrStackedColumnSeries,
  IgrStackedFragmentSeries,
  IgrSeriesViewer,
  IgrDataChartMouseButtonEventArgs,
  IgrLegend,
} from "@infragistics/igniteui-react-charts";

const countries = [
  { key: "china", title: "China" },
  { key: "usa", title: "USA" },
  { key: "japan", title: "Japan" },
  { key: "uk", title: "UK" },
  { key: "india", title: "India" },
];

const sampleData = [
  { year: "2016", china: 100, usa: 200, japan: 150, uk: 120, india: 180 },
  { year: "2017", china: 110, usa: 210, japan: 160, uk: 130, india: 190 },
  { year: "2018", china: 120, usa: 220, japan: 170, uk: 140, india: 200 },
  { year: "2019", china: 130, usa: 230, japan: 180, uk: 150, india: 210 },
  { year: "2020", china: 140, usa: 240, japan: 190, uk: 160, india: 220 },
];

export const App = () => {
  const [clickedYear, setClickedYear] = useState<string>("");
  const [clickedCountry, setClickedCountry] = useState<string>("");
  const [clickedValue, setClickedValue] = useState<number | null>(null);

  const chartRef = useRef<IgrDataChart>(null);
  const legendRef = useRef<IgrLegend>(null);

  useEffect(() => {
    if (chartRef.current != null) {
      chartRef.current.legend = legendRef.current;
    }
  }, []);

  const onclicked = (s: IgrSeriesViewer, e: IgrDataChartMouseButtonEventArgs) => {
    const year = e.item?.year;
    const title = e.series?.title;
    if (!year || !title) return;

    const value = e.item[title.toLowerCase()];
    setClickedYear(year);
    setClickedCountry(title);
    setClickedValue(value);
  };

  return (
    <div style={{ maxWidth: "600px", margin: "24px auto" }}>
      <IgrLegend ref={legendRef} orientation="Horizontal" />
      <IgrDataChart
        ref={chartRef}
        height="350px"
        width="500px"
        computedPlotAreaMarginMode="Series"
        dataSource={sampleData}
        seriesMouseLeftButtonDown={onclicked}
      >
        <IgrCategoryXAxis name="xAxis" label="year" interval={1} />
        <IgrNumericYAxis name="yAxis" />
        <IgrStackedColumnSeries name="series" xAxisName="xAxis" yAxisName="yAxis">
          {countries.map((country) => (
            <IgrStackedFragmentSeries name={country.key} valueMemberPath={country.key} title={country.title} />
          ))}
        </IgrStackedColumnSeries>
      </IgrDataChart>

      <div style={{ margin: "16px", fontSize: "16px", display: "flex", flexDirection: "column" }}>
        <span>Year: {clickedYear}</span>
        <span>Country: {clickedCountry}</span>
        <span>Value: {clickedValue}</span>
      </div>
    </div>
  );
};
