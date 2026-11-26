export type TierMode = 'standard' | 'signature';

export type TempZone = 'chill' | 'frozen' | 'ambient';

export interface DishShowcaseItem {
  id: string;
  name: string;
  shortName: string;
  tier: TierMode;
  kindLabel: string;
  terroir: string;
  gramsPerPerson: number;
  sauceLabel: string;
  tempZone: TempZone;
  stickerLabel: string;
  prepMinutes: number;
  kcal: number;
  proteinG: number;
  imagePath: string;
  accentHex: string;
  highlightNote: string;
}

export interface TetAddonItem {
  id: string;
  name: string;
  unit: string;
  priceVnd: number;
  note: string;
}

export interface SceneMeta {
  id: string;
  index: number;
  shortLabel: string;
  kicker: string;
  title: string;
}

/**
 * URL điều hướng sang app chính movafresh-web (/plans).
 * Hỗ trợ cấu hình qua VITE_PLANS_URL hoặc mặc định http://localhost:5173/plans.
 */
export const PLANS_URL =
  import.meta.env.VITE_PLANS_URL || 'http://localhost:5173/plans';
export const MENUS_URL =
  import.meta.env.VITE_MENUS_URL || 'http://localhost:5173/menus';

export const BRAND_TOKENS = {
  orange: '#F89122',
  redOrange: '#F25A29',
  redOrangeDark: '#B93B12',
  green: '#0B9C63',
  greenDark: '#087A4D',
  brown: '#543F18',
  cream: '#F9F7EC',
  surface: '#F4F1E4',
  muted: '#74643F',
  line: '#E4DDC6',
} as const;

/**
 * Các bước vector chuẩn Figma từ movafresh-web/src/shared/config/brandLogo.js
 */
export const LOGO_PATHS = {
  size: { width: 126.43, height: 50.32 },
  movaRow: { top: 0, height: 24.75, stroke: 5 },
  freshRow: { top: 29.99, height: 20.33, stroke: 4.2 },
  mova: [
    { x: 0, d: 'M2.5 22.25V2.5L13 15L23.5 2.5V22.25', tone: 'mova' },
    { x: 33.47, d: 'M13 2.475A9.9 9.9 0 0 0 13 22.275', tone: 'oA' },
    { x: 33.47, d: 'M13 2.475A9.9 9.9 0 0 1 13 22.275', tone: 'oB' },
    { x: 66.94, d: 'M2.5 2.5L13 22.25L23.5 2.5', tone: 'mova' },
    { x: 100.41, d: 'M2.5 22.25L13 2.5L23.5 22.25M6.8 16.2H19.2', tone: 'mova' },
  ],
  fresh: [
    { x: 0, d: 'M2.1 18.2V2.1H18.9M2.1 10.2H15' },
    { x: 26.36, d: 'M2.1 18.2V2.1H13.4A4.4 4.4 0 0 1 13.4 10.9H2.1M11.4 10.9L18.9 18.2' },
    { x: 52.72, d: 'M18.9 2.1H2.1V18.2H18.9M2.1 10.2H15' },
    { x: 79.08, d: 'M18.5 4.6C17.6 2.8 15 2.1 11 2.1C6.6 2.1 3.6 3.6 3.6 6.2C3.6 11 18.4 8.8 18.4 14C18.4 16.7 15.4 18.2 10.6 18.2C6.4 18.2 3.2 17 2.1 14.4' },
    { x: 105.43, d: 'M2.1 2.1V18.2M18.9 2.1V18.2M2.1 10.2H18.9' },
  ],
} as const;

