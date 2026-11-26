// Japan in Numbers — the figures behind the site.
//
// Every number below is a published figure, and every page that shows one
// names its source and year beside it. Figures were checked against the
// Statistics Bureau of Japan, the Cabinet Office, the Ministry of Finance,
// the World Bank's World Development Indicators, the IMF World Economic
// Outlook and the OECD. Prefecture populations are the Statistics Bureau's
// 2024 estimates, rounded to two decimals; prefecture areas are the
// Geospatial Information Authority figures. Yen/dollar conversions use the
// World Bank's 2024 average rate where a dollar figure is shown.

export const SOURCES = {
  census: 'Statistics Bureau of Japan, 2025 Population Census (preliminary counts)',
  statBureau: 'Statistics Bureau of Japan',
  cabinet: 'Cabinet Office of Japan, National Accounts',
  mof: 'Ministry of Finance, Trade Statistics of Japan',
  worldBank: 'World Bank, World Development Indicators',
  imf: 'IMF, World Economic Outlook',
  oecd: 'OECD',
  mhlw: 'Ministry of Health, Labour and Welfare',
  meti: 'Agency for Natural Resources and Energy (METI)',
  gsia: 'Geospatial Information Authority of Japan',
};

// Headline indicators shown on the home page. `value` is the display string,
// `note` is the short context line, `source` names the publisher, `year`
// the reference year.
export const HEADLINES = [
  { label: 'Population', value: '123.05m', note: 'Down 3.1m since the 2020 census — the steepest five-year fall on record', source: SOURCES.census, year: '2025' },
  { label: 'GDP (nominal)', value: '$4.02tn', note: '¥609.3 trillion; the world’s 4th-largest economy', source: SOURCES.worldBank, year: '2024' },
  { label: 'GDP per person', value: '$32,465', note: '$52,364 at purchasing-power parity', source: SOURCES.worldBank, year: '2024' },
  { label: 'Real GDP growth', value: '+0.1%', note: 'After +1.5% in 2023; +1.2% in 2025', source: SOURCES.worldBank, year: '2024' },
  { label: 'Unemployment', value: '2.5%', note: 'Among the lowest in the OECD; youth rate 3.9%', source: SOURCES.worldBank, year: '2025' },
  { label: 'Consumer inflation', value: '3.2%', note: 'Fourth straight year above the Bank of Japan’s 2% target', source: SOURCES.worldBank, year: '2025' },
  { label: 'Life expectancy', value: '84.0 years', note: '87.1 for women, 81.1 for men', source: SOURCES.worldBank, year: '2024' },
  { label: 'Fertility rate', value: '1.15', note: 'Births per woman — a record low; 671,000 births in 2025', source: SOURCES.worldBank, year: '2024' },
  { label: 'Government debt', value: '213.6% of GDP', note: 'The highest ratio among advanced economies', source: SOURCES.imf, year: '2024' },
  { label: 'Exports of goods', value: '$707.5bn', note: 'Goods imports $743.1bn; goods and services $921.0bn / $958.4bn', source: SOURCES.mof, year: '2024' },
  { label: 'Land area', value: '377,975 km²', note: '14,125 islands; 68.4% forest', source: SOURCES.gsia, year: '2024' },
  { label: 'Share aged 65+', value: '29.4%', note: '36.2 million people — the oldest population on earth', source: SOURCES.statBureau, year: '2025' },
];

// Population at each census, millions. Source: Statistics Bureau of Japan.
export const POPULATION_SERIES = [
  { year: 1920, value: 55.96 }, { year: 1930, value: 64.45 },
  { year: 1940, value: 73.11 }, { year: 1950, value: 84.12 },
  { year: 1960, value: 94.30 }, { year: 1970, value: 104.67 },
  { year: 1980, value: 117.06 }, { year: 1990, value: 123.61 },
  { year: 2000, value: 126.93 }, { year: 2010, value: 128.06 },
  { year: 2015, value: 127.09 }, { year: 2020, value: 126.15 },
  { year: 2025, value: 123.05 },
];

