import { DOCUMENT } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { BaseChartDirective } from 'ng2-charts';
import type { ChartData, ChartOptions, Plugin } from 'chart.js';
import { themeStructures, themeValues } from '../../../assets/temp/territory-theme.data';
import {
  type BarColor,
  type BarDescriptionPosition,
  type BarValue,
  type ChartType,
  isTerritoryId,
  TERRITORY_IDS,
  type ThemeStructure,
  type ThemeValues,
  type TerritoryId,
} from '../../interfaces/territory-theme-interface';

interface DashboardBarSegment {
  key: string;
  labelKey: string;
  width: number;
  percentage: number;
  colorIndex: number;
}

interface DashboardBar {
  id: string;
  chartType: ChartType;
  color: BarColor;
  labelKey: string;
  descriptionKey: string | null;
  descriptionPosition: BarDescriptionPosition;
  value: number;
  segments: DashboardBarSegment[];
  chartData: ChartData<'bar'>;
  chartOptions: ChartOptions<'bar'>;
  chartPlugins: Plugin<'bar'>[];
}

const lollipopMarkerPlugin: Plugin<'bar'> = {
  id: 'territory-lollipop-marker',
  afterDatasetsDraw(chart) {
    const dataValue = chart.data.datasets[0]?.data[0];
    const bar = chart.getDatasetMeta(0).data[0];
    const x = typeof dataValue === 'number' ? chart.scales['x']?.getPixelForValue(dataValue) : null;
    if (!bar || x == null) {
      return;
    }

    const backgroundColor = chart.data.datasets[0]?.backgroundColor;
    const color = typeof backgroundColor === 'string' ? backgroundColor : '#62e2df';
    const y = bar.getProps(['y'], true)['y'];
    if (y == null) {
      return;
    }

    chart.ctx.save();
    chart.ctx.beginPath();
    chart.ctx.arc(x, y, 5, 0, Math.PI * 2);
    chart.ctx.fillStyle = color;
    chart.ctx.fill();
    chart.ctx.restore();
  },
};

const chartTrackColor = 'rgb(255 255 255 / 24%)';