export const SCENES: SceneMeta[] = [
  {
    id: 'scene-hero',
    index: 0,
    shortLabel: '01 · Hộp giữ lạnh',
    kicker: 'ĐẮK LẮK → TP.HCM EXPRESS 24–36H',
    title: 'Hộp Giữ Lạnh 0°C – 4°C',
  },
  {
    id: 'scene-exploded',
    index: 1,
    shortLabel: '02 · Dynamic BOM',
    kicker: 'BOM REVERSE AGGREGATOR ±30G',
    title: 'Bung Hộp & Định Lượng Chuẩn',
  },
  {
    id: 'scene-tiers',
    index: 2,
    shortLabel: '03 · Gói & Vị',
    kicker: 'THỰC ĐƠN ĐẦU BẾP MOVA TUYỂN CHỌN',
    title: 'Standard vs Signature',
  },
  {
    id: 'scene-fintech',
    index: 3,
    shortLabel: '04 · Fresh Credit',
    kicker: 'VÒNG LẶP FINTECH KHÉP KÍN • ZERO-COD',
    title: 'Tiền Ăn & Hoàn Chênh Lệch 0s',
  },
  {
    id: 'scene-cta',
    index: 4,
    shortLabel: '05 · Thiết kế thực đơn',
    kicker: 'CAM KẾT MINH BẠCH • DỪNG GÓI 1 CHẠM',
    title: 'Bắt Đầu Mâm Cơm 15 Phút',
  },
];

/**
 * Danh mục món ăn thật trích xuất từ movafresh-web/src/shared/data/catalog.js & mealTier.js
 * Không hiển thị giá lẻ từng món — chỉ hiển thị Hạng Standard / Signature theo đúng F-feedback 23/11.
 */
export const STANDARD_DISHES: DishShowcaseItem[] = [
  {
    id: 'D-PRT-001',
    name: 'Ba rọi heo thảo mộc Đắk Lắk kho củ sen',
    shortName: 'Ba rọi kho củ sen',
    tier: 'standard',
    kindLabel: 'Đạm chính • Standard',
    terroir: "Cư M'gar • Đắk Lắk",
    gramsPerPerson: 120,
    sauceLabel: 'Gói xốt MOVA Kho Tàu Củ Sen (80g)',
    tempZone: 'frozen',
    stickerLabel: 'Sticker Xanh Dương (-18°C)',
    prepMinutes: 15,
    kcal: 460,
    proteinG: 26,
    imagePath: '/assets/dishes/pork-beef-highland.jpg',
    accentHex: '#0B9C63',
    highlightNote: 'Thái vuông 3x3cm, hút chân không tại xưởng Đắk Lắk',
  },
  {
    id: 'D-PRT-003',
    name: 'Gà đồi thả vườn Đắk Lắk nướng sả mật ong rừng',
    shortName: 'Gà đồi sả mật ong',
    tier: 'standard',
    kindLabel: 'Đạm chính • Standard',
    terroir: 'Buôn Đôn • Đắk Lắk',
    gramsPerPerson: 120,
    sauceLabel: 'Gói xốt MOVA Sả Mật Ong (50g)',
    tempZone: 'chill',
    stickerLabel: 'Sticker Xanh (0–4°C)',
    prepMinutes: 15,
    kcal: 380,
    proteinG: 32,
    imagePath: '/assets/dishes/meal-single-pan.jpg',
    accentHex: '#0B9C63',
    highlightNote: 'Lọc xương thái con thoi 2.5x5cm, nấu 1 chảo',
  },
  {
    id: 'D-VEG-001',
    name: 'Bông cải xanh baby Đà Lạt xốt dầu hào nấm',
    shortName: 'Bông cải baby Đà Lạt',
    tier: 'standard',
    kindLabel: 'Rau sạch • Standard',
    terroir: 'Đà Lạt • Lâm Đồng',
    gramsPerPerson: 90,
    sauceLabel: 'Gói xốt MOVA Xào Tỏi Gừng (50g)',
    tempZone: 'chill',
    stickerLabel: 'Sticker Xanh (0–4°C)',
    prepMinutes: 7,
    kcal: 90,
    proteinG: 5,
    imagePath: '/assets/dishes/meal-green-veg.jpg',
    accentHex: '#087A4D',
    highlightNote: 'Rửa sục Ozone, cắt nhánh 3–4cm sẵn sàng xào',
  },
  {
    id: 'D-SUP-001',
    name: 'Canh sườn non Đắk Lắk hầm bí đỏ hồ lô',
    shortName: 'Canh sườn bí đỏ',
    tier: 'standard',
    kindLabel: 'Canh ấm • Standard',
    terroir: 'Buôn Ma Thuột • Đắk Lắk',
    gramsPerPerson: 150,
    sauceLabel: 'Gói gia vị canh ngọt thanh',
    tempZone: 'chill',
    stickerLabel: 'Sticker Xanh (0–4°C)',
    prepMinutes: 15,
    kcal: 150,
    proteinG: 10,
    imagePath: '/assets/dishes/meal-viet-tray.jpg',
    accentHex: '#F89122',
    highlightNote: 'Bí đỏ gọt vỏ khối 3cm + sườn non dẻ ngắn 3.5cm',
  },
  {
    id: 'D-DST-003',
    name: 'Vải thiều cấp đông nhanh IQF tách hạt',
    shortName: 'Vải thiều IQF',
    tier: 'standard',
    kindLabel: 'Tráng miệng • IQF',
    terroir: "Cư M'gar • Tây Nguyên",
    gramsPerPerson: 100,
    sauceLabel: 'Quay vi sóng 1 phút tươi 90%',
    tempZone: 'frozen',
    stickerLabel: 'Sticker Xanh Dương (-18°C)',
    prepMinutes: 1,
    kcal: 66,
    proteinG: 1,
    imagePath: '/assets/dishes/lychee-tet-combo.jpg',
    accentHex: '#0B9C63',
    highlightNote: 'Cấp đông siêu tốc -40°C trong 2h sau thu hái, giữ 90% vị ngọt mọng',
  },
];

