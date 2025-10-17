
import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/Table';
import { Modal } from '../ui/Modal';
import { Chemical } from '../../types';
import { GHSLabel } from './GHSLabel';

interface SDSManagementProps {
    chemicals: Chemical[];
}

export const SDSManagement: React.FC<SDSManagementProps> = ({ chemicals }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedChemical, setSelectedChemical] = useState<Chemical | null>(null);

    const filteredChemicals = useMemo(() => {
        return chemicals.filter(chem => 
            chem.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            chem.casNo.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [chemicals, searchTerm]);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-semibold text-text-primary">SDS 管理庫</h2>
                <div className="flex items-center gap-4">
                    <input
                        type="text"
                        placeholder="搜尋化學品名稱或 CAS..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="p-2 border border-border rounded-md bg-surface"
                    />
                    <Button>新增 SDS</Button>
                </div>
            </div>

            <Card>
                <CardContent className="!p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>化學品名稱</TableHead>
                                <TableHead>CAS No.</TableHead>
                                <TableHead>供應商</TableHead>
                                <TableHead>狀態</TableHead>
                                <TableHead>SDS 版本</TableHead>
                                <TableHead>到期日</TableHead>
                                <TableHead>操作</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredChemicals.map(chem => (
                                <TableRow key={chem.id}>
                                    <TableCell className="font-medium text-text-primary">{chem.name}</TableCell>
                                    <TableCell>{chem.casNo}</TableCell>
                                    <TableCell>{chem.supplier}</TableCell>
                                    <TableCell><span className="px-2 py-1 text-xs font-semibold rounded-full bg-emerald-50 text-emerald-700">{chem.status}</span></TableCell>
                                    <TableCell>{chem.sdsVersion}</TableCell>
                                    <TableCell>{chem.expiryDate}</TableCell>
                                    <TableCell>
                                        <Button className="text-xs py-1 px-2" onClick={() => setSelectedChemical(chem)}>查看標籤</Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
            
            {selectedChemical && (
                <Modal title={`${selectedChemical.name} GHS 標籤`} onClose={() => setSelectedChemical(null)}>
                    <GHSLabel chemical={selectedChemical} />
                </Modal>
            )}
        </div>
    );
};