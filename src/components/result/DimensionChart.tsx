import { dimensionMeta } from "../../lib/constants";
import type { DimensionScores } from "../../types/quiz";

type DimensionChartProps = {
  scores: DimensionScores;
};

export const DimensionChart = ({ scores }: DimensionChartProps) => {
  return (
    <section className="dimension-panel" aria-labelledby="dimension-title">
      <div className="section-heading">
        <p className="eyebrow">五维画像</p>
        <h3 id="dimension-title">你的权局坐标</h3>
      </div>
      <div className="dimension-panel__list">
        {dimensionMeta.map((item) => {
          const value = scores[item.key];
          const width = ((value - 1) / 9) * 100;
          return (
            <div key={item.key} className="dimension-panel__row">
              <div className="dimension-panel__label-group">
                <span>{item.label}</span>
                <strong>{value.toFixed(1)}</strong>
              </div>
              <div className="dimension-panel__track" aria-hidden="true">
                <div className="dimension-panel__fill" style={{ width: `${width}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
