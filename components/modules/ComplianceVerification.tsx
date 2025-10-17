

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/Table';
import { SdsVerificationRequest, Chemical } from '../../types';
import { ShieldCheckIcon, DocumentPlusIcon, ExclamationTriangleIcon, ClockIcon, XIcon, CheckIcon, MessageDotsIcon } from '../icons/HeroIcons';

const mockVerificationData: SdsVerificationRequest[] = [
    {
        id: 'VERIFY001',
        chemicalName: 'Methanol',
        casNo: '67-56-1',
        supplierName: 'ChemSource Inc.',
        submissionDate: '2024-07-15',
        status: 'Attention',
        supplierData: {
            ghsPictograms: ['Flame', 'Skull and crossbones'],
            signalWord: 'Danger',
            hazardStatements: ['H225: Highly flammable liquid and vapor.', 'H301: Toxic if swallowed.'],
        },
        databaseData: {
            ghsPictograms: ['Flame', 'Skull and crossbones', 'Health hazard'],
            signalWord: 'Danger',
            hazardStatements: ['H225: Highly flammable liquid and vapor.', 'H301: Toxic if swallowed.', 'H370: Causes damage to organs (optic nerve).'],
        },
        diff: { missingPictograms: ['Health hazard'], extraPictograms: [], signalWordMatch: true, missingStatements: ['H370: Causes damage to organs (optic nerve).'], extraStatements: [] },
        aiSummary: '供應商的 SDS 缺少了「健康危害」圖示，並且遺漏了關於器官損害的危害警告訊息 (H370)。信號詞匹配。建議退回並要求補充完整資訊。',
    },
    {
        id: 'VERIFY002',
        chemicalName: 'Ammonia Solution (25%)',
        casNo: '1336-21-6',
        supplierName: 'Global Chemicals',
        submissionDate: '2024-07-12',
        status: 'Pending',
        supplierData: {
            ghsPictograms: ['Corrosion', 'Environment', 'Exclamation mark'],
            signalWord: 'Danger',
            hazardStatements: ['H314: Causes severe skin burns and eye damage.', 'H400: Very toxic to aquatic life.'],
        },
        databaseData: {
            ghsPictograms: ['Corrosion', 'Environment', 'Exclamation mark'],
            signalWord: 'Danger',
            hazardStatements: ['H314: Causes severe skin burns and eye damage.', 'H400: Very toxic to aquatic life.'],
        },
        diff: { missingPictograms: [], extraPictograms: [], signalWordMatch: true, missingStatements: [], extraStatements: [] },
        aiSummary: '供應商提供的 SDS 資料與法規資料庫完全一致，所有 GHS 圖示、信號詞及危害聲明均匹配。建議批准。',
    },
    {
        id: 'VERIFY003',
        chemicalName: 'Formaldehyde',
        casNo: '50-00-0',
        supplierName: 'ValueChem',
        submissionDate: '2024-06-28',
        status: 'Attention',
        supplierData: {
            ghsPictograms: ['Skull and crossbones', 'Corrosion', 'Health hazard'],
            signalWord: 'Warning', // Incorrect signal word
            hazardStatements: ['H301: Toxic if swallowed.', 'H314: Causes severe skin burns and eye damage.', 'H350: May cause cancer.'],
        },
        databaseData: {
            ghsPictograms: ['Skull and crossbones', 'Corrosion', 'Health hazard'],
            signalWord: 'Danger', // Correct signal word
            hazardStatements: ['H301: Toxic if swallowed.', 'H314: Causes severe skin burns and eye damage.', 'H350: May cause cancer.'],
        },
        diff: { missingPictograms: [], extraPictograms: [], signalWordMatch: false, missingStatements: [], extraStatements: [] },
        aiSummary: '供應商使用了錯誤的信號詞（應為「危險」而非「警告」）。GHS 圖示和危害聲明無誤。建議退回修正信號詞。',
    },
];

const kpiData = [
  { title: "待審核案件", value: mockVerificationData.length, icon: <ClockIcon className="h-6 w-6 text-text-secondary" /> },
  { title: "需特別注意", value: mockVerificationData.filter(d => d.status === 'Attention').length, icon: <ExclamationTriangleIcon className="h-6 w-6 text-text-secondary" /> },
  { title: "常見問題", value: "遺漏 GHS 圖示", icon: <ShieldCheckIcon className="h-6 w-6 text-text-secondary" /> },
  { title: "本月已批准", value: "28", icon: <DocumentPlusIcon className="h-6 w-6 text-text-secondary" /> },
];