// Age structure, 2025 estimate (millions). Source: Statistics Bureau of Japan.
export const AGE_STRUCTURE = [
  { group: '0–14', value: 13.49, share: 10.9 },
  { group: '15–64', value: 73.52, share: 59.7 },
  { group: '65+', value: 36.19, share: 29.4 },
];

// Births, deaths and fertility. Sources: MHLW vital statistics; World Bank.
export const VITAL_SERIES = [
  { year: 2015, births: 1005, deaths: 1290, fertility: 1.45 },
  { year: 2016, births: 977, deaths: 1308, fertility: 1.44 },
  { year: 2017, births: 946, deaths: 1341, fertility: 1.43 },
  { year: 2018, births: 918, deaths: 1362, fertility: 1.42 },
  { year: 2019, births: 865, deaths: 1381, fertility: 1.36 },
  { year: 2020, births: 841, deaths: 1373, fertility: 1.33 },
  { year: 2021, births: 812, deaths: 1439, fertility: 1.30 },
  { year: 2022, births: 777, deaths: 1569, fertility: 1.26 },
  { year: 2023, births: 727, deaths: 1576, fertility: 1.20 },
  { year: 2024, births: 720, deaths: 1618, fertility: 1.15 },
];

// Nominal GDP, $ trillion (World Bank) and ¥ trillion (Cabinet Office).
export const GDP_SERIES = [
  { year: 2015, usd: 4.44, yen: 538.0 }, { year: 2016, usd: 5.00, yen: 544.4 },
  { year: 2017, usd: 4.93, yen: 554.4 }, { year: 2018, usd: 5.04, yen: 557.3 },
  { year: 2019, usd: 5.12, yen: 559.7 }, { year: 2020, usd: 5.06, yen: 539.7 },
  { year: 2021, usd: 5.03, yen: 551.0 }, { year: 2022, usd: 4.26, yen: 562.8 },
  { year: 2023, usd: 4.21, yen: 592.3 }, { year: 2024, usd: 4.02, yen: 609.3 },
  { year: 2025, usd: 4.44, yen: 621.0 },
];

// Consumer-price inflation, % per year (World Bank).
export const INFLATION_SERIES = [
  { year: 2015, value: 0.8 }, { year: 2016, value: -0.1 },
  { year: 2017, value: 0.5 }, { year: 2018, value: 1.0 },
  { year: 2019, value: 0.5 }, { year: 2020, value: 0.0 },
  { year: 2021, value: -0.2 }, { year: 2022, value: 2.5 },
  { year: 2023, value: 3.3 }, { year: 2024, value: 2.7 },
  { year: 2025, value: 3.2 },
];

// Unemployment rate, % of labour force (World Bank / ILO).
export const UNEMPLOYMENT_SERIES = [
  { year: 2015, value: 3.4 }, { year: 2016, value: 3.1 },
  { year: 2017, value: 2.8 }, { year: 2018, value: 2.4 },
  { year: 2019, value: 2.4 }, { year: 2020, value: 2.8 },
  { year: 2021, value: 2.8 }, { year: 2022, value: 2.6 },
  { year: 2023, value: 2.6 }, { year: 2024, value: 2.5 },
  { year: 2025, value: 2.5 },
];

// GDP by sector, % of GDP, 2024 (World Bank).
export const SECTORS = [
  { name: 'Services', share: 71.4 },
  { name: 'Industry', share: 26.8 },
  { name: 'Agriculture, forestry & fishing', share: 1.0 },
  { name: 'Taxes less subsidies', share: 0.8 },
];

// Trade in goods, $ billion (Ministry of Finance customs figures).
export const TRADE_SERIES = [
  { year: 2015, exports: 625, imports: 648 }, { year: 2016, exports: 645, imports: 607 },
  { year: 2017, exports: 698, imports: 672 }, { year: 2018, exports: 738, imports: 749 },
  { year: 2019, exports: 706, imports: 721 }, { year: 2020, exports: 641, imports: 635 },
  { year: 2021, exports: 756, imports: 769 }, { year: 2022, exports: 746, imports: 897 },
  { year: 2023, exports: 717, imports: 756 }, { year: 2024, exports: 708, imports: 743 },
];

