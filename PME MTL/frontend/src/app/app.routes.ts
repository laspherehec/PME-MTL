import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ComparisonTool } from './pages/comparison-tool/comparison-tool';
import { TerritoriesPage } from './pages/territories-page/territories-page';
import { TerritoryPage } from './pages/territory-page/territory-page';
import { ThemeNoTerritoryPage } from './pages/theme-no-territory-page/theme-no-territory-page';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'territories', component: TerritoriesPage },
  { path: 'comparison-tool', component: ComparisonTool },
  { path: 'territory', redirectTo: 'territories', pathMatch: 'full' },
  { path: 'territory/:territoryId', component: TerritoryPage },
  { path: 'themes/:themeId', component: ThemeNoTerritoryPage },
];
