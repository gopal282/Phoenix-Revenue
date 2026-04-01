export const months = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];

export const employees = [
  { name: 'Vaidehi', data: [339893, 488838, 170000, 1340000, 1030322, 504550, 0, 924202, 225000, 818800, 409500, 758810], closures: [2, 2.5, 1, 4, 3, 2, 0, 2, 1, 3, 1, 3], total: 7009915, color: '#3b82f6', breakdown: { IAR: 2941258, NIV: 4068657, Other: 0 } },
  { name: 'Meraman', data: [0, 0, 0, 452000, 594325, 395980, 1301688, 780620, 0, 458800, 0, 982199], closures: [0, 0, 0, 1, 2, 2, 3, 2, 0, 1, 0, 2], total: 4965612, color: '#10b981', breakdown: { IAR: 882020, NIV: 4083592, Other: 0 } },
  { name: 'Ankita', data: [148820, 0, 0, 654600, 392375, 460372, 0, 643650, 409500, 180000, 504000, 1287425], closures: [1, 0, 0, 2, 2, 1, 0, 2, 1, 1, 1, 4], total: 4680742, color: '#f59e0b', breakdown: { IAR: 1617620, NIV: 3063122, Other: 0 } },
  { name: 'Jitendra', data: [149625, 0, 0, 820623, 454237, 406000, 0, 177886, 970000, 337500, 567000, 151515], closures: [1, 0, 0, 4, 1, 1, 0, 2, 3, 2, 2, 1], total: 4034386, color: '#ef4444', breakdown: { IAR: 1862149, NIV: 2172237, Other: 0 } },
  { name: 'Harshal', data: [0, 60000, 0, 57000, 502740, 580000, 288550, 759322, 355320, 180000, 956250, 172500], closures: [0, 1, 0, 1, 2, 3, 1, 2, 1, 1, 2, 1], total: 3911682, color: '#8b5cf6', breakdown: { IAR: 521250, NIV: 3100432, Other: 290000 } },
  { name: 'Divya', data: [0, 0, 0, 940000, 400000, 820120, 0, 442910, 0, 180000, 0, 161000], closures: [0, 0, 0, 2, 1, 3, 0, 2, 0, 1, 0, 1], total: 2944030, color: '#ec4899', breakdown: { IAR: 1136430, NIV: 1807600, Other: 0 } },
];

export const others = [
  { name: 'Benazir', total: 3385750, color: '#64748b', details: '1 IAR L-1 (Nov 25), 1 NIV (Dec 25), 1 BM (Jan 26), 1 NIV (Feb 26), 1 BM (Mar 26)' },
  { name: 'Ansh', total: 480320, color: '#94a3b8', details: '1 NIV (Dec 25)' },
  { name: 'Vishal', total: 937000, color: '#cbd5e1', details: '1 NIV (Jan 26), 1 NIV (Feb 26)' },
  { name: 'Amreen', total: 378000, color: '#e2e8f0', details: '1 NIV (Feb 26)' }
];

export const monthlyData = months.map((month, index) => {
  const monthData: any = { month };
  let total = 0;
  let totalClosures = 0;
  employees.forEach(emp => {
    monthData[emp.name] = emp.data[index];
    monthData[`${emp.name}_closures`] = emp.closures[index];
    total += emp.data[index];
    totalClosures += emp.closures[index];
  });
  monthData.total = total;
  monthData.totalClosures = totalClosures;
  return monthData;
});

export const monthlyPercentageData = monthlyData.map(data => {
  const percentData: any = { month: data.month };
  employees.forEach(emp => {
    percentData[emp.name] = data.total > 0 ? Number(((data[emp.name] / data.total) * 100).toFixed(2)) : 0;
  });
  return percentData;
});

export const totalRevenue = employees.reduce((acc, emp) => acc + emp.total, 0) + others.reduce((acc, oth) => acc + oth.total, 0);

export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
};