export const SIGNATURE_DISHES: DishShowcaseItem[] = [
  {
    id: 'D-WST-001',
    name: 'Thăn ngoại bò cao nguyên áp chảo xốt vang đỏ kiểu Pháp',
    shortName: 'Steak thăn bò vang đỏ',
    tier: 'signature',
    kindLabel: 'Đạm tuyển chọn • Signature',
    terroir: 'Cao Nguyên Đắk Lắk',
    gramsPerPerson: 130,
    sauceLabel: 'Gói xốt MOVA Rượu Vang Đỏ (60g)',
    tempZone: 'chill',
    stickerLabel: 'Sticker Xanh (0–4°C)',
    prepMinutes: 12,
    kcal: 480,
    proteinG: 38,
    imagePath: '/assets/dishes/meal-single-pan.jpg',
    accentHex: '#F25A29',
    highlightNote: 'Cắt dày 2.2–2.5cm chuẩn nhà hàng, vân mỡ cẩm thạch',
  },
  {
    id: 'D-PRT-002',
    name: 'Thăn bò ăn cỏ Tây Nguyên lúc lắc tiêu đen Chư Sê',
    shortName: 'Bò lúc lắc Chư Sê',
    tier: 'signature',
    kindLabel: 'Đạm tuyển chọn • Signature',
    terroir: 'Chư Sê • Gia Lai',
    gramsPerPerson: 100,
    sauceLabel: 'Gói xốt MOVA Tiêu Đen Tây Nguyên (60g)',
    tempZone: 'chill',
    stickerLabel: 'Sticker Xanh (0–4°C)',
    prepMinutes: 12,
    kcal: 420,
    proteinG: 34,
    imagePath: '/assets/dishes/pork-beef-highland.jpg',
    accentHex: '#B93B12',
    highlightNote: 'Đùi bò nạc cắt khối 2x2cm, tiêu đen Chư Sê cay nồng',
  },
  {
    id: 'D-PRT-005',
    name: 'Cá bớp biển Vũng Tàu cắt khoanh kho tộ',
    shortName: 'Cá bớp Vũng Tàu kho tộ',
    tier: 'signature',
    kindLabel: 'Hải sản kho phụ • Signature',
    terroir: 'Biển Vũng Tàu',
    gramsPerPerson: 120,
    sauceLabel: 'Gói xốt MOVA Kho Tộ (70g)',
    tempZone: 'chill',
    stickerLabel: 'Sticker Xanh (0–4°C)',
    prepMinutes: 15,
    kcal: 340,
    proteinG: 30,
    imagePath: '/assets/dishes/seafood-vung-tau.jpg',
    accentHex: '#F25A29',
    highlightNote: 'Ghép hải sản tươi tại kho phụ TP.HCM ngay sáng giao hàng',
  },
  {
    id: 'D-PRT-006',
    name: 'Tôm sú biển Vũng Tàu bóc nõn rim cay nhẹ',
    shortName: 'Tôm sú Vũng Tàu rim',
    tier: 'signature',
    kindLabel: 'Hải sản kho phụ • Signature',
    terroir: 'Biển Vũng Tàu',
    gramsPerPerson: 100,
    sauceLabel: 'Gói xốt MOVA Rim Cay Tỏi (50g)',
    tempZone: 'frozen',
    stickerLabel: 'Sticker Xanh Dương (-18°C)',
    prepMinutes: 10,
    kcal: 280,
    proteinG: 28,
    imagePath: '/assets/dishes/seafood-vung-tau.jpg',
    accentHex: '#F89122',
    highlightNote: 'Size 25–30 con/kg, bóc nõn rút chỉ sạch 100%',
  },
  {
    id: 'TET-ADDON',
    name: 'Combo Đặc Sản Tết: Bánh chưng gói sẵn & Củ kiệu',
    shortName: 'Đặc sản Tết MOVA',
    tier: 'signature',
    kindLabel: 'Mùa vụ • TET_ADDONS',
    terroir: 'Đặc sản tuyển chọn',
    gramsPerPerson: 250,
    sauceLabel: 'Gạo ST25 & Củ kiệu muối chua ngọt',
    tempZone: 'ambient',
    stickerLabel: 'Ưu đãi theo chiến dịch Tết',
    prepMinutes: 5,
    kcal: 360,
    proteinG: 12,
    imagePath: '/assets/dishes/lychee-tet-combo.jpg',
    accentHex: '#543F18',
    highlightNote: 'Đóng kèm theo mùa vụ bên cạnh mâm cơm 5 món',
  },
];

