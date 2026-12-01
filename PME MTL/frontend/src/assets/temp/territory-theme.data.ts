import {
  TerritoryId,
  ThemeStructure,
  ThemeValues,
} from '../../app/interfaces/territory-theme-interface';

export const themeStructures: ThemeStructure[] = [
  {
    id: 'territorial_coordination',
    number: '01',
    chartType: 'bar',
    barDescriptionPosition: 'none',
    hasPercentageBottomDescription: true,
    barGroups: [
      {
        id: 'main',
        color: 'primary',
        barIds: ['telecommunications'],
      },
      {
        id: 'secondary',
        color: 'secondary',
        barIds: ['logistics_merchandise_transport', 'public_transport'],
      },
    ],
  },
  {
    id: 'cooperation_and_competition',
    number: '02',
    chartType: 'bar_stacked',
    barDescriptionPosition: 'bottom',
    hasPercentageBottomDescription: false,
    barGroups: [
      {
        id: 'main',
        color: 'primary',
        barIds: ['institutions_same_territory', 'support_accompaniement', 'business_same_sector'],
      },
    ],
  },
  {
    id: 'ecological_transition_circular_economy',
    number: '03',
    chartType: 'bar',
    barDescriptionPosition: 'top',
    hasPercentageBottomDescription: false,
    barGroups: [
      {
        id: 'priority',
        color: 'secondary',
        barIds: ['responsable_purchases_priority'],
      },
      {
        id: 'practices',
        color: 'primary',
        barIds: ['responsable_purchases_implementation', 'energy_water_management'],
      },
    ],
  },
  {
    id: 'attractivity',
    number: '04',
    chartType: 'lollipop',
    barDescriptionPosition: 'none',
    hasPercentageBottomDescription: true,
    barLabelSource: 'territories',
    barGroups: [
      {
        id: 'main',
        color: 'primary',
        barIds: ['anjou'],
      },
      {
        id: 'secondary',
        color: 'secondary',
        barIds: ['montreal_nord', 'saint_leonard', 'riviere_des_prairies', 'montreal_est'],
      },
    ],
  },
  {
    id: 'artificial_intelligence',
    number: '05',
    chartType: 'bar',
    barDescriptionPosition: 'middle',
    hasPercentageBottomDescription: false,
    barGroups: [
      { id: 'main', color: 'primary', barIds: ['intention'] },
      { id: 'secondary', color: 'secondary', barIds: ['resources'] },
    ],
  },
  {
    id: 'innovation',
    number: '06',
    chartType: 'bar',
    barDescriptionPosition: 'none',
    barGroups: [
      { id: 'main', color: 'primary', barIds: ['products'] },
      {
        id: 'secondary',
        color: 'secondary',
        barIds: [
          'services',
          'production',
          'distribution',
          'marketing',
          'information',
          'management',
          'product_development',
        ],
      },
    ],
  },
  {
    id: 'performance',
    number: '07',
    chartType: 'bar_stacked',
    barDescriptionPosition: 'bottom',
    barGroups: [
      { id: 'main', color: 'primary', barIds: ['growth', 'profitability', 'share_market'] },
    ],
  },
];
export const themeValues: Record<TerritoryId, Record<string, ThemeValues>> = {
  anjou: {
    artificial_intelligence: {
      mainPercentage: 62,
      sampleSize: 480,
      bars: { intention: 62, resources: 38 },
      stats: {
        montreal_nord: { share: 55, gap: -7 },
        saint_leonard: { share: 58, gap: -4 },
        riviere_des_prairies: { share: 57, gap: -5 },
        montreal_est: { share: 61, gap: -1 },
      },
    },
    innovation: {
      mainPercentage: 48,
      sampleSize: 480,
      bars: {
        products: 48,
        services: 55,
        production: 42,
        distribution: 39,
        marketing: 46,
        information: 51,
        management: 44,
        product_development: 36,
      },
      stats: {
        montreal_nord: { share: 44, gap: -4 },
        saint_leonard: { share: 46, gap: -2 },
        riviere_des_prairies: { share: 43, gap: -5 },
        montreal_est: { share: 47, gap: -1 },
      },
    },
    territorial_coordination: {
      mainPercentage: 64,
      sampleSize: 480,
      bars: { telecommunications: 68, logistics_merchandise_transport: 61, public_transport: 63 },
      stats: {
        montreal_nord: { share: 58, gap: -6 },
        saint_leonard: { share: 61, gap: -3 },
        riviere_des_prairies: { share: 59, gap: -5 },
        montreal_est: { share: 62, gap: -2 },
      },
    },
    cooperation_and_competition: {
      mainPercentage: 57,
      sampleSize: 480,
      bars: {
        institutions_same_territory: { cooperation: 57, neutrality: 30, competition: 13 },
        support_accompaniement: { cooperation: 57, neutrality: 30, competition: 13 },
        business_same_sector: { cooperation: 57, neutrality: 30, competition: 13 },
      },
      stats: {
        montreal_nord: { share: 52, gap: -5 },
        saint_leonard: { share: 55, gap: -2 },
        riviere_des_prairies: { share: 51, gap: -6 },
        montreal_est: { share: 53, gap: -4 },
      },
    },
    ecological_transition_circular_economy: {
      mainPercentage: 45,
      sampleSize: 480,
      bars: {
        responsable_purchases_priority: 45,
        responsable_purchases_implementation: 38,
        energy_water_management: 52,
      },
      stats: {
        montreal_nord: { share: 41, gap: -4 },
        saint_leonard: { share: 43, gap: -2 },
        riviere_des_prairies: { share: 40, gap: -5 },
        montreal_est: { share: 44, gap: -1 },
      },
    },
    attractivity: {
      mainPercentage: 71,
      sampleSize: 480,
      bars: {},
      stats: {
        montreal_nord: { share: 64, gap: -7 },
        saint_leonard: { share: 68, gap: -3 },
        riviere_des_prairies: { share: 66, gap: -5 },
        montreal_est: { share: 69, gap: -2 },
      },
    },
    performance: {
      mainPercentage: 54,
      sampleSize: 480,
      bars: {
        growth: { lower: 57, same: 30, higher: 13 },
        profitability: { lower: 57, same: 30, higher: 13 },
        share_market: { lower: 57, same: 30, higher: 13 },
      },
      stats: {
        montreal_nord: { share: 50, gap: -4 },
        saint_leonard: { share: 52, gap: -2 },
        riviere_des_prairies: { share: 49, gap: -5 },
        montreal_est: { share: 51, gap: -3 },
      },
    },
  },
  montreal_nord: {
    artificial_intelligence: {
      mainPercentage: 55,
      sampleSize: 510,
      bars: { intention: 55, resources: 34 },
      stats: {
        anjou: { share: 62, gap: 7 },
        saint_leonard: { share: 58, gap: 3 },
        riviere_des_prairies: { share: 57, gap: 2 },
        montreal_est: { share: 61, gap: 6 },
      },
    },
    innovation: {
      mainPercentage: 44,
      sampleSize: 510,
      bars: {
        products: 44,
        services: 50,
        production: 39,
        distribution: 36,
        marketing: 41,
        information: 47,
        management: 40,
        product_development: 33,
      },
      stats: {
        anjou: { share: 48, gap: 4 },
        saint_leonard: { share: 46, gap: 2 },
        riviere_des_prairies: { share: 43, gap: -1 },
        montreal_est: { share: 47, gap: 3 },
      },
    },
    territorial_coordination: {
      mainPercentage: 58,
      sampleSize: 510,
      bars: { telecommunications: 63, logistics_merchandise_transport: 56, public_transport: 60 },
      stats: {
        anjou: { share: 64, gap: 6 },
        saint_leonard: { share: 61, gap: 3 },
        riviere_des_prairies: { share: 59, gap: 1 },
        montreal_est: { share: 62, gap: 4 },
      },
    },
    cooperation_and_competition: {
      mainPercentage: 52,
      sampleSize: 510,
      bars: {
        institutions_same_territory: { cooperation: 57, neutrality: 30, competition: 13 },
        support_accompaniement: { cooperation: 57, neutrality: 30, competition: 13 },
        business_same_sector: { cooperation: 57, neutrality: 30, competition: 13 },
      },
      stats: {
        anjou: { share: 57, gap: 5 },
        saint_leonard: { share: 55, gap: 3 },
        riviere_des_prairies: { share: 51, gap: -1 },
        montreal_est: { share: 53, gap: 1 },
      },
    },
    ecological_transition_circular_economy: {
      mainPercentage: 41,
      sampleSize: 510,
      bars: {
        responsable_purchases_priority: 41,
        responsable_purchases_implementation: 35,
        energy_water_management: 48,
      },
      stats: {
        anjou: { share: 45, gap: 4 },
        saint_leonard: { share: 43, gap: 2 },
        riviere_des_prairies: { share: 40, gap: -1 },
        montreal_est: { share: 44, gap: 3 },
      },
    },
    attractivity: {
      mainPercentage: 64,
      sampleSize: 510,
      bars: {},
      stats: {
        anjou: { share: 71, gap: 7 },
        saint_leonard: { share: 68, gap: 4 },
        riviere_des_prairies: { share: 66, gap: 2 },
        montreal_est: { share: 69, gap: 5 },
      },
    },
    performance: {
      mainPercentage: 50,
      sampleSize: 510,
      bars: {
        growth: { lower: 57, same: 30, higher: 13 },
        profitability: { lower: 57, same: 30, higher: 13 },
        share_market: { lower: 57, same: 30, higher: 13 },
      },
      stats: {
        anjou: { share: 54, gap: 4 },
        saint_leonard: { share: 52, gap: 2 },
        riviere_des_prairies: { share: 49, gap: -1 },
        montreal_est: { share: 51, gap: 1 },
      },
    },
  },
  saint_leonard: {
    artificial_intelligence: {
      mainPercentage: 58,
      sampleSize: 465,
      bars: { intention: 58, resources: 36 },
      stats: {
        anjou: { share: 62, gap: 4 },
        montreal_nord: { share: 55, gap: -3 },
        riviere_des_prairies: { share: 57, gap: -1 },
        montreal_est: { share: 61, gap: 3 },
      },
    },
    innovation: {
      mainPercentage: 46,
      sampleSize: 465,
      bars: {
        products: 46,
        services: 52,
        production: 40,
        distribution: 37,
        marketing: 43,
        information: 49,
        management: 42,
        product_development: 35,
      },
      stats: {
        anjou: { share: 48, gap: 2 },
        montreal_nord: { share: 44, gap: -2 },
        riviere_des_prairies: { share: 43, gap: -3 },
        montreal_est: { share: 47, gap: 1 },
      },
    },
    territorial_coordination: {
      mainPercentage: 61,
      sampleSize: 465,
      bars: { telecommunications: 66, logistics_merchandise_transport: 59, public_transport: 62 },
      stats: {
        anjou: { share: 64, gap: 3 },
        montreal_nord: { share: 58, gap: -3 },
        riviere_des_prairies: { share: 59, gap: -2 },
        montreal_est: { share: 62, gap: 1 },
      },
    },
    cooperation_and_competition: {
      mainPercentage: 55,
      sampleSize: 465,
      bars: {
        institutions_same_territory: { cooperation: 57, neutrality: 30, competition: 13 },
        support_accompaniement: { cooperation: 57, neutrality: 30, competition: 13 },
        business_same_sector: { cooperation: 57, neutrality: 30, competition: 13 },
      },
      stats: {
        anjou: { share: 57, gap: 2 },
        montreal_nord: { share: 52, gap: -3 },
        riviere_des_prairies: { share: 51, gap: -4 },
        montreal_est: { share: 53, gap: -2 },
      },
    },
    ecological_transition_circular_economy: {
      mainPercentage: 43,
      sampleSize: 465,
      bars: {
        responsable_purchases_priority: 43,
        responsable_purchases_implementation: 37,
        energy_water_management: 50,
      },
      stats: {
        anjou: { share: 45, gap: 2 },
        montreal_nord: { share: 41, gap: -2 },
        riviere_des_prairies: { share: 40, gap: -3 },
        montreal_est: { share: 44, gap: 1 },
      },
    },
    attractivity: {
      mainPercentage: 68,
      sampleSize: 465,
      bars: {},
      stats: {
        anjou: { share: 71, gap: 3 },
        montreal_nord: { share: 64, gap: -4 },
        riviere_des_prairies: { share: 66, gap: -2 },
        montreal_est: { share: 69, gap: 1 },
      },
    },
    performance: {
      mainPercentage: 52,
      sampleSize: 465,
      bars: {
        growth: { lower: 57, same: 30, higher: 13 },
        profitability: { lower: 57, same: 30, higher: 13 },
        share_market: { lower: 57, same: 30, higher: 13 },
      },
      stats: {
        anjou: { share: 54, gap: 2 },
        montreal_nord: { share: 50, gap: -2 },
        riviere_des_prairies: { share: 49, gap: -3 },
        montreal_est: { share: 51, gap: -1 },
      },
    },
  },
  riviere_des_prairies: {
    artificial_intelligence: {
      mainPercentage: 57,
      sampleSize: 445,
      bars: { intention: 57, resources: 35 },
      stats: {
        anjou: { share: 62, gap: 5 },
        montreal_nord: { share: 55, gap: -2 },
        saint_leonard: { share: 58, gap: 1 },
        montreal_est: { share: 61, gap: 4 },
      },
    },
    innovation: {
      mainPercentage: 43,
      sampleSize: 445,
      bars: {
        products: 43,
        services: 49,
        production: 38,
        distribution: 35,
        marketing: 40,
        information: 46,
        management: 39,
        product_development: 32,
      },
      stats: {
        anjou: { share: 48, gap: 5 },
        montreal_nord: { share: 44, gap: 1 },
        saint_leonard: { share: 46, gap: 3 },
        montreal_est: { share: 47, gap: 4 },
      },
    },
    territorial_coordination: {
      mainPercentage: 59,
      sampleSize: 445,
      bars: { telecommunications: 64, logistics_merchandise_transport: 57, public_transport: 61 },
      stats: {
        anjou: { share: 64, gap: 5 },
        montreal_nord: { share: 58, gap: -1 },
        saint_leonard: { share: 61, gap: 2 },
        montreal_est: { share: 62, gap: 3 },
      },
    },
    cooperation_and_competition: {
      mainPercentage: 51,
      sampleSize: 445,
      bars: {
        institutions_same_territory: { cooperation: 57, neutrality: 30, competition: 13 },
        support_accompaniement: { cooperation: 57, neutrality: 30, competition: 13 },
        business_same_sector: { cooperation: 57, neutrality: 30, competition: 13 },
      },
      stats: {
        anjou: { share: 57, gap: 6 },
        montreal_nord: { share: 52, gap: 1 },
        saint_leonard: { share: 55, gap: 4 },
        montreal_est: { share: 53, gap: 2 },
      },
    },
    ecological_transition_circular_economy: {
      mainPercentage: 40,
      sampleSize: 445,
      bars: {
        responsable_purchases_priority: 40,
        responsable_purchases_implementation: 34,
        energy_water_management: 47,
      },
      stats: {
        anjou: { share: 45, gap: 5 },
        montreal_nord: { share: 41, gap: 1 },
        saint_leonard: { share: 43, gap: 3 },
        montreal_est: { share: 44, gap: 4 },
      },
    },
    attractivity: {
      mainPercentage: 66,
      sampleSize: 445,
      bars: {},
      stats: {
        anjou: { share: 71, gap: 5 },
        montreal_nord: { share: 64, gap: -2 },
        saint_leonard: { share: 68, gap: 2 },
        montreal_est: { share: 69, gap: 3 },
      },
    },
    performance: {
      mainPercentage: 49,
      sampleSize: 445,
      bars: {
        growth: { lower: 57, same: 30, higher: 13 },
        profitability: { lower: 57, same: 30, higher: 13 },
        share_market: { lower: 57, same: 30, higher: 13 },
      },
      stats: {
        anjou: { share: 54, gap: 5 },
        montreal_nord: { share: 50, gap: 1 },
        saint_leonard: { share: 52, gap: 3 },
        montreal_est: { share: 51, gap: 2 },
      },
    },
  },
  montreal_est: {
    artificial_intelligence: {
      mainPercentage: 61,
      sampleSize: 430,
      bars: { intention: 61, resources: 37 },
      stats: {
        anjou: { share: 62, gap: 1 },
        montreal_nord: { share: 55, gap: -6 },
        saint_leonard: { share: 58, gap: -3 },
        riviere_des_prairies: { share: 57, gap: -4 },
      },
    },
    innovation: {
      mainPercentage: 47,
      sampleSize: 430,
      bars: {
        products: 47,
        services: 53,
        production: 41,
        distribution: 38,
        marketing: 44,
        information: 50,
        management: 43,
        product_development: 34,
      },
      stats: {
        anjou: { share: 48, gap: 1 },
        montreal_nord: { share: 44, gap: -3 },
        saint_leonard: { share: 46, gap: -1 },
        riviere_des_prairies: { share: 43, gap: -4 },
      },
    },
    territorial_coordination: {
      mainPercentage: 62,
      sampleSize: 430,
      bars: { telecommunications: 67, logistics_merchandise_transport: 60, public_transport: 63 },
      stats: {
        anjou: { share: 64, gap: 2 },
        montreal_nord: { share: 58, gap: -4 },
        saint_leonard: { share: 61, gap: -1 },
        riviere_des_prairies: { share: 59, gap: -3 },
      },
    },
    cooperation_and_competition: {
      mainPercentage: 53,
      sampleSize: 430,
      bars: {
        institutions_same_territory: { cooperation: 57, neutrality: 30, competition: 13 },
        support_accompaniement: { cooperation: 57, neutrality: 30, competition: 13 },
        business_same_sector: { cooperation: 57, neutrality: 30, competition: 13 },
      },
      stats: {
        anjou: { share: 57, gap: 4 },
        montreal_nord: { share: 52, gap: -1 },
        saint_leonard: { share: 55, gap: 2 },
        riviere_des_prairies: { share: 51, gap: -2 },
      },
    },
    ecological_transition_circular_economy: {
      mainPercentage: 44,
      sampleSize: 430,
      bars: {
        responsable_purchases_priority: 44,
        responsable_purchases_implementation: 36,
        energy_water_management: 51,
      },
      stats: {
        anjou: { share: 45, gap: 1 },
        montreal_nord: { share: 41, gap: -3 },
        saint_leonard: { share: 43, gap: -1 },
        riviere_des_prairies: { share: 40, gap: -4 },
      },
    },
    attractivity: {
      mainPercentage: 69,
      sampleSize: 430,
      bars: {},
      stats: {
        anjou: { share: 71, gap: 2 },
        montreal_nord: { share: 64, gap: -5 },
        saint_leonard: { share: 68, gap: -1 },
        riviere_des_prairies: { share: 66, gap: -3 },
      },
    },
    performance: {
      mainPercentage: 51,
      sampleSize: 430,
      bars: {
        growth: { lower: 57, same: 30, higher: 13 },
        profitability: { lower: 57, same: 30, higher: 13 },
        share_market: { lower: 57, same: 30, higher: 13 },
      },
      stats: {
        anjou: { share: 54, gap: 3 },
        montreal_nord: { share: 50, gap: -1 },
        saint_leonard: { share: 52, gap: 1 },
        riviere_des_prairies: { share: 49, gap: -2 },
      },
    },
  },
};
