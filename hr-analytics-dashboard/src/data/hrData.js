// ══════════════════════════════════════════════════════════════
// HR ANALYTICS — REGIONAL DATA LAYER
// Realistic corporate regional dataset (Uzbekistan regions)
// ══════════════════════════════════════════════════════════════

// ─── TURNOVER: Monthly Hire vs Fire (2026) ───
export const turnoverData2026 = [
  { month: 'Янв', monthFull: 'Январь 2026', hired: 45, fired: 68, headcount: 1150 },
  { month: 'Фев', monthFull: 'Февраль 2026', hired: 52, fired: 58, headcount: 1144 },
  { month: 'Мар', monthFull: 'Март 2026', hired: 60, fired: 50, headcount: 1154 },
  { month: 'Апр', monthFull: 'Апрель 2026', hired: 75, fired: 42, headcount: 1187 },
  { month: 'Май', monthFull: 'Май 2026', hired: 68, fired: 38, headcount: 1217 },
  { month: 'Июн', monthFull: 'Июнь 2026', hired: 72, fired: 45, headcount: 1244 },
  { month: 'Июл', monthFull: 'Июль 2026', hired: 58, fired: 29, headcount: 1273 },
];

// ─── TURNOVER: Monthly Hire vs Fire (2025) ───
export const turnoverData2025 = [
  { month: 'Янв', monthFull: 'Январь 2025', hired: 48, fired: 42, turnoverPct: 4.5, headcount: 950 },
  { month: 'Фев', monthFull: 'Февраль 2025', hired: 44, fired: 46, turnoverPct: 4.8, headcount: 948 },
  { month: 'Мар', monthFull: 'Март 2025', hired: 50, fired: 52, turnoverPct: 5.4, headcount: 946 },
  { month: 'Апр', monthFull: 'Апрель 2025', hired: 82, fired: 48, turnoverPct: 4.9, headcount: 980 },
  { month: 'Май', monthFull: 'Май 2025', hired: 78, fired: 45, turnoverPct: 4.5, headcount: 1013 },
  { month: 'Июн', monthFull: 'Июнь 2025', hired: 90, fired: 50, turnoverPct: 4.8, headcount: 1053 },
  { month: 'Июл', monthFull: 'Июль 2025', hired: 84, fired: 62, turnoverPct: 5.8, headcount: 1075 },
  { month: 'Авг', monthFull: 'Август 2025', hired: 65, fired: 74, turnoverPct: 6.9, headcount: 1066 },
  { month: 'Сен', monthFull: 'Сентябрь 2025', hired: 95, fired: 88, turnoverPct: 8.2, headcount: 1073 },
  { month: 'Окт', monthFull: 'Октябрь 2025', hired: 80, fired: 65, turnoverPct: 6.0, headcount: 1088 },
  { month: 'Ноя', monthFull: 'Ноябрь 2025', hired: 92, fired: 58, turnoverPct: 5.2, headcount: 1122 },
  { month: 'Дек', monthFull: 'Декабрь 2025', hired: 62, fired: 54, turnoverPct: 4.8, headcount: 1130 },
];

// ─── COMBINED TREND (2025 + 2026) for main chart ───
export const combinedTrend = [
  ...turnoverData2025.map(d => ({ ...d, year: '2025' })),
  ...turnoverData2026.map(d => ({ ...d, year: '2026' })),
];

// ─── DEPARTMENT HEADCOUNT by Month (2026) ───
export const departmentHeadcount2026 = [
  { department: 'Логистика бўлими', short: 'Логистика', jan: 380, feb: 365, mar: 370, apr: 385, may: 395, jun: 400, jul: 410 },
  { department: 'Савдо ва маркетинг', short: 'Савдо', jan: 260, feb: 255, mar: 262, apr: 270, may: 278, jun: 285, jul: 290 },
  { department: 'Транспорт бўлими', short: 'Транспорт', jan: 180, feb: 178, mar: 175, apr: 180, may: 184, jun: 188, jul: 192 },
  { department: 'Ишлаб чиқариш', short: 'Ишлаб чиқариш', jan: 140, feb: 142, mar: 144, apr: 148, may: 152, jun: 155, jul: 160 },
  { department: 'Мижозларга хизмат', short: 'Хизмат', jan: 75, feb: 78, mar: 80, apr: 82, may: 85, jun: 88, jul: 90 },
  { department: 'Хавфсизлик хизмати', short: 'Қўриқлаш', jan: 50, feb: 49, mar: 51, apr: 52, may: 53, jun: 55, jul: 56 },
  { department: 'Хўжалик бўлими', short: 'Хўжалик', jan: 35, feb: 36, mar: 36, apr: 37, may: 38, jun: 38, jul: 39 },
  { department: 'Ахборот технологиялари', short: 'IT', jan: 15, feb: 16, mar: 18, apr: 18, may: 20, jun: 21, jul: 22 },
  { department: 'Молия ва бухгалтерия', short: 'Молия', jan: 12, feb: 12, mar: 12, apr: 13, may: 13, jun: 13, jul: 13 },
  { department: 'Инсон ресурслари (HR)', short: 'HR', jan: 3, feb: 3, mar: 4, apr: 4, may: 4, jun: 5, jul: 5 },
];