/** Từ movafresh-web/src/shared/domain/campaign.js */
export const TET_ADDONS: TetAddonItem[] = [
  {
    id: 'banh_chung',
    name: 'Bánh chưng gói sẵn',
    unit: 'cái',
    priceVnd: 95000,
    note: 'Nếp dẻo nhân đỗ xanh thịt ba rọi thảo mộc',
  },
  {
    id: 'cu_kieu',
    name: 'Củ kiệu muối chua ngọt',
    unit: 'hũ',
    priceVnd: 55000,
    note: 'Giòn thanh chống ngấy chuẩn vị mâm cơm Tết',
  },
];

export const COLD_CHAIN_SPECS = {
  distanceKm: 332,
  routeLabel: 'Đắk Lắk → TP.HCM',
  expressWindow: '24–36h',
  chillRange: '0°C – 4°C',
  frozenLimit: '≤ -18°C',
  bomTolerance: '±30g',
  cookTime: '15 phút • 1 chảo',
  lotCode: 'MOVA-TRACE-DL-202611-0042',
  boxCostVnd: 14000,
  lastMileVnd: 25000,
  allocatedPerMealVnd: 6500,
};

export const SERVICE_COMMITMENTS = [
  {
    title: 'Tối đa 21 bữa / tuần',
    detail: 'Cá nhân hóa cho 1 đến 10 thành viên, mâm cơm 5 món đủ Đạm – Rau – Canh – ST25 – Tráng miệng.',
  },
  {
    title: 'Đổi món trước giờ chốt sổ',
    detail: 'Linh hoạt hoán đổi nguyên liệu trước mốc 08:00 ngày D-2 (hiển thị ngày giờ cụ thể trên app).',
  },
  {
    title: 'Dừng gói 1 chạm — Hoàn tiền 7 ngày',
    detail: 'Hoàn 100% giá trị tiền thật các bữa chưa giao trong 7 ngày làm việc, không bẫy gia hạn âm thầm.',
  },
  {
    title: '100% Zero-COD • Chuỗi lạnh 0–4°C',
    detail: 'Thanh toán qua Fresh Credit (Tiền ăn) / thẻ định kỳ trước 72h; đảm bảo nông sản tươi nhất.',
  },
];
