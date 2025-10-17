

import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Chemical } from '../../types';
import { MapPinIcon, BeakerIcon, CubeIcon } from '../icons/HeroIcons';
import { GHSPictogram } from '../icons/GHSPictograms';

interface FactoryLayoutMapProps {
    chemicals: Chemical[];
}

const layoutAreas = [
    { id: 'storage-a', name: '儲存區 A', style: 'col-span-1 row-span-2 bg-blue-100' },
    { id: 'production-1', name: '生產線 1', style: 'col-span-1 row-span-1 bg-emerald-100' },
    { id: 'production-2', name: '生產線 2', style: 'col-span-1 row-span-1 bg-emerald-100' },
    { id: 'lab', name: '實驗室', style: 'col-span-1 row-span-1 bg-amber-100' },
    { id: 'waste', name: '廢料區', style: 'col-span-1 row-span-1 bg-red-100' },
];

const getHazardInfo = (chemical: Chemical): { radius: number; color: string; level: string; levelColor: string } => {
    // Determine hazard level based on GHS pictograms precedence
    const pictograms = new Set(chemical.ghsPictograms);

    // High Hazard: Severe, immediate, or chronic dangers
    if (
        pictograms.has('Exploding bomb') ||
        pictograms.has('Skull and crossbones') || // Acute toxicity (fatal/toxic)
        pictograms.has('Health hazard') || // Carcinogen, mutagen, etc.
        pictograms.has('Flame') ||
        pictograms.has('Oxidizing solid') // Strong oxidizers are a high risk
    ) {
        return { 
            radius: 30, 
            color: 'rgba(239, 68, 68, 0.4)', // Red
            level: '高度危害', 
            levelColor: 'bg-red-500' 
        };
    }
    
    // Medium Hazard: Serious but less immediate than high-risk
    if (
        pictograms.has('Corrosion') ||
        pictograms.has('Gas cylinder')
    ) {
        return { 
            radius: 22, 
            color: 'rgba(249, 115, 22, 0.4)', // Orange
            level: '中度危害', 
            levelColor: 'bg-orange-500' 
        };
    }

    // Low Hazard: Less severe hazards
    if (pictograms.has('Exclamation mark') || pictograms.has('Environment')) {
         return { 
            radius: 15, 
            color: 'rgba(251, 191, 36, 0.4)', // Yellow
            level: '低度危害', 
            levelColor: 'bg-yellow-500' 
        };
    }

    // Default for no specific hazard pictograms
    return { 
        radius: 10, 
        color: 'rgba(59, 130, 246, 0.3)', // Blue
        level: '一般', 
        levelColor: 'bg-blue-500' 
    };
};

