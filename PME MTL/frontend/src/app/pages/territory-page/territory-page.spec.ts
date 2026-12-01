import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { provideCharts, withDefaultRegisterables } from 'ng2-charts';
import { TerritoryPage } from './territory-page';

describe('TerritoryPage', () => {
  let component: TerritoryPage;
  let fixture: ComponentFixture<TerritoryPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TerritoryPage],
      providers: [
        provideCharts(withDefaultRegisterables()),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: convertToParamMap({ territoryId: 'anjou' }),
            },
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(TerritoryPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('stores the territory selected from the territories page', () => {
    expect(component.territoryId).toBe('anjou');
  });

  it('loads all seven themes with the selected territory values and comparison rows', () => {
    const themes = component.dashboardThemes();

    expect(themes).toHaveLength(7);
    expect(themes[0]?.values.mainPercentage).toBe(64);
    expect(themes[0]?.comparisonStats).toHaveLength(4);
  });

  it('creates chart rows and normalizes stacked chart segments', () => {
    const themes = component.dashboardThemes();
    const coordination = themes.find((theme) => theme.theme.id === 'territorial_coordination');
    const cooperation = themes.find(
      (theme) => theme.theme.id === 'cooperation_and_competition',
    );
    const performance = themes.find((theme) => theme.theme.id === 'performance');

    expect(themes.map((theme) => theme.charts.length)).toEqual([3, 3, 3, 5, 2, 8, 3]);
    expect(cooperation?.charts[0]?.segments.map((segment) => segment.percentage)).toEqual([
      57, 30, 13,
    ]);
    expect(
      cooperation?.charts[0]?.chartData.datasets.map((dataset) => dataset.backgroundColor),
    ).toEqual(['#62e2df', '#ffffff', '#9aa8b5']);
    expect(cooperation?.charts[0]?.chartOptions.indexAxis).toBe('y');
    expect(coordination?.charts[0]?.chartData.datasets).toHaveLength(2);
    expect(coordination?.charts[0]?.chartData.datasets[1]?.backgroundColor).toBe(
      'rgb(255 255 255 / 24%)',
    );
    expect(performance?.charts[0]?.value).toBe(100);
  });
});
