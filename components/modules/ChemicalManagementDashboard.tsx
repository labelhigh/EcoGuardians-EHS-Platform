import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/Table';
import { Chemical } from '../../types';
import { ShieldCheckIcon, ExclamationTriangleIcon, ClockIcon, BeakerIcon, ListBulletIcon, ShieldExclamationIcon } from '../icons/HeroIcons';

interface ChemicalManagementDashboardProps {
  chemicals: Chemical[];
}

const mockActivity = [
    { action: '甲醇的 SDS 已批准', time: '5 分鐘前', user: '李廠長' },
    { action: '新增化學品: 丙酮', time: '2 小時前', user: '王安環' },
    { action: '合規性驗證: 甲醛需注意', time: '5 小時前', user: '系統自動' },
    { action: '產生了新的碳盤查報告', time: '1 天前', user: '系統自動' },
];

const getHazardLevel = (chemical: Chemical): 'High' | 'Medium' | 'Low' => {
    if (chemical.ghsPictograms.includes('Flame') || chemical.ghsPictograms.includes('Exploding bomb') || chemical.ghsPictograms.includes('Oxidizing solid') || chemical.ghsPictograms.includes('Skull and crossbones') || chemical.ghsPictograms.includes('Health hazard')) {
        return 'High';
    } else if (chemical.ghsPictograms.includes('Corrosion')) {
        return 'Medium';
    }
    return 'Low';
};

export const ChemicalManagementDashboard: React.FC<ChemicalManagementDashboardProps> = ({ chemicals }) => {
    const totalChemicals = chemicals.length;
    const expiringSoon = chemicals.filter(c => new Date(c.expiryDate).getTime() < new Date().getTime() + 90 * 24 * 60 * 60 * 1000).length;

    const kpiData = [
        { title: "化學品總數", value: totalChemicals, icon: <BeakerIcon className="h-6 w-6 text-text-secondary" /> },
        { title: "即將過期的 SDS (90天內)", value: expiringSoon, icon: <ExclamationTriangleIcon className="h-6 w-6 text-text-secondary" /> },
        { title: "待審核項目", value: "3", icon: <ClockIcon className="h-6 w-6 text-text-secondary" /> },
        { title: "合規率", value: "98%", icon: <ShieldCheckIcon className="h-6 w-6 text-text-secondary" /> },
    ];

    const hazardCounts = useMemo(() => {
        const counts = { High: 0, Medium: 0, Low: 0 };
        chemicals.forEach(chem => {
            const level = getHazardLevel(chem);
            counts[level]++;
        });
        return counts;
    }, [chemicals]);

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-text-primary">總覽儀表板</h2>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {kpiData.map((kpi) => (
                    <Card key={kpi.title}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm !font-medium text-text-secondary">{kpi.title}</CardTitle>
                            {kpi.icon}
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold">{kpi.value}</div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Hazard Identification Card */}
                <Card className="lg:col-span-1">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>廠區平面圖危害辨識 (H-Card)</CardTitle>
                        <ShieldExclamationIcon className="w-5 h-5 text-text-secondary" />
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                                <span className="font-medium text-sm text-red-700">高度危害</span>
                                <span className="font-bold text-lg text-red-800">{hazardCounts.High}</span>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                                <span className="font-medium text-sm text-orange-700">中度危害</span>
                                <span className="font-bold text-lg text-orange-800">{hazardCounts.Medium}</span>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                                <span className="font-medium text-sm text-blue-700">低度危害</span>
                                <span className="font-bold text-lg text-blue-800">{hazardCounts.Low}</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Recent Activity Card */}
                <Card className="lg:col-span-2">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>最近活動</CardTitle>
                        <ListBulletIcon className="w-5 h-5 text-text-secondary" />
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-4">
                            {mockActivity.map((item, index) => (
                                <li key={index} className="flex items-start">
                                    <div className="flex-shrink-0 w-2.5 h-2.5 bg-primary rounded-full mt-1.5 mr-3"></div>
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-text-primary">{item.action}</p>
                                        <p className="text-xs text-text-secondary">{item.time} - {item.user}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader><CardTitle>最近新增化學品</CardTitle></CardHeader>
                <CardContent className="!p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>化學品名稱</TableHead>
                                <TableHead>CAS No.</TableHead>
                                <TableHead>供應商</TableHead>
                                <TableHead>SDS 到期日</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {chemicals.slice(0, 5).map(chem => (
                                <TableRow key={chem.id}>
                                    <TableCell className="font-medium text-text-primary">{chem.name}</TableCell>
                                    <TableCell>{chem.casNo}</TableCell>
                                    <TableCell>{chem.supplier}</TableCell>
                                    <TableCell>{chem.expiryDate}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
};