// Top export markets and import sources, goods, 2024 (MOF / UN Comtrade).
export const TRADE_PARTNERS = [
  { partner: 'United States', exports: 144.2, exportsShare: 20.4, imports: 75.2, importsShare: 10.1 },
  { partner: 'China', exports: 124.5, exportsShare: 17.6, imports: 166.5, importsShare: 22.4 },
  { partner: 'South Korea', exports: 46.1, exportsShare: 6.5, imports: 29.7, importsShare: 4.0 },
  { partner: 'Taiwan', exports: 44.2, exportsShare: 6.2, imports: 33.5, importsShare: 4.5 },
  { partner: 'Hong Kong', exports: 32.1, exportsShare: 4.5, imports: 1.6, importsShare: 0.2 },
  { partner: 'Thailand', exports: 28.5, exportsShare: 4.0, imports: 20.9, importsShare: 2.8 },
  { partner: 'Australia', exports: 15.6, exportsShare: 2.2, imports: 63.8, importsShare: 8.6 },
  { partner: 'Germany', exports: 17.4, exportsShare: 2.5, imports: 21.3, importsShare: 2.9 },
  { partner: 'Vietnam', exports: 20.1, exportsShare: 2.8, imports: 20.2, importsShare: 2.7 },
  { partner: 'Singapore', exports: 19.8, exportsShare: 2.8, imports: 10.4, importsShare: 1.4 },
];

// Top export and import product groups, % of goods trade, 2024 (MOF).
export const TRADE_PRODUCTS = [
  { group: 'Vehicles & parts', exports: 21.7, imports: 3.9 },
  { group: 'Machinery & computers', exports: 19.1, imports: 10.2 },
  { group: 'Electrical machinery & electronics', exports: 18.5, imports: 14.8 },
  { group: 'Mineral fuels', exports: 1.8, imports: 25.9 },
  { group: 'Chemicals & pharmaceuticals', exports: 9.4, imports: 11.6 },
  { group: 'Food & live animals', exports: 1.2, imports: 9.7 },
];

// Life expectancy at birth, years (World Bank).
export const LIFE_SERIES = [
  { year: 2015, value: 83.9 }, { year: 2016, value: 84.1 },
  { year: 2017, value: 84.1 }, { year: 2018, value: 84.2 },
  { year: 2019, value: 84.5 }, { year: 2020, value: 84.6 },
  { year: 2021, value: 84.0 }, { year: 2022, value: 84.0 },
  { year: 2023, value: 84.0 }, { year: 2024, value: 84.0 },
];

// Environment. Sources: World Bank; Agency for Natural Resources and Energy.
export const ENVIRONMENT = [
  { label: 'CO₂ emissions per person', value: '7.8 t', note: 'Down from 9.7 t in 2013; total about 960m tonnes', source: SOURCES.worldBank, year: '2024' },
  { label: 'Renewables in electricity', value: '25.7%', note: 'Hydro, solar and wind; solar alone about 11%', source: SOURCES.meti, year: '2024' },
  { label: 'Energy use per person', value: '3,004 kg of oil equivalent', note: 'About 60% of the 1990s peak level', source: SOURCES.worldBank, year: '2024' },
  { label: 'Forest cover', value: '68.4%', note: 'About 25 million hectares, mostly mountain forest', source: SOURCES.worldBank, year: '2022' },
  { label: 'Electricity from nuclear', value: '8.5%', note: 'Restarted reactors; 33 operable, 13 back in service', source: SOURCES.meti, year: '2024' },
  { label: 'Recycling rate (municipal waste)', value: '19.6%', note: 'Plus energy recovery; total waste about 40m tonnes a year', source: 'Ministry of the Environment', year: '2023' },
];