const InfoCard: React.FC<{ chemical: Chemical | null }> = ({ chemical }) => {
    if (!chemical) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-center text-text-secondary p-4">
                <MapPinIcon className="w-16 h-16 text-slate-300" />
                <p className="mt-4 font-semibold text-text-primary">請在地圖上或列表中選擇化學品</p>
                <p className="text-sm mt-1">選擇後可查看詳細資訊、庫存量與危害範圍。</p>
            </div>
        );
    }
    
    const hazardInfo = getHazardInfo(chemical);
    const inventoryPercentage = chemical.inventory && chemical.inventory.maxQuantity > 0 
        ? (chemical.inventory.currentQuantity / chemical.inventory.maxQuantity) * 100 
        : 0;

    return (
        <div className="flex flex-col h-full p-1">
            <div className="border-b border-border pb-3 mb-3">
                <h3 className="text-lg font-bold text-text-primary">{chemical.name}</h3>
                <p className="text-sm text-text-secondary">CAS: {chemical.casNo}</p>
            </div>
            <div className="space-y-4">
                <div>
                    <h4 className="font-semibold text-sm mb-2 flex items-center text-text-primary"><CubeIcon className="w-5 h-5 mr-2 text-primary"/>庫存狀態</h4>
                    {chemical.inventory ? (
                        <div>
                            <div className="flex justify-between items-baseline mb-1">
                                <span className="text-xl font-bold text-primary">{chemical.inventory.currentQuantity.toLocaleString()}</span>
                                <span className="text-sm text-text-secondary">/ {chemical.inventory.maxQuantity.toLocaleString()} {chemical.inventory.unit}</span>
                            </div>
                            <div 
                                className="w-full bg-slate-200 rounded-full h-2.5"
                                role="progressbar"
                                aria-valuenow={chemical.inventory.currentQuantity}
                                // FIX: The `aria-valuemin` attribute expects a number, not a string. Changed "0" to {0}.
                                aria-valuemin={0}
                                aria-valuemax={chemical.inventory.maxQuantity}
                                aria-label={`${chemical.name} 庫存量`}
                            >
                                <div className="bg-primary h-2.5 rounded-full" style={{ width: `${inventoryPercentage}%` }}></div>
                            </div>
                        </div>
                    ) : <p className="text-sm text-slate-500 italic">無庫存資料</p>}
                </div>

                <div>
                    <h4 className="font-semibold text-sm mb-2 text-text-primary">危害等級</h4>
                     <p>
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full text-white ${hazardInfo.levelColor}`}>{hazardInfo.level}</span>
                    </p>
                </div>

                <div>
                    <h4 className="font-semibold text-sm mb-2 text-text-primary">GHS 圖示</h4>
                    <div className="flex flex-wrap gap-2">
                        {chemical.ghsPictograms.length > 0 ? 
                            chemical.ghsPictograms.map(p => <div key={p} className="scale-50 -m-3"><GHSPictogram name={p} /></div>) : 
                            <p className="text-sm text-slate-500">無 GHS 圖示</p>}
                    </div>
                </div>
            </div>
            <div className="mt-auto pt-4 text-xs text-text-secondary">
                <p>* 危害半徑為模擬示意，實際影響範圍請參考 SDS 及現場評估。</p>
            </div>
        </div>
    );
};


export const FactoryLayoutMap: React.FC<FactoryLayoutMapProps> = ({ chemicals }) => {
    const [selectedChemicalId, setSelectedChemicalId] = useState<string | null>(null);

    const locatedChemicals = useMemo(() => chemicals.filter(c => c.location), [chemicals]);
    const selectedChemical = useMemo(() => locatedChemicals.find(c => c.id === selectedChemicalId) || null, [locatedChemicals, selectedChemicalId]);
    
    const hazardInfo = selectedChemical ? getHazardInfo(selectedChemical) : null;

    return (
        <div className="space-y-6 h-full flex flex-col">
            <h2 className="text-2xl font-semibold text-text-primary flex-shrink-0">廠區化學品地圖 (Q-Map)</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-grow min-h-0">
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>廠區平面圖 (互動模式)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="relative bg-slate-100 p-4 rounded-lg h-[500px] border-2 border-border grid grid-cols-3 grid-rows-2 gap-4">
                            {layoutAreas.map(area => (
                                <div key={area.id} className={`${area.style} flex items-center justify-center font-semibold text-slate-600 rounded-md`}>{area.name}</div>
                            ))}

                            {locatedChemicals.map(chem => (
                                <button
                                    key={chem.id}
                                    className={`absolute w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 transform hover:scale-125 focus:outline-none focus:ring-2 ring-offset-2 ring-primary ${selectedChemicalId === chem.id ? 'bg-primary text-white scale-125 shadow-lg' : 'bg-surface border border-border shadow-sm'}`}
                                    style={{ left: `calc(${chem.location!.x}% - 16px)`, top: `calc(${chem.location!.y}% - 16px)` }}
                                    onClick={() => setSelectedChemicalId(chem.id)}
                                    title={chem.name}
                                    aria-label={`Select ${chem.name}`}
                                >
                                    <BeakerIcon className={`w-5 h-5 ${selectedChemicalId === chem.id ? 'text-white' : 'text-primary'}`} />
                                </button>
                            ))}

                            {selectedChemical && hazardInfo && (
                                <div
                                    className="absolute rounded-full transition-all duration-300 ease-out pointer-events-none animate-pulse"
                                    style={{
                                        left: `calc(${selectedChemical.location!.x}%)`,
                                        top: `calc(${selectedChemical.location!.y}%)`,
                                        width: `${hazardInfo.radius * 2}%`,
                                        height: `${hazardInfo.radius * 2}%`,
                                        transform: 'translate(-50%, -50%)',
                                        backgroundColor: hazardInfo.color,
                                        boxShadow: `0 0 0 2px ${hazardInfo.color.replace('0.4', '0.8').replace('0.3', '0.6')}`
                                    }}
                                />
                            )}
                        </div>
                    </CardContent>
                </Card>
                <Card className="lg:col-span-1 flex flex-col">
                    <CardHeader>
                        <CardTitle>化學品資訊</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                        <InfoCard chemical={selectedChemical} />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};