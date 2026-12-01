import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { ThemeNoTerritoryPage } from './theme-no-territory-page';

describe('ThemeNoTerritoryPage', () => {
  let component: ThemeNoTerritoryPage;
  let fixture: ComponentFixture<ThemeNoTerritoryPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ThemeNoTerritoryPage],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: convertToParamMap({ themeId: 'artificial-intelligence' }),
            },
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ThemeNoTerritoryPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('resolves hyphenated theme routes to the matching theme translations', () => {
    expect(component.themeId).toBe('artificial_intelligence');
    expect(component.themeNumber).toBe('05');
    expect(component.themeQuestionKey).toBe(
      'themes_page.choose_territory_page.artificial_intelligence',
    );
  });
});