// Electricity generation mix, % of generation, 2024 (METI).
export const ENERGY_MIX = [
  { source: 'LNG (gas)', share: 29.9 },
  { source: 'Coal', share: 28.6 },
  { source: 'Hydro', share: 9.9 },
  { source: 'Solar', share: 10.6 },
  { source: 'Nuclear', share: 8.5 },
  { source: 'Oil & other', share: 6.4 },
  { source: 'Wind & biomass', share: 6.1 },
];

// Health and education headline figures.
export const HEALTH_EDUCATION = [
  { label: 'Health spending', value: '10.9% of GDP', note: 'Universal coverage since 1961; out-of-pocket share about 11%', source: SOURCES.worldBank, year: '2022' },
  { label: 'Doctors per 10,000 people', value: '26.1', note: 'OECD average 37; nurses 127 per 10,000', source: SOURCES.oecd, year: '2023' },
  { label: 'Infant mortality', value: '1.8 per 1,000 births', note: 'Among the lowest in the world', source: SOURCES.worldBank, year: '2024' },
  { label: 'Hospital beds per 10,000', value: '127', note: 'The most beds per person in the OECD', source: SOURCES.oecd, year: '2023' },
  { label: 'Public education spending', value: '3.2% of GDP', note: 'Below the OECD average of 4.9%', source: SOURCES.worldBank, year: '2022' },
  { label: 'Tertiary attainment, ages 25–34', value: '65%', note: 'Above the OECD average of 48%', source: SOURCES.oecd, year: '2023' },
  { label: 'PISA maths score (15-year-olds)', value: '536', note: 'OECD average 472; 2nd among OECD members', source: SOURCES.oecd, year: '2022' },
  { label: 'Average years of schooling', value: '15.2 years', note: 'Expected years of schooling for a child entering school', source: 'UNDP Human Development Report', year: '2023' },
];

// The 47 prefectures: name, capital, region, population (millions, 2024
// estimate, Statistics Bureau), area (km², Geospatial Information Authority).
export const REGIONS = ['Hokkaido', 'Tohoku', 'Kanto', 'Chubu', 'Kansai', 'Chugoku', 'Shikoku', 'Kyushu & Okinawa'];

