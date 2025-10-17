import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { WorldIcon, BuildingFactoryIcon, FileExportIcon, FlameIcon, BoltIcon } from '../icons/HeroIcons';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/Table';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, ComposedChart } from 'recharts';

const kpiData = [
  { title: "總溫室氣體排放量", value: "15,482", unit: "tCO₂e", change: "+5% vs 2023", icon: <WorldIcon className="h-6 w-6 text-text-secondary" /> },
  { title: "排放強度", value: "0.28", unit: "tCO₂e / 噸產品", change: "-2% vs 2023", icon: <BuildingFactoryIcon className="h-6 w-6 text-text-secondary" /> },
  { title: "範疇一排放", value: "3,120", unit: "tCO₂e", change: "主要來自鍋爐", icon: <FlameIcon className="h-6 w-6 text-text-secondary" /> },
  { title: "範疇二排放", value: "11,890", unit: "tCO₂e", change: "主要來自外購電力", icon: <BoltIcon className="h-6 w-6 text-text-secondary" /> },
];

const emissionTrendData = [
  { year: '2021', scope1: 2800, scope2: 10500, scope3: 800 },
  { year: '2022', scope1: 2950, scope2: 11200, scope3: 950 },
  { year: '2023', scope1: 3050, scope2: 11500, scope3: 1100 },
  { year: '2024', scope1: 3120, scope2: 11890, scope3: 472 },
];

const scopeDistributionData = [
    { name: '範疇一', value: 3120 },
    { name: '範疇二', value: 11890 },
    { name: '範疇三', value: 472 },
];
const COLORS = ['#FBBF24', '#60A5FA', '#9CA3AF']; // Amber-400, Blue-400, Slate-400

const sourceBreakdownData = [
    { source: "外購電力", emissions: 11890 },
    { source: "固定燃燒源 (鍋爐)", emissions: 2500 },
    { source: "移動燃燒源 (公務車)", emissions: 450 },
    { source: "逸散排放 (冷氣)", emissions: 170 },
    { source: "廢棄物處理", emissions: 250 },
    { source: "商務旅行", emissions: 222 },
];

const emissionInventoryData = [
    { id: 1, scope: '範疇一', category: '固定燃燒', source: '天然氣鍋爐', gas: 'CO₂, CH₄, N₂O', activityData: '1,250,000 m³', emissions: 2500 },
    { id: 2, scope: '範疇一', category: '移動燃燒', source: '汽油公務車', gas: 'CO₂, CH₄, N₂O', activityData: '190,000 L', emissions: 450 },
    { id: 3, scope: '範疇一', category: '逸散排放', source: 'HFCs (冷氣)', gas: 'HFC-134a', activityData: '80 kg', emissions: 170 },
    { id: 4, scope: '範疇二', category: '能源間接排放', source: '外購電力', gas: 'CO₂', activityData: '23,544,554 kWh', emissions: 11890 },
    { id: 5, scope: '範疇三', category: '上游運輸', source: '原料運輸', gas: 'CO₂', activityData: '500,000 t-km', emissions: 55 },
    { id: 6, scope: '範疇三', category: '廢棄物處理', source: '委外焚化', gas: 'CO₂, CH₄', activityData: '500 噸', emissions: 250 },
    { id: 7, scope: '範疇三', category: '商務旅行', source: '員工差旅 (航空)', gas: 'CO₂', activityData: '350,000 p-km', emissions: 222 },
];

export const CarbonAccounting: React.FC = () => {
    // FIX: To prevent mutating a constant array, create a memoized, sorted copy.
    // The .sort() method modifies the array in-place, which causes an error
    // when the component re-renders because the module-level constant is "frozen".
    const sortedSourceBreakdownData = useMemo(() =>
        [...sourceBreakdownData].sort((a, b) => a.emissions - b.emissions),
        []
    );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-text-primary">碳盤查 (Q-Carbon)</h2>
        <Button className="flex items-center gap-2">
            <FileExportIcon className="w-5 h-5" />
            匯出報告書
        </Button>
      </div>
      
      {/* KPI Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {kpiData.map((kpi) => (
          <Card key={kpi.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm !font-medium text-text-secondary">{kpi.title}</CardTitle>
              {kpi.icon}
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{kpi.value} <span className="text-base font-normal text-text-secondary">{kpi.unit}</span></div>
              <p className="text-xs text-text-secondary mt-1">{kpi.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>溫室氣體排放趨勢 (tCO₂e)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={emissionTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="year" tick={{ fill: '#64748B', fontSize: 12 }} />
                <YAxis tick={{ fill: '#64748B', fontSize: 12 }} />
                <Tooltip />
                <Legend wrapperStyle={{fontSize: "14px"}} />
                <Bar dataKey="scope1" stackId="a" fill="#FBBF24" name="範疇一" />
                <Bar dataKey="scope2" stackId="a" fill="#60A5FA" name="範疇二" />
                <Bar dataKey="scope3" stackId="a" fill="#9CA3AF" name="範疇三" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>排放範疇佔比</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                    <Pie
                        data={scopeDistributionData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                        {scopeDistributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip formatter={(value) => `${Number(value).toLocaleString()} tCO₂e`} />
                    <Legend wrapperStyle={{fontSize: "14px"}} />
                </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>主要排放源分析 (排碳熱點)</CardTitle>
        </CardHeader>
        <CardContent>
            <ResponsiveContainer width="100%" height={400}>
                 <ComposedChart layout="vertical" data={sortedSourceBreakdownData} margin={{ top: 5, right: 20, bottom: 5, left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis type="number" tick={{ fill: '#64748B', fontSize: 12 }} />
                    <YAxis dataKey="source" type="category" width={150} tick={{ fill: '#64748B', fontSize: 12 }} />
                    <Tooltip formatter={(value) => `${Number(value).toLocaleString()} tCO₂e`} />
                    <Bar dataKey="emissions" fill="#34D399" barSize={20}>
                         {sortedSourceBreakdownData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.source === '外購電力' ? '#EF4444' : '#34D399'}/>
                         ))}
                    </Bar>
                </ComposedChart>
            </ResponsiveContainer>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader><CardTitle>盤查清冊 (ISO 14064-1)</CardTitle></CardHeader>
        <CardContent className="!p-0">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>範疇</TableHead>
                        <TableHead>類別</TableHead>
                        <TableHead>排放源</TableHead>
                        <TableHead>活動數據</TableHead>
                        <TableHead className="text-right">排放量 (tCO₂e)</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {emissionInventoryData.map(item => (
                        <TableRow key={item.id}>
                            <TableCell>{item.scope}</TableCell>
                            <TableCell>{item.category}</TableCell>
                            <TableCell className="font-medium text-text-primary">{item.source}</TableCell>
                            <TableCell>{item.activityData}</TableCell>
                            <TableCell className="text-right font-mono text-text-primary">{item.emissions.toLocaleString()}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
      </Card>

    </div>
  );
};