const StatusBadge: React.FC<{ status: 'Pending' | 'Attention' }> = ({ status }) => {
  const baseClasses = "px-2 py-1 text-xs font-medium rounded-full inline-block";
  const statusInfo = {
    Pending: { text: "待審核", classes: "bg-blue-100 text-blue-700" },
    Attention: { text: "需注意", classes: "bg-amber-100 text-amber-700" },
  };
  return <span className={`${baseClasses} ${statusInfo[status].classes}`}>{statusInfo[status].text}</span>;
};

interface ComplianceVerificationProps {
    setChemicals: React.Dispatch<React.SetStateAction<Chemical[]>>;
}

export const ComplianceVerification: React.FC<ComplianceVerificationProps> = ({ setChemicals }) => {
    const [requests, setRequests] = useState(mockVerificationData);
    const [selectedRequest, setSelectedRequest] = useState<SdsVerificationRequest | null>(null);
    const [isModalOpen, setModalOpen] = useState(false);

    const openModal = (request: SdsVerificationRequest) => {
        setSelectedRequest(request);
        setModalOpen(true);
    };
    const closeModal = () => {
        setSelectedRequest(null);
        setModalOpen(false);
    };

    const handleApprove = (request: SdsVerificationRequest) => {
        // FIX: To prevent "read-only" errors, create new, mutable copies of the
        // ghsPictograms and hazardStatements arrays from the source data.
        // The spread syntax (...) ensures the new chemical object in the state
        // is fully independent and avoids mutating the original frozen mock data.
        const newChemical: Chemical = {
            id: `CHEM${Math.floor(Math.random() * 900) + 100}`,
            name: request.chemicalName,
            casNo: request.casNo,
            supplier: request.supplierName,
            status: 'Approved',
            sdsVersion: '1.0 (Verified)',
            expiryDate: new Date(new Date().setFullYear(new Date().getFullYear() + 3)).toISOString().split('T')[0],
            ghsPictograms: [...request.databaseData.ghsPictograms],
            signalWord: request.databaseData.signalWord,
            hazardStatements: [...request.databaseData.hazardStatements],
        };
        setChemicals(prev => [newChemical, ...prev]);
        setRequests(prev => prev.filter(r => r.id !== request.id));
        closeModal();
    };
    
    const handleReject = (request: SdsVerificationRequest) => {
        // In a real app, this would trigger a notification to the supplier.
        // For the prototype, we just remove it from the list.
        setRequests(prev => prev.filter(r => r.id !== request.id));
        closeModal();
    };

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-text-primary">SDS 合規性驗證 (Q-Verify)</h2>
            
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

            <Card>
                <CardHeader><CardTitle>待審核 SDS 清單</CardTitle></CardHeader>
                <CardContent className="!p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>化學品</TableHead>
                                <TableHead>供應商</TableHead>
                                <TableHead>提交日期</TableHead>
                                <TableHead>狀態</TableHead>
                                <TableHead>操作</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {requests.map(req => (
                                <TableRow key={req.id}>
                                    <TableCell className="font-medium text-text-primary">{req.chemicalName}<br/><span className="text-xs text-text-secondary">CAS: {req.casNo}</span></TableCell>
                                    <TableCell>{req.supplierName}</TableCell>
                                    <TableCell>{req.submissionDate}</TableCell>
                                    <TableCell><StatusBadge status={req.status} /></TableCell>
                                    <TableCell><Button className="text-xs py-1 px-2" onClick={() => openModal(req)}>審核</Button></TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {isModalOpen && selectedRequest && (
                <Modal title={`審核: ${selectedRequest.chemicalName}`} onClose={closeModal}>
                    <div className="space-y-4">
                        <Card className="bg-blue-50 border-blue-200">
                           <CardHeader className="pb-2 pt-4"><CardTitle className="text-base text-blue-800">AI 分析摘要</CardTitle></CardHeader>
                           <CardContent><p className="text-sm text-blue-700">{selectedRequest.aiSummary}</p></CardContent>
                        </Card>

                        <div className="grid grid-cols-2 gap-6 pt-4">
                            {/* Supplier Data */}
                            <div className="space-y-3">
                                <h4 className="font-semibold text-base border-b border-border pb-1">供應商提供資料</h4>
                                <ComparisonItem title="信號詞" supplier={selectedRequest.supplierData.signalWord} db={selectedRequest.databaseData.signalWord} isMatch={selectedRequest.diff.signalWordMatch} />
                                <ComparisonList title="GHS 圖示" items={selectedRequest.supplierData.ghsPictograms} diff={{added: selectedRequest.diff.extraPictograms, removed: selectedRequest.diff.missingPictograms}} dbItems={selectedRequest.databaseData.ghsPictograms} />
                                <ComparisonList title="危害警告訊息" items={selectedRequest.supplierData.hazardStatements} diff={{added: selectedRequest.diff.extraStatements, removed: selectedRequest.diff.missingStatements}} dbItems={selectedRequest.databaseData.hazardStatements} />
                            </div>
                            {/* Database Data */}
                             <div className="space-y-3">
                                <h4 className="font-semibold text-base border-b border-border pb-1">法規資料庫標準</h4>
                                <ComparisonItem title="信號詞" db={selectedRequest.databaseData.signalWord} isMatch={selectedRequest.diff.signalWordMatch} isDb />
                                <ComparisonList title="GHS 圖示" items={selectedRequest.databaseData.ghsPictograms} isDb />
                                <ComparisonList title="危害警告訊息" items={selectedRequest.databaseData.hazardStatements} isDb />
                            </div>
                        </div>

                         <div className="mt-6 flex justify-end space-x-3 pt-4 border-t border-border">
                            <Button className="bg-slate-100 text-text-secondary hover:bg-slate-200" onClick={closeModal}>取消</Button>
                            <Button className="bg-red-600 hover:bg-red-700 flex items-center gap-2" onClick={() => handleReject(selectedRequest)}><MessageDotsIcon className="w-5 h-5"/>退回並要求修正</Button>
                            <Button onClick={() => handleApprove(selectedRequest)}>批准 SDS</Button>
                        </div>
                    </div>
                </Modal>
            )}
        </div>
    );
};


// Helper components for comparison view
const ComparisonItem: React.FC<{title: string, supplier?: string, db: string, isMatch: boolean, isDb?: boolean}> = ({ title, supplier, db, isMatch, isDb }) => {
    const displayValue = isDb ? db : supplier;
    const icon = isMatch ? <CheckIcon className="w-4 h-4 text-emerald-500" /> : <XIcon className="w-4 h-4 text-red-500" />;
    return (
        <div>
            <p className="font-semibold text-sm text-text-secondary">{title}</p>
            <div className="flex items-center gap-2 text-sm p-2 bg-slate-50 rounded-md mt-1">
                {!isDb && icon}
                <span className="text-text-primary">{displayValue}</span>
            </div>
        </div>
    );
}

const ComparisonList: React.FC<{title: string, items: string[], diff?: {added: string[], removed: string[]}, dbItems?: string[], isDb?: boolean}> = ({ title, items, diff, dbItems, isDb }) => {
    const getStatusIcon = (item: string) => {
        if (isDb || !diff || !dbItems) return <CheckIcon className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />;
        if (!dbItems.includes(item)) return <XIcon className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" title="法規資料庫無此項目" />;
        return <CheckIcon className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />;
    };
    
    const allDbItems = new Set(dbItems);
    const supplierItems = new Set(items);
    const missingItems = dbItems?.filter(item => !supplierItems.has(item)) || [];

    return (
        <div>
            <p className="font-semibold text-sm text-text-secondary">{title}</p>
            <ul className="space-y-1 text-sm list-inside p-2 bg-slate-50 rounded-md mt-1 text-text-primary">
                {items.map(item => (
                    <li key={item} className="flex items-start gap-2">
                        {!isDb && getStatusIcon(item)}
                        <span>{item}</span>
                    </li>
                ))}
                {!isDb && missingItems.map(item => (
                    <li key={item} className="flex items-start gap-2 text-red-600">
                        <XIcon className="w-4 h-4 mt-0.5 flex-shrink-0" />
                        <span>(遺漏) {item}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
