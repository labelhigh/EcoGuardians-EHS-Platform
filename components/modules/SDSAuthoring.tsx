import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/Table';
import { Chemical, SdsAuthoringData, MixtureComponent, GHSData } from '../../types';
import { ChevronLeftIcon, ChevronRightIcon, TrashIcon } from '../icons/HeroIcons';
import { GHSPictogram } from '../icons/GHSPictograms';

// --- Mock Data and Logic for Prototyping ---
const mockComponentDB: Record<string, { name: string; ghs: GHSData }> = {
  '67-64-1': { name: 'Acetone', ghs: { ghsPictograms: ['Flame', 'Exclamation mark'], signalWord: 'Danger', hazardStatements: ['H225', 'H319', 'H336'] } },
  '7732-18-5': { name: 'Water', ghs: { ghsPictograms: [], signalWord: '', hazardStatements: [] } },
  '67-56-1': { name: 'Methanol', ghs: { ghsPictograms: ['Flame', 'Skull and crossbones', 'Health hazard'], signalWord: 'Danger', hazardStatements: ['H225', 'H301', 'H370'] } },
  '1310-73-2': { name: 'Sodium Hydroxide', ghs: { ghsPictograms: ['Corrosion'], signalWord: 'Danger', hazardStatements: ['H314'] } },
};

const calculateMixtureGHS = (components: MixtureComponent[]): GHSData => {
    const pictograms = new Set<string>();
    const statements = new Set<string>();
    let highestSeverity = 0; // 0: None, 1: Warning, 2: Danger

    components.forEach(comp => {
        const dbEntry = mockComponentDB[comp.casNo];
        if (dbEntry && parseFloat(comp.concentration) > 1) { // Simple logic: include if > 1%
            dbEntry.ghs.ghsPictograms.forEach(p => pictograms.add(p));
            dbEntry.ghs.hazardStatements.forEach(s => statements.add(s));
            if (dbEntry.ghs.signalWord === 'Danger') highestSeverity = 2;
            if (dbEntry.ghs.signalWord === 'Warning' && highestSeverity < 2) highestSeverity = 1;
        }
    });

    return {
        ghsPictograms: Array.from(pictograms),
        signalWord: highestSeverity === 2 ? 'Danger' : (highestSeverity === 1 ? 'Warning' : ''),
        hazardStatements: Array.from(statements),
    };
};
// --- End Mock Data ---


interface SDSAuthoringProps {
    setChemicals: React.Dispatch<React.SetStateAction<Chemical[]>>;
    chemicals: Chemical[];
}