function createDashboardBars(
  theme: ThemeStructure,
  values: ThemeValues,
  territoryId: TerritoryId,
): DashboardBar[] {
  const themeKey = `territory_page.dashboard.themes.${theme.id}`;
  const territoryBarIds = [
    territoryId,
    ...TERRITORY_IDS.filter((id) => id !== territoryId),
  ];
  let territoryBarIndex = 0;

  return theme.barGroups.flatMap((group) => {
    const barIds =
      theme.barLabelSource === 'territories'
        ? territoryBarIds.slice(
            territoryBarIndex,
            territoryBarIndex + group.barIds.length,
          )
        : group.barIds;
    territoryBarIndex += group.barIds.length;

    return barIds.map((barId): DashboardBar => {
      let rawValue: BarValue | undefined;
      if (theme.barLabelSource === 'territories') {
        if (!isTerritoryId(barId)) {
          throw new Error(`Invalid territory chart label "${barId}" in theme "${theme.id}".`);
        }
        rawValue =
          barId === territoryId ? values.mainPercentage : values.stats[barId]?.share;
      } else {
        rawValue = values.bars[barId];
      }

      if (rawValue === undefined) {
        throw new Error(`Missing chart value for "${theme.id}.${barId}".`);
      }

      const total =
        typeof rawValue === 'number'
          ? rawValue
          : Object.values(rawValue).reduce((sum, value) => sum + value, 0);
      const segments =
        typeof rawValue === 'number'
          ? []
          : Object.entries(rawValue).map(([key, value], colorIndex) => ({
              key,
              labelKey: `${themeKey}.bar_description.${key === 'neutrality' ? 'neutre' : key}`,
              width: total > 0 ? (value / total) * 100 : 0,
              percentage: total > 0 ? Math.round((value / total) * 100) : 0,
              colorIndex,
            }));
      const descriptionKey =
        theme.barDescriptionPosition === 'top' || theme.barDescriptionPosition === 'middle'
          ? `${themeKey}.bar_description.${barId}`
          : null;
      const width = Math.min(100, Math.max(0, total));
      const color = group.color === 'primary' ? '#62e2df' : '#add8e6';
      const chartData: ChartData<'bar'> = {
        labels: [barId],
        datasets:
          theme.chartType === 'bar_stacked'
            ? segments.map((segment) => ({
                data: [segment.width],
                backgroundColor:
                  segment.colorIndex === 0
                    ? '#62e2df'
                    : segment.colorIndex === 1
                      ? '#ffffff'
                      : '#9aa8b5',
                stack: 'territory',
                barThickness: 14,
              }))
            : [
                {
                  data: [width],
                  backgroundColor: color,
                  stack: 'territory',
                  barThickness: theme.chartType === 'lollipop' ? 2 : 14,
                  borderRadius: 999,
                },
                {
                  data: [100 - width],
                  backgroundColor: chartTrackColor,
                  stack: 'territory',
                  barThickness: theme.chartType === 'lollipop' ? 2 : 14,
                  borderRadius: 999,
                },
              ],
      };
      const chartOptions: ChartOptions<'bar'> = {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        plugins: {
          legend: { display: false },
          tooltip: { enabled: false },
        },
        scales: {
          x: {
            display: false,
            min: 0,
            max: 100,
            stacked: true,
            grid: { display: false },
            border: { display: false },
          },
          y: {
            display: false,
            stacked: true,
            grid: { display: false },
            border: { display: false },
          },
        },
        layout: {
          padding: { left: 0, right: 0, top: 2, bottom: 2 },
        },
      };

      return {
        id: barId,
        chartType: theme.chartType,
        color: group.color,
        labelKey:
          theme.barLabelSource === 'territories'
            ? `territory_page.dashboard.territories.${barId}`
            : `${themeKey}.bars.${barId}.label`,
        descriptionKey,
        descriptionPosition: theme.barDescriptionPosition,
        value:
          theme.chartType === 'bar_stacked'
            ? total > 0
              ? 100
              : 0
            : Math.round(total),
        segments,
        chartData,
        chartOptions,
        chartPlugins: theme.chartType === 'lollipop' ? [lollipopMarkerPlugin] : [],
      };
    });
  });
}

@Component({
  imports: [BaseChartDirective, RouterLink, TranslocoPipe],
  selector: 'app-territory-page',
  styleUrl: './territory-page.css',
  templateUrl: './territory-page.html',
})
export class TerritoryPage {
  readonly territoryId: TerritoryId | null;
  private readonly document = inject(DOCUMENT);
  readonly dashboardThemes = computed(() => {
    const territoryId = this.territoryId;
    if (!territoryId) {
      return [];
    }

    return themeStructures.map((theme) => {
      const values = themeValues[territoryId][theme.id];
      const comparisonStats = TERRITORY_IDS.flatMap((comparisonTerritoryId) => {
        if (comparisonTerritoryId === territoryId) {
          return [];
        }

        const stats = values.stats[comparisonTerritoryId];
        return stats ? [{ territoryId: comparisonTerritoryId, ...stats }] : [];
      });

      return {
        theme,
        values,
        comparisonStats,
        charts: createDashboardBars(theme, values, territoryId),
      };
    });
  });

  constructor() {
    const selectedTerritoryId = inject(ActivatedRoute).snapshot.paramMap.get('territoryId');

    if (isTerritoryId(selectedTerritoryId)) {
      this.territoryId = selectedTerritoryId;
    } else {
      this.territoryId = null;
      void inject(Router).navigateByUrl('/territories');
    }
  }

  scrollToTheme(themeId: string): void {
    this.document
      .getElementById(`territory-theme-title-${themeId}`)
      ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}