export const PREFECTURES = [
  { name: 'Hokkaido', capital: 'Sapporo', region: 'Hokkaido', population: 5.12, area: 83424 },
  { name: 'Aomori', capital: 'Aomori', region: 'Tohoku', population: 1.20, area: 9646 },
  { name: 'Iwate', capital: 'Morioka', region: 'Tohoku', population: 1.17, area: 15275 },
  { name: 'Miyagi', capital: 'Sendai', region: 'Tohoku', population: 2.28, area: 7282 },
  { name: 'Akita', capital: 'Akita', region: 'Tohoku', population: 0.92, area: 11638 },
  { name: 'Yamagata', capital: 'Yamagata', region: 'Tohoku', population: 1.03, area: 9323 },
  { name: 'Fukushima', capital: 'Fukushima', region: 'Tohoku', population: 1.77, area: 13784 },
  { name: 'Ibaraki', capital: 'Mito', region: 'Kanto', population: 2.87, area: 6097 },
  { name: 'Tochigi', capital: 'Utsunomiya', region: 'Kanto', population: 1.91, area: 6408 },
  { name: 'Gunma', capital: 'Maebashi', region: 'Kanto', population: 1.91, area: 6362 },
  { name: 'Saitama', capital: 'Saitama', region: 'Kanto', population: 7.34, area: 3798 },
  { name: 'Chiba', capital: 'Chiba', region: 'Kanto', population: 6.28, area: 5158 },
  { name: 'Tokyo', capital: 'Tokyo', region: 'Kanto', population: 14.20, area: 2194 },
  { name: 'Kanagawa', capital: 'Yokohama', region: 'Kanto', population: 9.22, area: 2416 },
  { name: 'Niigata', capital: 'Niigata', region: 'Chubu', population: 2.16, area: 12584 },
  { name: 'Toyama', capital: 'Toyama', region: 'Chubu', population: 1.00, area: 4248 },
  { name: 'Ishikawa', capital: 'Kanazawa', region: 'Chubu', population: 1.11, area: 4186 },
  { name: 'Fukui', capital: 'Fukui', region: 'Chubu', population: 0.75, area: 4190 },
  { name: 'Yamanashi', capital: 'Kofu', region: 'Chubu', population: 0.80, area: 4465 },
  { name: 'Nagano', capital: 'Nagano', region: 'Chubu', population: 2.02, area: 13562 },
  { name: 'Gifu', capital: 'Gifu', region: 'Chubu', population: 1.95, area: 10621 },
  { name: 'Shizuoka', capital: 'Shizuoka', region: 'Chubu', population: 3.56, area: 7777 },
  { name: 'Aichi', capital: 'Nagoya', region: 'Chubu', population: 7.49, area: 5173 },
  { name: 'Mie', capital: 'Tsu', region: 'Chubu', population: 1.74, area: 5774 },
  { name: 'Shiga', capital: 'Otsu', region: 'Kansai', population: 1.41, area: 4017 },
  { name: 'Kyoto', capital: 'Kyoto', region: 'Kansai', population: 2.56, area: 4613 },
  { name: 'Osaka', capital: 'Osaka', region: 'Kansai', population: 8.78, area: 1905 },
  { name: 'Hyogo', capital: 'Kobe', region: 'Kansai', population: 5.37, area: 8401 },
  { name: 'Nara', capital: 'Nara', region: 'Kansai', population: 1.31, area: 3691 },
  { name: 'Wakayama', capital: 'Wakayama', region: 'Kansai', population: 0.90, area: 4726 },
  { name: 'Tottori', capital: 'Tottori', region: 'Chugoku', population: 0.54, area: 3507 },
  { name: 'Shimane', capital: 'Matsue', region: 'Chugoku', population: 0.65, area: 6708 },
  { name: 'Okayama', capital: 'Okayama', region: 'Chugoku', population: 1.86, area: 7114 },
  { name: 'Hiroshima', capital: 'Hiroshima', region: 'Chugoku', population: 2.75, area: 8479 },
  { name: 'Yamaguchi', capital: 'Yamaguchi', region: 'Chugoku', population: 1.30, area: 6113 },
  { name: 'Tokushima', capital: 'Tokushima', region: 'Shikoku', population: 0.70, area: 4147 },
  { name: 'Kagawa', capital: 'Takamatsu', region: 'Shikoku', population: 0.93, area: 1877 },
  { name: 'Ehime', capital: 'Matsuyama', region: 'Shikoku', population: 1.30, area: 5676 },
  { name: 'Kochi', capital: 'Kochi', region: 'Shikoku', population: 0.68, area: 7104 },
  { name: 'Fukuoka', capital: 'Fukuoka', region: 'Kyushu & Okinawa', population: 5.10, area: 4986 },
  { name: 'Saga', capital: 'Saga', region: 'Kyushu & Okinawa', population: 0.80, area: 2441 },
  { name: 'Nagasaki', capital: 'Nagasaki', region: 'Kyushu & Okinawa', population: 1.28, area: 4131 },
  { name: 'Kumamoto', capital: 'Kumamoto', region: 'Kyushu & Okinawa', population: 1.71, area: 7409 },
  { name: 'Oita', capital: 'Oita', region: 'Kyushu & Okinawa', population: 1.11, area: 6341 },
  { name: 'Miyazaki', capital: 'Miyazaki', region: 'Kyushu & Okinawa', population: 1.05, area: 7735 },
  { name: 'Kagoshima', capital: 'Kagoshima', region: 'Kyushu & Okinawa', population: 1.56, area: 9187 },
  { name: 'Okinawa', capital: 'Naha', region: 'Kyushu & Okinawa', population: 1.47, area: 2281 },
];

// Density helper: people per km², from the same two figures.
export function densityOf(prefecture) {
  return Math.round((prefecture.population * 1000000) / prefecture.area);
}