export const SDSAuthoring: React.FC<SDSAuthoringProps> = ({ setChemicals, chemicals }) => {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState<SdsAuthoringData>({
        productName: '',
        components: [{ id: crypto.randomUUID(), casNo: '', name: '', concentration: '', isCbi: false }],
        physicalState: 'Liquid',
        ph: '',
        boilingPoint: '',
        flashPoint: '',
    });

    const calculatedGHS = useMemo(() => calculateMixtureGHS(formData.components), [formData.components]);

    const handleComponentChange = (id: string, field: keyof MixtureComponent, value: string | boolean) => {
        const newComponents = formData.components.map(c => {
            if (c.id === id) {
                const updatedComp = { ...c, [field]: value };
                if (field === 'casNo' && typeof value === 'string') {
                    updatedComp.name = mockComponentDB[value]?.name || 'Unknown';
                }
                return updatedComp;
            }
            return c;
        });
        setFormData({ ...formData, components: newComponents });
    };

    const addComponent = () => {
        setFormData({
            ...formData,
            components: [...formData.components, { id: crypto.randomUUID(), casNo: '', name: '', concentration: '', isCbi: false }]
        });
    };

    const removeComponent = (id: string) => {
        setFormData({ ...formData, components: formData.components.filter(c => c.id !== id) });
    };

    const handleSaveToLibrary = () => {
        const newChemical: Chemical = {
            id: `CHEM${String(chemicals.length + 10).padStart(3, '0')}`,
            name: formData.productName,
            casNo: 'Mixture',
            supplier: 'In-house',
            status: 'Approved',
            sdsVersion: '1.0',
            expiryDate: new Date(new Date().setFullYear(new Date().getFullYear() + 3)).toISOString().split('T')[0],
            ...calculatedGHS,
        };
        setChemicals(prev => [newChemical, ...prev]);
        // Reset form or navigate away
        setCurrentStep(1); 
        setFormData({ productName: '', components: [], physicalState: 'Liquid', ph: '', boilingPoint: '', flashPoint: '' });
        alert(`${newChemical.name} 已成功儲存至 SDS 管理庫！`);
    };

    const FormInput: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
        <input {...props} className={`w-full p-2 border border-border rounded-md bg-surface ${props.className}`} />
    );

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-text-primary">SDS 編寫 (Q-Author)</h2>
            <Card>
                <CardHeader>
                    <div className="flex justify-between items-center">
                        <CardTitle>引導式編寫工具</CardTitle>
                        <span className="text-sm font-medium text-text-secondary">步驟 {currentStep} / 4</span>
                    </div>
                </CardHeader>
                <CardContent>
                    {/* Step 1 */}
                    {currentStep === 1 && (
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold text-text-primary">1. 基本資訊與成分</h3>
                            <div>
                                <label className="block text-sm font-medium text-text-secondary mb-1">產品名稱</label>
                                <FormInput type="text" value={formData.productName} onChange={e => setFormData({...formData, productName: e.target.value})} placeholder="例如：強力清潔劑 X-500" />
                            </div>
                            <h4 className="font-semibold pt-2 text-text-primary">成分列表</h4>
                            <div className="overflow-x-auto">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>CAS 號碼</TableHead>
                                            <TableHead>成分名稱</TableHead>
                                            <TableHead>濃度 (%)</TableHead>
                                            <TableHead>商業機密 (CBI)</TableHead>
                                            <TableHead>操作</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {formData.components.map(comp => (
                                            <TableRow key={comp.id}>
                                                <TableCell><FormInput type="text" value={comp.casNo} onChange={e => handleComponentChange(comp.id, 'casNo', e.target.value)} placeholder="67-64-1" /></TableCell>
                                                <TableCell className="text-text-primary">{comp.name || '---'}</TableCell>
                                                <TableCell><FormInput type="number" value={comp.concentration} onChange={e => handleComponentChange(comp.id, 'concentration', e.target.value)} className="w-24" placeholder="10.5" /></TableCell>
                                                <TableCell><input type="checkbox" checked={comp.isCbi} onChange={e => handleComponentChange(comp.id, 'isCbi', e.target.checked)} className="h-4 w-4 rounded border-border text-primary focus:ring-primary" /></TableCell>
                                                <TableCell><Button className="p-1 h-8 w-8 bg-red-500 hover:bg-red-600" onClick={() => removeComponent(comp.id)}><TrashIcon className="h-4 w-4" /></Button></TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                            <Button onClick={addComponent} className="bg-slate-100 text-text-secondary hover:bg-slate-200 shadow-none">新增成分</Button>
                        </div>
                    )}
                    {/* Step 2 */}
                    {currentStep === 2 && (
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold text-text-primary">2. 物理與化學特性</h3>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div><label className="block text-sm font-medium text-text-secondary mb-1">物理狀態</label><FormInput type="text" value={formData.physicalState} onChange={e => setFormData({...formData, physicalState: e.target.value})} /></div>
                                <div><label className="block text-sm font-medium text-text-secondary mb-1">pH 值</label><FormInput type="text" value={formData.ph} onChange={e => setFormData({...formData, ph: e.target.value})} /></div>
                                <div><label className="block text-sm font-medium text-text-secondary mb-1">沸點 (°C)</label><FormInput type="text" value={formData.boilingPoint} onChange={e => setFormData({...formData, boilingPoint: e.target.value})} /></div>
                                <div><label className="block text-sm font-medium text-text-secondary mb-1">閃火點 (°C)</label><FormInput type="text" value={formData.flashPoint} onChange={e => setFormData({...formData, flashPoint: e.target.value})} /></div>
                            </div>
                        </div>
                    )}
                    {/* Step 3 */}
                    {currentStep === 3 && (
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold text-text-primary">3. 危害分類與標籤預覽</h3>
                            <div className="p-4 bg-slate-50 rounded-lg">
                                <h4 className="font-semibold text-text-primary">模擬 AI 計算結果：</h4>
                                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <p><strong>信號詞:</strong> {calculatedGHS.signalWord || '無'}</p>
                                        <p className="mt-2"><strong>GHS 圖示:</strong></p>
                                        <div className="flex gap-2 mt-1">{calculatedGHS.ghsPictograms.map(p => <div key={p} className="text-xs text-center">{p}</div>)}</div>
                                        <p className="mt-2"><strong>危害警告訊息:</strong></p>
                                        <ul className="list-disc list-inside text-sm">{calculatedGHS.hazardStatements.map(s => <li key={s}>{s}</li>)}</ul>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold mb-2">GHS 標籤預覽</h4>
                                        <div className="p-2 border-2 border-black space-y-2 text-xs">
                                            <div className="text-center"><h3 className="font-bold">{formData.productName}</h3></div>
                                            <div className="flex justify-center items-center gap-1 scale-50 -my-4">{calculatedGHS.ghsPictograms.map(p => <GHSPictogram key={p} name={p} />)}</div>
                                            <div className="text-center"><p className="font-bold uppercase">{calculatedGHS.signalWord}</p></div>
                                            <div>
                                                <h4 className="font-bold">危害警告訊息</h4>
                                                <ul className="list-disc list-inside text-xs">{calculatedGHS.hazardStatements.map(h => <li key={h}>{h}</li>)}</ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                     {/* Step 4 */}
                    {currentStep === 4 && (
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold text-text-primary">4. 完成與匯出</h3>
                            <p className="text-text-secondary">已根據您提供的資訊生成 SDS 文件預覽。請確認後匯出或儲存。</p>
                            <div className="p-4 border border-border rounded-lg max-h-96 overflow-y-auto text-sm bg-slate-50">
                                <h4 className="font-bold text-center text-lg mb-2 text-text-primary">安全資料表 (SDS)</h4>
                                <p className="text-text-primary"><strong>1. 物品與廠商資料</strong><br/>- 產品名稱: {formData.productName}<br/>- 供應商: In-house</p>
                                <p className="mt-2 text-text-primary"><strong>2. 危害辨識資料</strong><br/>- GHS分類: {calculatedGHS.hazardStatements.join(', ')}<br/>- 圖示: {calculatedGHS.ghsPictograms.join(', ')}<br/>- 信號詞: {calculatedGHS.signalWord}</p>
                                <p className="mt-2 text-text-primary"><strong>3. 成分辨識資料</strong><br/>{formData.components.map(c => `- ${c.isCbi ? '商業機密' : c.name} (${c.casNo}): ${c.concentration}%\n`)}</p>
                                <p className="mt-2 text-text-primary"><strong>9. 物理及化學性質</strong><br/>- 物理狀態: {formData.physicalState}<br/>- pH值: {formData.ph}<br/>- 沸點: {formData.boilingPoint}°C<br/>- 閃火點: {formData.flashPoint}°C</p>
                                <p className="mt-2 font-mono text-xs text-center text-text-secondary">... (章節 4-8, 10-16 根據標準資料生成) ...</p>
                            </div>
                            <div className="flex justify-end gap-2">
                                <Button disabled className="bg-slate-400">匯出 PDF</Button>
                                <Button onClick={handleSaveToLibrary}>儲存至 SDS 管理庫</Button>
                            </div>
                        </div>
                    )}
                    {/* Navigation */}
                    <div className="flex justify-between mt-6 pt-4 border-t border-border">
                        <Button onClick={() => setCurrentStep(s => Math.max(1, s - 1))} disabled={currentStep === 1} className="flex items-center gap-2 bg-slate-100 text-text-secondary hover:bg-slate-200 shadow-none"><ChevronLeftIcon className="w-5 h-5"/> 上一步</Button>
                        <Button onClick={() => setCurrentStep(s => Math.min(4, s + 1))} disabled={currentStep === 4} className="flex items-center gap-2">下一步 <ChevronRightIcon className="w-5 h-5"/></Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};