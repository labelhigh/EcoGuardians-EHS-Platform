import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { SdsDatabaseEntry } from '../../types';
import { sdsDatabase } from '../../data/mockSdsDatabase';
import { GHSPictogram } from '../icons/GHSPictograms';
import { DatabaseIcon } from '../icons/HeroIcons';

export const SDSDatabase: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedChemical, setSelectedChemical] = useState<SdsDatabaseEntry | null>(sdsDatabase[0] || null);

    const filteredChemicals = useMemo(() => {
        if (!searchTerm) return sdsDatabase;
        return sdsDatabase.filter(chem =>
            chem.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            chem.casNo.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm]);
    
    const DetailView: React.FC<{ chemical: SdsDatabaseEntry }> = ({ chemical }) => (
        <div className="space-y-4 text-sm">
            <div className="pb-3 border-b border-border">
                <h3 className="text-xl font-bold text-text-primary">{chemical.name}</h3>
                <p className="text-base text-text-secondary">CAS No: {chemical.casNo}</p>
            </div>
            
            <Card className="bg-slate-50">
                <CardContent className="pt-4">
                    <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-4">
                        <div className="flex flex-wrap justify-center gap-2">
                           {chemical.ghsPictograms.map(p => <div key={p} className="scale-75"><GHSPictogram name={p} /></div>)}
                        </div>
                         <div>
                            <p className="text-sm font-semibold text-text-secondary">信號詞</p>
                            <p className="text-2xl font-bold text-primary">{chemical.signalWord}</p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div>
                <h4 className="font-semibold text-base text-text-primary mb-1">危害警告訊息 (H-Statements)</h4>
                <ul className="list-disc list-inside space-y-1 text-text-secondary bg-surface p-3 rounded-md border border-border">
                    {chemical.hazardStatements.map(s => <li key={s}>{s}</li>)}
                </ul>
            </div>
            <div>
                <h4 className="font-semibold text-base text-text-primary mb-1">危害防範措施 (P-Statements)</h4>
                <ul className="list-disc list-inside space-y-1 text-text-secondary bg-surface p-3 rounded-md border border-border">
                    {chemical.precautionaryStatements.map(s => <li key={s}>{s}</li>)}
                </ul>
            </div>
        </div>
    );

    return (
        <div className="space-y-6 h-full flex flex-col">
            <h2 className="text-2xl font-semibold text-text-primary flex-shrink-0">安全資料表 (SDS) 法規資料庫 (Q-DB)</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-grow min-h-0">
                <Card className="lg:col-span-1 flex flex-col">
                    <CardHeader>
                        <input
                            type="text"
                            placeholder="搜尋化學品名稱或 CAS..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full p-2 border border-border rounded-md bg-surface"
                        />
                    </CardHeader>
                    <CardContent className="flex-grow overflow-y-auto">
                         <ul className="space-y-1">
                            {filteredChemicals.map(chem => (
                                <li key={chem.id} 
                                    className={`p-2.5 cursor-pointer rounded-md transition-colors text-sm font-medium ${selectedChemical?.id === chem.id ? 'bg-primary/10 text-primary' : 'text-text-primary hover:bg-slate-100'}`}
                                    onClick={() => setSelectedChemical(chem)}>
                                    {chem.name}
                                    <span className="block text-xs text-text-secondary opacity-80">{chem.casNo}</span>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>

                <Card className="lg:col-span-2">
                    <CardContent className="pt-6 h-full overflow-y-auto">
                        {selectedChemical ? (
                            <DetailView chemical={selectedChemical} />
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full text-center text-text-secondary p-4">
                                <DatabaseIcon className="w-16 h-16 text-slate-300" />
                                <p className="mt-4 font-semibold text-text-primary">請從左側列表中選擇化學品</p>
                                <p className="text-sm mt-1">選擇後將顯示其詳細的 GHS 法規資訊。</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};
