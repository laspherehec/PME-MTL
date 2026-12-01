import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { themeStructures } from '../../../assets/temp/territory-theme.data';
import { TERRITORY_IDS } from '../../interfaces/territory-theme-interface';

@Component({
  imports: [TranslocoPipe],
  selector: 'app-theme-no-territory-page',
  styleUrl: './theme-no-territory-page.css',
  templateUrl: './theme-no-territory-page.html',
})
export class ThemeNoTerritoryPage {
  readonly territoryIds = TERRITORY_IDS;
  readonly themeId: string | null;
  readonly themeNumber: string;
  readonly themeNameKey: string;
  readonly themeQuestionKey: string;

  constructor() {
    const route = inject(ActivatedRoute);
    const router = inject(Router);
    const routeThemeId = route.snapshot.paramMap.get('themeId');
    const normalizedThemeId = routeThemeId?.replace(/-/g, '_') ?? null;
    const theme = themeStructures.find(({ id }) => id === normalizedThemeId);

    if (!theme) {
      this.themeId = null;
      this.themeNumber = '';
      this.themeNameKey = '';
      this.themeQuestionKey = '';
      void router.navigateByUrl('/territories');
      return;
    }

    this.themeId = theme.id;
    this.themeNumber = theme.number;
    this.themeNameKey = `territory_page.dashboard.themes.${theme.id}.title`;
    this.themeQuestionKey = `themes_page.choose_territory_page.${theme.id}`;
  }
}