// ─── DEPARTMENT TURNOVER (2026, Jan-Jun) ───
export const departmentTurnover2026 = [
  { department: 'Логистика бўлими', short: 'Логистика', hired: 145, fired: 130, turnoverPct: 6.2 },
  { department: 'Транспорт бўлими', short: 'Транспорт', hired: 72, fired: 65, turnoverPct: 7.1 },
  { department: 'Савдо ва маркетинг', short: 'Савдо', hired: 85, fired: 58, turnoverPct: 4.2 },
  { department: 'Ишлаб чиқариш', short: 'Ишлаб чиқариш', hired: 54, fired: 36, turnoverPct: 4.8 },
  { department: 'Мижозларга хизмат', short: 'Хизмат', hired: 32, fired: 22, turnoverPct: 5.1 },
  { department: 'Хавфсизлик хизмати', short: 'Қўриқлаш', hired: 20, fired: 14, turnoverPct: 4.5 },
  { department: 'Хўжалик бўлими', short: 'Хўжалик', hired: 12, fired: 8, turnoverPct: 4.3 },
  { department: 'Инсон ресурслари (HR)', short: 'HR', hired: 3, fired: 1, turnoverPct: 8.3 },
  { department: 'Ахборот технологиялари', short: 'IT', hired: 6, fired: 2, turnoverPct: 2.1 },
  { department: 'Молия ва бухгалтерия', short: 'Молия', hired: 2, fired: 1, turnoverPct: 1.5 },
];

// ─── BRANCH DISMISSALS (2026) — REGIONS OF UZBEKISTAN ───
export const branchDismissals2026 = [
  { branch: 'Тошкент филиали', short: 'Тошкент', total: 95, under3m: 48, m3to6: 22, m6to12: 15, over1y: 10 },
  { branch: 'Самарқанд филиали', short: 'Самарқанд', total: 72, under3m: 38, m3to6: 16, m6to12: 11, over1y: 7 },
  { branch: 'Фарғона филиали', short: 'Фарғона', total: 42, under3m: 22, m3to6: 10, m6to12: 6, over1y: 4 },
  { branch: 'Андижон филиали', short: 'Андижон', total: 34, under3m: 18, m3to6: 8, m6to12: 5, over1y: 3 },
  { branch: 'Наманган филиали', short: 'Наманган', total: 26, under3m: 13, m3to6: 6, m6to12: 4, over1y: 3 },
  { branch: 'Бухоро филиали', short: 'Бухоро', total: 18, under3m: 8, m3to6: 5, m6to12: 3, over1y: 2 },
  { branch: 'Хоразм филиали', short: 'Хоразм', total: 14, under3m: 6, m3to6: 4, m6to12: 2, over1y: 2 },
  { branch: 'Қашқадарё филиали', short: 'Қашқадарё', total: 10, under3m: 4, m3to6: 3, m6to12: 2, over1y: 1 },
  { branch: 'Сурхондарё филиали', short: 'Сурхондарё', total: 8, under3m: 4, m3to6: 2, m6to12: 1, over1y: 1 },
  { branch: 'Жиззах филиали', short: 'Жиззах', total: 5, under3m: 2, m3to6: 1, m6to12: 1, over1y: 1 },
  { branch: 'Сирдарё филиали', short: 'Сирдарё', total: 3, under3m: 1, m3to6: 1, m6to12: 1, over1y: 0 },
  { branch: 'Нукус филиали', short: 'Нукус', total: 3, under3m: 2, m3to6: 0, m6to12: 1, over1y: 0 },
];

