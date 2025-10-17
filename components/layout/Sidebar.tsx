import React from 'react';
import { HomeIcon, ClipboardDocumentListIcon, ShieldCheckIcon, DocumentPlusIcon, CalculatorIcon, MapIcon, ScaleIcon, LeafIcon, ChevronLeftIcon, ChevronRightIcon, DatabaseIcon } from '../icons/HeroIcons';
import { ViewType } from '../../types';

interface SidebarProps {
    activeView: ViewType;
    setActiveView: (view: ViewType) => void;
    isCollapsed: boolean;
    setIsCollapsed: (isCollapsed: boolean) => void;
}

const NavItem: React.FC<{ icon: React.ReactNode; label: string; isActive: boolean; onClick: () => void; isCollapsed: boolean }> = ({ icon, label, isActive, onClick, isCollapsed }) => (
    <button
        onClick={onClick}
        className={`w-full flex items-center px-4 py-2.5 rounded-lg transition-colors duration-200 ${
            isActive ? 'bg-primary/10 text-primary' : 'text-text-secondary hover:bg-slate-100 hover:text-text-primary'
        } ${isCollapsed ? 'justify-center' : ''}`}
        title={isCollapsed ? label : undefined}
        aria-label={label}
    >
        {icon}
        {!isCollapsed && <span className="font-medium ml-3">{label}</span>}
    </button>
);

export const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView, isCollapsed, setIsCollapsed }) => {
    const navItems = [
        { id: 'dashboard', icon: <HomeIcon className="h-6 w-6 flex-shrink-0" />, label: '總覽儀表板' },
        { id: 'sds-management', icon: <ClipboardDocumentListIcon className="h-6 w-6 flex-shrink-0" />, label: 'SDS 管理' },
        { id: 'sds-database', icon: <DatabaseIcon className="h-6 w-6 flex-shrink-0" />, label: 'SDS 法規資料庫' },
        { id: 'compliance-verification', icon: <ShieldCheckIcon className="h-6 w-6 flex-shrink-0" />, label: '合規性驗證' },
        { id: 'sds-authoring', icon: <DocumentPlusIcon className="h-6 w-6 flex-shrink-0" />, label: 'SDS 編寫' },
        { id: 'factory-map', icon: <MapIcon className="h-6 w-6 flex-shrink-0" />, label: '廠區化學品地圖' },
        { id: 'ccb-assessment', icon: <ScaleIcon className="h-6 w-6 flex-shrink-0" />, label: 'CCB 化學品分級' },
        { id: 'carbon-accounting', icon: <CalculatorIcon className="h-6 w-6 flex-shrink-0" />, label: '碳盤查' },
    ];

    return (
        <aside className={`bg-surface p-4 flex flex-col border-r border-border transition-all duration-300 ease-in-out ${isCollapsed ? 'w-20' : 'w-64'}`}>
            <div className={`flex items-center p-2 mb-4 ${isCollapsed ? 'justify-center' : 'space-x-2'}`}>
                <LeafIcon className="h-8 w-8 text-primary flex-shrink-0" />
                {!isCollapsed && <span className="text-xl font-bold text-text-primary">ChemGuard AI</span>}
            </div>
            <nav className="flex-1 space-y-2">
                {navItems.map(item => (
                    <NavItem
                        key={item.id}
                        icon={item.icon}
                        label={item.label}
                        isActive={activeView === item.id}
                        onClick={() => setActiveView(item.id as ViewType)}
                        isCollapsed={isCollapsed}
                    />
                ))}
            </nav>
            <div className="pt-4 mt-auto border-t border-border">
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="w-full flex items-center justify-center p-2 rounded-lg text-text-secondary hover:bg-slate-100 hover:text-text-primary transition-colors"
                    aria-label={isCollapsed ? "展開側邊欄" : "收合側邊欄"}
                >
                    {isCollapsed ? <ChevronRightIcon className="h-6 w-6" /> : <ChevronLeftIcon className="h-6 w-6" />}
                </button>
            </div>
        </aside>
    );
};