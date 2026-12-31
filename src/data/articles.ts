export type ArticleTheme =
  | 'dark-luxury'
  | 'editorial-serif'
  | 'data-terminal'
  | 'craft-minimal';

export type ArticleCategory =
  | 'PRODUCT / OPTICS'
  | 'ESSAY / MACROECONOMICS'
  | 'RESEARCH / DATA'
  | 'INDUSTRIAL DESIGN';

export type ArtworkId =
  | 'optics-camera-obscura'
  | 'optics-leaf-shutter'
  | 'macro-ideal-city'
  | 'telemetry-polyhedron'
  | 'craft-acoustic-harmony';

export interface Article {
  readonly id: string;
  readonly number: string;
  readonly year: string;
  readonly category: ArticleCategory;
  readonly readTime: string;
  readonly title: string;
  readonly subtitle: string;
  readonly theme: ArticleTheme;
  readonly heroArt: ArtworkId;
  readonly secondaryArt?: ArtworkId;
  readonly summary: string;
  readonly artTitle: string;
  readonly nextLabel: string;
}

export type TelemetryRegionId = 'tokyo' | 'hokkaido';

export interface TelemetryPoint {
  readonly time: string;
  readonly x: number;
  readonly y: number;
  readonly loadMw: number;
}

export interface TelemetryRegionData {
  readonly id: TelemetryRegionId;
  readonly label: string;
  readonly pue: string;
  readonly pueDelta: string;
  readonly renewableRatio: string;
  readonly renewableNote: string;
  readonly peakCurtailment: string;
  readonly curtailNote: string;
  readonly spotCostReduction: string;
  readonly costNote: string;
  readonly points: readonly TelemetryPoint[];
  readonly linePath: string;
  readonly areaPath: string;
}

export const CONTACT_EMAIL = 'hiromuhakuba@gmail.com';

export const ARTICLES: readonly Article[] = [
  {
    id: 'optics-medium-format',
    number: '01',
    year: '2026.11',
    category: 'PRODUCT / OPTICS',
    readTime: '8 MIN READ',
    title: '光と影の境界を刻む：中判デジタルバック設計思想',
    subtitle:
      '1億画素センサーのポテンシャルを極限まで引き出す光学設計と、削ぎ落とされたインターフェースの哲学。',
    theme: 'dark-luxury',
    heroArt: 'optics-camera-obscura',
    secondaryArt: 'optics-leaf-shutter',
    summary:
      '機械式シャッターの微細な振動すら排除するアルミ削り出し筐体と、直感的な操作体系の融合。',
    artTitle: 'Camera Obscura & Chiaroscuro Aperture',
    nextLabel: 'Next Monograph: 02',
  },
  {
    id: 'sovereign-debt-architecture',
    number: '02',
    year: '2026.10',
    category: 'ESSAY / MACROECONOMICS',
    readTime: '14 MIN READ',
    title: 'ポストグローバル期の産業政策と資本配分の再設計',
    subtitle:
      '供給網の再編と金利正常化が迫る、長期投資と国家戦略の構造的転換に関する考察。',
    theme: 'editorial-serif',
    heroArt: 'macro-ideal-city',
    summary:
      '効率性から強靭性へ。過去30年間の資本主義を支えた前提条件の崩壊と新たな均衡点を探る。',
    artTitle: 'La Città Ideale — Costruzione Legittima',
    nextLabel: 'Next Essay: 03',
  },
  {
    id: 'compute-grid-telemetry',
    number: '03',
    year: '2026.08',
    category: 'RESEARCH / DATA',
    readTime: '11 MIN READ',
    title: '次世代データセンター電力網のリアルタイム需給解析',
    subtitle:
      '計算資源の爆発的増加に伴うエネルギーボトルネックと、分散型マイクログリッドの稼働データ。',
    theme: 'data-terminal',
    heroArt: 'telemetry-polyhedron',
    summary:
      '15分単位の電力スポット価格と計算負荷の動的ルーティングによるPUE 1.08達成の記録。',
    artTitle: 'Harmonia Mundi — Isometric Polyhedral Lattice',
    nextLabel: 'Next Research: 04',
  },
  {
    id: 'minimal-acoustics-craft',
    number: '04',
    year: '2026.05',
    category: 'INDUSTRIAL DESIGN',
    readTime: '6 MIN READ',
    title: '生活空間に溶け込む音響機器の引き算の造形',
    subtitle:
      '視覚的ノイズをゼロに近づけ、純粋な音の立ち上がりと余韻だけを残すプロダクトデザイン。',
    theme: 'craft-minimal',
    heroArt: 'craft-acoustic-harmony',
    summary:
      '燕三条の金属加工技術と音響工学の交差点。スイッチ一つに至るまで徹底された触覚の設計。',
    artTitle: 'Musica Universalis — Golden Acoustic Resonance',
    nextLabel: 'First Monograph: 01',
  },
];