// ─── BRANCH DISMISSALS (2025) — REGIONS OF UZBEKISTAN ───
export const branchDismissals2025 = [
  { branch: 'Тошкент филиали', short: 'Тошкент', total: 185, under3m: 98, m3to6: 42, m6to12: 28, over1y: 17 },
  { branch: 'Самарқанд филиали', short: 'Самарқанд', total: 145, under3m: 82, m3to6: 32, m6to12: 20, over1y: 11 },
  { branch: 'Фарғона филиали', short: 'Фарғона', total: 85, under3m: 45, m3to6: 20, m6to12: 12, over1y: 8 },
  { branch: 'Андижон филиали', short: 'Андижон', total: 68, under3m: 35, m3to6: 16, m6to12: 11, over1y: 6 },
  { branch: 'Наманган филиали', short: 'Наманган', total: 52, under3m: 26, m3to6: 12, m6to12: 9, over1y: 5 },
  { branch: 'Бухоро филиали', short: 'Бухоро', total: 38, under3m: 18, m3to6: 10, m6to12: 6, over1y: 4 },
  { branch: 'Хоразм филиали', short: 'Хоразм', total: 30, under3m: 14, m3to6: 8, m6to12: 5, over1y: 3 },
  { branch: 'Қашқадарё филиали', short: 'Қашқадарё', total: 24, under3m: 11, m3to6: 6, m6to12: 4, over1y: 3 },
  { branch: 'Сурхондарё филиали', short: 'Сурхондарё', total: 20, under3m: 9, m3to6: 5, m6to12: 4, over1y: 2 },
  { branch: 'Жиззах филиали', short: 'Жиззах', total: 14, under3m: 6, m3to6: 4, m6to12: 3, over1y: 1 },
  { branch: 'Сирдарё филиали', short: 'Сирдарё', total: 10, under3m: 4, m3to6: 3, m6to12: 2, over1y: 1 },
  { branch: 'Нукус филиали', short: 'Нукус', total: 9, under3m: 4, m3to6: 2, m6to12: 2, over1y: 1 },
];

// ─── TENURE BREAKDOWN (2026) ───
export const tenureBreakdown2026 = [
  { tenure: '1–3 ой', count: 166, pct: 48.5, color: '#f43f5e' },
  { tenure: '3–6 ой', count: 88, pct: 25.7, color: '#f59e0b' },
  { tenure: '6–12 ой', count: 55, pct: 16.1, color: '#3b82f6' },
  { tenure: '1+ йил', count: 33, pct: 9.7, color: '#10b981' },
];

// ─── TENURE BREAKDOWN (2025) ───
export const tenureBreakdown2025 = [
  { tenure: '1–3 ой', count: 327, pct: 53.1, color: '#f43f5e' },
  { tenure: '3–6 ой', count: 148, pct: 24.0, color: '#f59e0b' },
  { tenure: '6–12 ой', count: 97, pct: 15.7, color: '#3b82f6' },
  { tenure: '1+ йил', count: 44, pct: 7.2, color: '#10b981' },
];

// ─── SUMMARY CONSTANTS ───
export const SUMMARY = {
  // 2026
  totalEmployees2026: 1273,
  totalHired2026: 430,
  totalFired2026: 330,
  avgTurnover2026: 4.85,
  
  // 2025
  totalHired2025: 874,
  totalFired2025: 680,

  // Early leave ratios
  earlyLeaveRatio2026: 48.5, // % leaving within 3 months
  earlyLeaveRatio2025: 53.1,

  // Financial (per-employee cost in UZS)
  hiringCost: 2_000_000,
  trainingCost: 3_000_000,
  productivityLoss: 5_000_000,
  costPerEmployee: 10_000_000, // total per lost employee

  // Calculated losses
  totalLoss2026: 3_300_000_000, // 330 × 10M
  totalLoss2025: 6_800_000_000, // 680 × 10M
  monthlyLoss2026: 471_400_000, // avg per month

  // Risk focal points
  worstBranch2026: 'Тошкент',
  worstDepartment2026: 'Логистика',
  worstMonth2025: 'Сентябрь',
};

// ─── HELPER: Convert department headcount to chart-ready format ───
export function getDepartmentTimeline(deptShort) {
  const dept = departmentHeadcount2026.find(d => d.short === deptShort);
  if (!dept) return [];
  const months = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл'];
  const keys = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul'];
  return months.map((m, i) => ({ month: m, count: dept[keys[i]] }));
}

// ─── HELPER: Department trend for chart ───
export const departmentTimelineData = (() => {
  const months = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл'];
  const keys = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul'];
  return months.map((month, i) => {
    const row = { month };
    departmentHeadcount2026.forEach(dept => {
      row[dept.short] = dept[keys[i]];
    });
    return row;
  });
})();

// ─── HELPER: Calculate turnover % for 2026 months ───
export const turnoverWithPct2026 = turnoverData2026.map(d => ({
  ...d,
  turnoverPct: parseFloat(((d.fired / d.headcount) * 100).toFixed(2)),
}));

// ─── HELPER: Branch comparison 2025 vs 2026 ───
export const branchComparison = branchDismissals2026.map(b26 => {
  const b25 = branchDismissals2025.find(b => b.short === b26.short);
  return {
    branch: b26.short,
    fired2025: b25 ? b25.total : 0,
    fired2026: b26.total,
    change: b25 ? b26.total - b25.total : b26.total,
    changePct: b25 ? parseFloat((((b26.total - b25.total) / b25.total) * 100).toFixed(1)) : 0,
  };
});
