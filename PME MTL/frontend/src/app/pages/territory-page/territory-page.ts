import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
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
  width: number;
  segments: DashboardBarSegment[];
}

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
        width: Math.min(100, Math.max(0, total)),
        segments,
      };
    });
  });
}

@Component({
  imports: [RouterLink, TranslocoPipe],
  selector: 'app-territory-page',
  styleUrl: './territory-page.css',
  templateUrl: './territory-page.html',
})
export class TerritoryPage {
  readonly territoryId: TerritoryId | null;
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
}
