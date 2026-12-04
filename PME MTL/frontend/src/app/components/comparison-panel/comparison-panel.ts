import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslocoPipe } from '@jsverse/transloco';

import comparisonData from '../../../data/comparison_data_FR.json';

interface Indicator {
  indicator_id: string;
}

interface Dimension {
  dimension_id: string;
  indicators: Indicator[];
}

interface Theme {
  theme_id: string;
  dimensions: Dimension[];
}

interface ComparisonSelection {
  territory: string;
  theme: string;
  dimension: string;
  indicator: string;
}

@Component({
  selector: 'app-comparison-panel',
  imports: [CommonModule, FormsModule, TranslocoPipe],
  templateUrl: './comparison-panel.html',
  styleUrl: './comparison-panel.css',
})
export class ComparisonPanel {
  @Output() compare = new EventEmitter<{
    comparisonA: ComparisonSelection;
    comparisonB: ComparisonSelection;
  }>();

  showError: boolean = false;

  // Sélections du panneau A

  comparisonA: ComparisonSelection = {
    territory: '',
    theme: '',
    dimension: '',
    indicator: '',
  };

  // Sélections du panneau B

  comparisonB: ComparisonSelection = {
    territory: '',
    theme: '',
    dimension: '',
    indicator: '',
  };

  // Territoires

  territories: string[] = [
    'Montréal-Nord',
    'Anjou',
    'Saint-Léonard',
    'Rivière-des-Prairies–Pointe-aux-Trembles',
    'Montréal-Est',
  ];

  // Thématiques

  themes: Theme[] = comparisonData;

  // Récupérer les dimensions d'une thématique

  getDimensions(themeId: string): Dimension[] {
    const theme = this.themes.find((theme) => theme.theme_id === themeId);

    return theme?.dimensions ?? [];
  }

  // Récupérer les indicateurs d'une dimension

  getIndicators(themeId: string, dimensionId: string): Indicator[] {
    const dimension = this.getDimensions(themeId).find(
      (dimension) => dimension.dimension_id === dimensionId,
    );

    return dimension?.indicators ?? [];
  }

  // Changement de thématique

  onThemeChange(comparison: ComparisonSelection): void {
    comparison.dimension = '';
    comparison.indicator = '';
  }

  // Changement de dimension

  onDimensionChange(comparison: ComparisonSelection): void {
    comparison.indicator = '';
  }

  // Lancer la comparaison

  launchComparison(): void {
    const isPanelAComplete = Object.values(this.comparisonA).every((value) => value.trim() !== '');

    const isPanelBComplete = Object.values(this.comparisonB).every((value) => value.trim() !== '');

    if (!isPanelAComplete || !isPanelBComplete) {
      this.showError = true;
      return;
    }

    this.showError = false;

    this.compare.emit({
      comparisonA: { ...this.comparisonA },
      comparisonB: { ...this.comparisonB },
    });
  }

  // Réinitialiser les champs

  launchReset(): void {
    this.showError = false;

    this.comparisonA = {
      territory: '',
      theme: '',
      dimension: '',
      indicator: '',
    };

    this.comparisonB = {
      territory: '',
      theme: '',
      dimension: '',
      indicator: '',
    };
  }
}
