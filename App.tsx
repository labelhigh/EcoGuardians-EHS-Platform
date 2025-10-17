import React, { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { ChemicalManagementDashboard } from './components/modules/ChemicalManagementDashboard';
import { SDSManagement } from './components/modules/SDSManagement';
import { ComplianceVerification } from './components/modules/ComplianceVerification';
import { SDSAuthoring } from './components/modules/SDSAuthoring';
import { CarbonAccounting } from './components/modules/CarbonAccounting';
import { FactoryLayoutMap } from './components/modules/FactoryLayoutMap';
import { CCBAssessment } from './components/modules/CCBAssessment';
import { SDSDatabase } from './components/modules/SDSDatabase';
import { Chemical, ViewType } from './types';

// Mock data for demonstration purposes
const mockChemicals: Chemical[] = [
    {
        id: 'CHEM001',
        name: 'Toluene',
        casNo: '108-88-3',
        supplier: 'Mock Supplier Inc.',
        status: 'Approved',
        sdsVersion: '2.1',
        expiryDate: '2025-12-31',
        ghsPictograms: ['Flame', 'Health hazard', 'Exclamation mark'],
        signalWord: 'Danger',
        hazardStatements: [
            'H225: Highly flammable liquid and vapor.',
            'H304: May be fatal if swallowed and enters airways.',
            'H315: Causes skin irritation.',
        ],
        location: { areaId: 'storage-a', x: 25, y: 50 },
        inventory: { currentQuantity: 75, maxQuantity: 100, unit: 'L' },
    },
    {
        id: 'CHEM002',
        name: 'Acetone',
        casNo: '67-64-1',
        supplier: 'Global Chemicals',
        status: 'Approved',
        sdsVersion: '3.0',
        expiryDate: '2026-06-30',
        ghsPictograms: ['Flame', 'Exclamation mark'],
        signalWord: 'Danger',
        hazardStatements: [
            'H225: Highly flammable liquid and vapor.',
            'H319: Causes serious eye irritation.',
            'H336: May cause drowsiness or dizziness.',
        ],
        location: { areaId: 'production-2', x: 50, y: 75 },
        inventory: { currentQuantity: 150, maxQuantity: 200, unit: 'L' },
    },
    {
        id: 'CHEM003',
        name: 'Formaldehyde',
        casNo: '50-00-0',
        supplier: 'ValueChem',
        status: 'Approved',
        sdsVersion: '1.5',
        expiryDate: '2025-08-15',
        ghsPictograms: ['Skull and crossbones', 'Corrosion', 'Health hazard'],
        signalWord: 'Danger',
        hazardStatements: ['H301: Toxic if swallowed.', 'H314: Causes severe skin burns and eye damage.', 'H350: May cause cancer.'],
        location: { areaId: 'lab', x: 83, y: 25 },
        inventory: { currentQuantity: 5, maxQuantity: 20, unit: 'L' },
    },
    {
        id: 'CHEM004',
        name: 'Methanol',
        casNo: '67-56-1',
        supplier: 'ChemSource Inc.',
        status: 'Approved',
        sdsVersion: '2.0',
        expiryDate: '2026-01-01',
        ghsPictograms: ['Flame', 'Skull and crossbones', 'Health hazard'],
        signalWord: 'Danger',
        hazardStatements: ['H225: Highly flammable liquid and vapor.', 'H301: Toxic if swallowed.', 'H370: Causes damage to organs.'],
        location: { areaId: 'storage-a', x: 15, y: 70 },
        inventory: { currentQuantity: 45, maxQuantity: 50, unit: 'L' },
    },
    {
        id: 'CHEM005',
        name: 'Sodium Hydroxide',
        casNo: '1310-73-2',
        supplier: 'BaseChem',
        status: 'Approved',
        sdsVersion: '4.1',
        expiryDate: '2027-02-20',
        ghsPictograms: ['Corrosion'],
        signalWord: 'Danger',
        hazardStatements: ['H314: Causes severe skin burns and eye damage.'],
        location: { areaId: 'production-1', x: 50, y: 25 },
        inventory: { currentQuantity: 180, maxQuantity: 300, unit: 'kg' },
    },
    {
        id: 'CHEM006',
        name: 'Sulfuric Acid',
        casNo: '7664-93-9',
        supplier: 'AcidWorks',
        status: 'Approved',
        sdsVersion: '3.2',
        expiryDate: '2025-11-30',
        ghsPictograms: ['Corrosion'],
        signalWord: 'Danger',
        hazardStatements: ['H314: Causes severe skin burns and eye damage.'],
        location: { areaId: 'waste', x: 83, y: 75 },
        inventory: { currentQuantity: 90, maxQuantity: 100, unit: 'L' },
    },
    {
        id: 'CHEM007',
        name: 'Isopropyl Alcohol',
        casNo: '67-63-0',
        supplier: 'Global Chemicals',
        status: 'Approved',
        sdsVersion: '2.0',
        expiryDate: '2026-10-10',
        ghsPictograms: ['Flame', 'Exclamation mark'],
        signalWord: 'Danger',
        hazardStatements: ['H225: Highly flammable liquid and vapor.', 'H319: Causes serious eye irritation.'],
        location: { areaId: 'storage-a', x: 18, y: 20 },
        inventory: { currentQuantity: 250, maxQuantity: 400, unit: 'L' },
    },
    {
        id: 'CHEM008',
        name: 'Benzene',
        casNo: '71-43-2',
        supplier: 'PetroChem',
        status: 'Approved',
        sdsVersion: '5.0',
        expiryDate: '2025-05-05',
        ghsPictograms: ['Flame', 'Health hazard', 'Exclamation mark'],
        signalWord: 'Danger',
        hazardStatements: ['H225: Highly flammable liquid and vapor.', 'H340: May cause genetic defects.', 'H350: May cause cancer.'],
    },
    {
        id: 'CHEM009',
        name: 'Xylene',
        casNo: '1330-20-7',
        supplier: 'Solvents Co.',
        status: 'Approved',
        sdsVersion: '1.8',
        expiryDate: '2026-04-12',
        ghsPictograms: ['Flame', 'Exclamation mark'],
        signalWord: 'Warning',
        hazardStatements: ['H226: Flammable liquid and vapor.', 'H315: Causes skin irritation.'],
    },
    {
        id: 'CHEM010',
        name: 'Hydrochloric Acid',
        casNo: '7647-01-0',
        supplier: 'AcidWorks',
        status: 'Approved',
        sdsVersion: '2.5',
        expiryDate: '2027-01-15',
        ghsPictograms: ['Corrosion', 'Exclamation mark'],
        signalWord: 'Danger',
        hazardStatements: ['H314: Causes severe skin burns and eye damage.', 'H335: May cause respiratory irritation.'],
    },
    {
        id: 'CHEM011',
        name: 'Ammonia Solution (25%)',
        casNo: '1336-21-6',
        supplier: 'Global Chemicals',
        status: 'Approved',
        sdsVersion: '2.2',
        expiryDate: '2025-09-01',
        ghsPictograms: ['Corrosion', 'Environment', 'Exclamation mark'],
        signalWord: 'Danger',
        hazardStatements: ['H314: Causes severe skin burns and eye damage.', 'H400: Very toxic to aquatic life.'],
    },
    {
        id: 'CHEM012',
        name: 'Phenol',
        casNo: '108-95-2',
        supplier: 'ChemSource Inc.',
        status: 'Approved',
        sdsVersion: '3.0',
        expiryDate: '2026-03-25',
        ghsPictograms: ['Skull and crossbones', 'Corrosion', 'Health hazard'],
        signalWord: 'Danger',
        hazardStatements: ['H301: Toxic if swallowed.', 'H311: Toxic in contact with skin.', 'H314: Causes severe skin burns and eye damage.', 'H341: Suspected of causing genetic defects.'],
    },
    {
        id: 'CHEM013',
        name: 'Nitric Acid',
        casNo: '7697-37-2',
        supplier: 'AcidWorks',
        status: 'Approved',
        sdsVersion: '4.0',
        expiryDate: '2025-12-01',
        ghsPictograms: ['Oxidizing solid', 'Corrosion'],
        signalWord: 'Danger',
        hazardStatements: ['H272: May intensify fire; oxidizer.', 'H314: Causes severe skin burns and eye damage.'],
    },
    {
        id: 'CHEM014',
        name: 'Sodium Cyanide',
        casNo: '143-33-9',
        supplier: 'DangerChem',
        status: 'Approved',
        sdsVersion: '6.1',
        expiryDate: '2026-07-07',
        ghsPictograms: ['Skull and crossbones', 'Environment'],
        signalWord: 'Danger',
        hazardStatements: ['H300: Fatal if swallowed.', 'H310: Fatal in contact with skin.', 'H410: Very toxic to aquatic life with long lasting effects.'],
    },
    {
        id: 'CHEM015',
        name: 'Hydrogen Peroxide (35%)',
        casNo: '7722-84-1',
        supplier: 'PureChem',
        status: 'Approved',
        sdsVersion: '2.8',
        expiryDate: '2025-06-18',
        ghsPictograms: ['Oxidizing solid', 'Corrosion', 'Exclamation mark'],
        signalWord: 'Danger',
        hazardStatements: ['H271: May cause fire or explosion; strong oxidizer.', 'H302: Harmful if swallowed.', 'H314: Causes severe skin burns and eye damage.'],
    },
    {
        id: 'CHEM016',
        name: 'Ethanol',
        casNo: '64-17-5',
        supplier: 'Solvents Co.',
        status: 'Approved',
        sdsVersion: '3.0',
        expiryDate: '2027-05-20',
        ghsPictograms: ['Flame'],
        signalWord: 'Danger',
        hazardStatements: ['H225: Highly flammable liquid and vapor.'],
    },
    {
        id: 'CHEM017',
        name: 'Chromium(VI) oxide',
        casNo: '1333-82-0',
        supplier: 'DangerChem',
        status: 'Approved',
        sdsVersion: '4.2',
        expiryDate: '2026-08-30',
        ghsPictograms: ['Oxidizing solid', 'Exploding bomb', 'Skull and crossbones', 'Corrosion', 'Health hazard', 'Environment'],
        signalWord: 'Danger',
        hazardStatements: ['H271: May cause fire or explosion; strong oxidizer.', 'H301: Toxic if swallowed.', 'H314: Causes severe skin burns and eye damage.', 'H330: Fatal if inhaled.', 'H340: May cause genetic defects.', 'H350: May cause cancer.'],
    },
    {
        id: 'CHEM018',
        name: 'Lead(II) acetate',
        casNo: '301-04-2',
        supplier: 'HeavyMetals Inc.',
        status: 'Approved',
        sdsVersion: '1.9',
        expiryDate: '2025-03-10',
        ghsPictograms: ['Health hazard', 'Environment'],
        signalWord: 'Danger',
        hazardStatements: ['H351: Suspected of causing cancer.', 'H360: May damage fertility or the unborn child.'],
    },
    {
        id: 'CHEM019',
        name: 'Methyl Ethyl Ketone (MEK)',
        casNo: '78-93-3',
        supplier: 'Solvents Co.',
        status: 'Approved',
        sdsVersion: '2.1',
        expiryDate: '2026-11-11',
        ghsPictograms: ['Flame', 'Exclamation mark'],
        signalWord: 'Danger',
        hazardStatements: ['H225: Highly flammable liquid and vapor.', 'H319: Causes serious eye irritation.', 'H336: May cause drowsiness or dizziness.'],
    },
    {
        id: 'CHEM020',
        name: 'Acetic Acid, Glacial',
        casNo: '64-19-7',
        supplier: 'AcidWorks',
        status: 'Approved',
        sdsVersion: '3.3',
        expiryDate: '2027-04-01',
        ghsPictograms: ['Flame', 'Corrosion'],
        signalWord: 'Danger',
        hazardStatements: ['H226: Flammable liquid and vapor.', 'H314: Causes severe skin burns and eye damage.'],
    },
];


const App: React.FC = () => {
    const [activeView, setActiveView] = useState<ViewType>('dashboard');
    const [chemicals, setChemicals] = useState<Chemical[]>(mockChemicals);
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const userName = "李廠長";

    const renderView = () => {
        switch (activeView) {
            case 'dashboard':
                return <ChemicalManagementDashboard chemicals={chemicals} />;
            case 'sds-management':
                return <SDSManagement chemicals={chemicals} />;
            case 'sds-database':
                return <SDSDatabase />;
            case 'sds-authoring':
                return <SDSAuthoring setChemicals={setChemicals} chemicals={chemicals} />;
            case 'compliance-verification':
                return <ComplianceVerification setChemicals={setChemicals} />;
            case 'carbon-accounting':
                return <CarbonAccounting />;
            case 'factory-map':
                return <FactoryLayoutMap chemicals={chemicals} />;
            case 'ccb-assessment':
                return <CCBAssessment chemicals={chemicals} />;
            default:
                return <ChemicalManagementDashboard chemicals={chemicals} />;
        }
    };

    return (
        <div className="flex h-screen bg-background text-text-primary">
            <Sidebar 
              activeView={activeView} 
              setActiveView={setActiveView} 
              isCollapsed={isSidebarCollapsed}
              setIsCollapsed={setIsSidebarCollapsed}
            />
            <div className="flex-1 flex flex-col">
                <Header userName={userName} />
                <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
                    {renderView()}
                </main>
            </div>
        </div>
    );
};

export default App;