export const TELEMETRY_REGIONS: Record<TelemetryRegionId, TelemetryRegionData> = {
  tokyo: {
    id: 'tokyo',
    label: 'TOKYO-EAST',
    pue: '1.08',
    pueDelta: '-14.2% vs Industry Avg',
    renewableRatio: '84.6%',
    renewableNote: 'Real-time CFE Match',
    peakCurtailment: '42.0 MW',
    curtailNote: 'Latency < 18ms',
    spotCostReduction: '-28.4%',
    costNote: 'Q3 Operational Audit',
    points: [
      { time: '00:00', x: 40, y: 120, loadMw: 40 },
      { time: '03:00', x: 140, y: 105, loadMw: 50 },
      { time: '06:00', x: 240, y: 60, loadMw: 80 },
      { time: '09:00', x: 340, y: 49.5, loadMw: 87 },
      { time: '12:00', x: 440, y: 94.5, loadMw: 57 },
      { time: '15:00', x: 540, y: 135, loadMw: 30 },
      { time: '18:00', x: 640, y: 79.5, loadMw: 67 },
      { time: '23:59', x: 780, y: 64.5, loadMw: 77 },
    ],
    linePath:
      'M 40 120 L 140 105 L 240 60 L 340 49.5 L 440 94.5 L 540 135 L 640 79.5 L 780 64.5',
    areaPath:
      'M 40 120 L 140 105 L 240 60 L 340 49.5 L 440 94.5 L 540 135 L 640 79.5 L 780 64.5 L 780 180 L 40 180 Z',
  },
  hokkaido: {
    id: 'hokkaido',
    label: 'HOKKAIDO-NORTH',
    pue: '1.04',
    pueDelta: '-17.5% vs Industry Avg',
    renewableRatio: '96.2%',
    renewableNote: 'Wind + Solar Surplus',
    peakCurtailment: '68.5 MW',
    curtailNote: 'Latency < 22ms',
    spotCostReduction: '-39.1%',
    costNote: 'Q3 Operational Audit',
    points: [
      { time: '00:00', x: 40, y: 90, loadMw: 60 },
      { time: '03:00', x: 140, y: 70.5, loadMw: 73 },
      { time: '06:00', x: 240, y: 45, loadMw: 90 },
      { time: '09:00', x: 340, y: 40.5, loadMw: 93 },
      { time: '12:00', x: 440, y: 55.5, loadMw: 83 },
      { time: '15:00', x: 540, y: 85.5, loadMw: 63 },
      { time: '18:00', x: 640, y: 49.5, loadMw: 87 },
      { time: '23:59', x: 780, y: 42, loadMw: 92 },
    ],
    linePath:
      'M 40 90 L 140 70.5 L 240 45 L 340 40.5 L 440 55.5 L 540 85.5 L 640 49.5 L 780 42',
    areaPath:
      'M 40 90 L 140 70.5 L 240 45 L 340 40.5 L 440 55.5 L 540 85.5 L 640 49.5 L 780 42 L 780 180 L 40 180 Z',
  },
};
