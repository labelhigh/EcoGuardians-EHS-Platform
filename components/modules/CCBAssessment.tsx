
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Chemical } from '../../types';

interface CCBAssessmentProps {
    chemicals: Chemical[];
}

// Mock CCB logic
const getCCBLevel = (statements: string[]): number => {
    if (statements.some(s => s.includes('H350') || s.includes('H340'))) return 4; // Carcinogenic/Mutagenic
    if (statements.some(s => s.includes('H301') || s.includes('H310') || s.includes('H330'))) return 3; // Acute toxicity (fatal)
    if (statements.some(s => s.includes('H314') || s.includes('H318'))) return 2; // Severe skin/eye damage
    return 1; // Others
};

export const CCBAssessment: React.FC<CCBAssessmentProps> = ({ chemicals }) => {
    const [selectedChemical, setSelectedChemical] = useState<Chemical | null>(chemicals[0] || null);
    
    const ccbLevel = selectedChemical ? getCCBLevel(selectedChemical.hazardStatements) : 0;
    const ccbDescription: { [key: number]: string } = {
        1: '低危害性，一般管理',
        2: '中度危害性，需特定防護具',
        3: '高度危害性，需嚴格管制',
        4: '極高度危害性，禁止或需特殊許可',
    };

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-text-primary">CCB 化學品分級評估</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="col-span-1">
                    <CardHeader><CardTitle>化學品清單</CardTitle></CardHeader>
                    <CardContent className="max-h-[60vh] overflow-y-auto">
                        <ul className="space-y-1">
                            {chemicals.map(chem => (
                                <li key={chem.id} 
                                    className={`p-2 cursor-pointer rounded-md transition-colors text-sm font-medium ${selectedChemical?.id === chem.id ? 'bg-primary text-white' : 'text-text-primary hover:bg-slate-100'}`}
                                    onClick={() => setSelectedChemical(chem)}>
                                    {chem.name}
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
                <Card className="col-span-2">
                    <CardHeader><CardTitle>評估結果: {selectedChemical?.name}</CardTitle></CardHeader>
                    <CardContent>
                        {selectedChemical ? (
                            <div className="space-y-4">
                                <div className="text-center p-4 bg-slate-50 rounded-lg">
                                    <p className="text-base font-medium text-text-secondary">CCB 分級</p>
                                    <p className="text-6xl font-bold text-primary my-2">{ccbLevel}</p>
                                    <p className="font-semibold text-text-primary">{ccbDescription[ccbLevel]}</p>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-text-primary">主要危害依據:</h4>
                                    <ul className="list-disc list-inside text-sm text-text-secondary mt-1">
                                        {selectedChemical.hazardStatements.map(s => <li key={s}>{s}</li>)}
                                    </ul>
                                </div>
                                <div className="pt-4">
                                     <h4 className="font-semibold text-text-primary">建議管理措施:</h4>
                                     <p className="text-sm text-text-secondary mt-1">
                                         {ccbLevel === 4 && "需獨立存放於上鎖區域，操作人員需接受特殊訓練。"}
                                         {ccbLevel === 3 && "需存放於指定櫃體，操作時須佩戴全面式呼吸防護具及耐化學手套。"}
                                         {ccbLevel === 2 && "需佩戴安全眼鏡及手套，並於通風良好處操作。"}
                                         {ccbLevel === 1 && "遵循標準作業程序即可。"}
                                     </p>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center justify-center h-full">
                                <p className="text-text-secondary">請從左側選擇一個化學品進行評估。</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};