import React from 'react';

// Updated to match Tabler Icons' design standard.
const IconWrapper: React.FC<{ children: React.ReactNode, className?: string, title?: string }> = ({ children, className, title }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} width="24" height="24" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {title && <title>{title}</title>}
        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
        {children}
    </svg>
);

export const BellIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path d="M10 5a2 2 0 1 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6" />
        <path d="M9 17v1a3 3 0 0 0 6 0v-1" />
    </IconWrapper>
);

export const UserCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
        <path d="M12 10m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
        <path d="M6.168 18.849a4 4 0 0 1 3.832 -2.849h4a4 4 0 0 1 3.834 2.855" />
    </IconWrapper>
);

export const HomeIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path d="M5 12l-2 0l9 -9l9 9l-2 0" />
        <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7" />
        <path d="M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6" />
    </IconWrapper>
);

export const ClipboardDocumentListIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path d="M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2" />
        <path d="M9 3m0 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v0a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z" />
        <path d="M9 12l.01 0" />
        <path d="M13 12l.01 0" />
        <path d="M17 12l.01 0" />
        <path d="M9 16l.01 0" />
        <path d="M13 16l.01 0" />
        <path d="M17 16l.01 0" />
    </IconWrapper>
);

export const ShieldCheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path d="M12 21.5c-3.04 0-5.68 -1.2-7.5 -3c-1.82 -1.8-2.86 -4.11 -3 -6.5c.14 -2.39 1.18 -4.7 3 -6.5c1.82 -1.8 4.46 -3 7.5 -3c3.04 0 5.68 1.2 7.5 3c1.82 1.8 2.86 4.11 3 6.5c-.14 2.39 -1.18 4.7 -3 6.5c-1.82 1.8 -4.46 3 -7.5 3z" />
        <path d="M9 12l2 2l4 -4" />
    </IconWrapper>
);

export const DocumentPlusIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path d="M14 3v4a1 1 0 0 0 1 1h4" />
        <path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z" />
        <path d="M12 11l0 6" />
        <path d="M9 14l6 0" />
    </IconWrapper>
);

export const CalculatorIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path d="M4 3h16a2 2 0 0 1 2 2v16a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2v-16a2 2 0 0 1 2 -2" />
        <path d="M8 8h8v2h-8z" />
        <path d="M8 14h8v2h-8z" />
        <path d="M14 8v8" />
        <path d="M10 12h-2" />
    </IconWrapper>
);

export const MapIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path d="M3 7l6 -3l6 3l6 -3v13l-6 3l-6 -3l-6 3v-13" />
        <path d="M9 4v13" />
        <path d="M15 7v13" />
    </IconWrapper>
);

export const ScaleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path d="M7 20l10 0" />
        <path d="M6 6l6 -4l6 4" />
        <path d="M12 3v17" />
        <path d="M9 12l-3 -6l-3 6a3 3 0 0 0 6 0" />
        <path d="M21 12l-3 -6l-3 6a3 3 0 0 0 6 0" />
    </IconWrapper>
);

export const BeakerIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path d="M6 3l8 0" />
        <path d="M6 3v7c0 1.1 .9 2 2 2h4a2 2 0 0 0 2 -2v-7" />
        <path d="M6 12h12" />
        <path d="M6 12c0 3.31 2.69 6 6 6s6 -2.69 6 -6" />
    </IconWrapper>
);

export const LeafIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path d="M5 21c.5 -4.5 2.5 -8 7 -10" />
        <path d="M9 18c6.218 0 10.5 -3.288 11 -12v-1c-2.89 1.409 -5.79 3.29 -9 5.5c-3.21 2.21 -5.11 5.09 -7 9" />
    </IconWrapper>
);

export const WorldIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" />
        <path d="M3.6 9h16.8" />
        <path d="M3.6 15h16.8" />
        <path d="M11.5 3a17 17 0 0 0 0 18" />
        <path d="M12.5 3a17 17 0 0 1 0 18" />
    </IconWrapper>
);

export const FlameIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path d="M12 12c2 -2.96 0 -7 -1 -8c-1 -1 -2.5 -1.5 -4 -1.5c-1.5 0 -4 2 -4 6c0 4.5 4 11 8 11s8 -6.5 8 -11c0 -4 -2.5 -6 -4 -6c-1.5 0 -3 .5 -4 1.5c-1 1 -1.036 4.64 0 8z" />
    </IconWrapper>
);

export const BoltIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path d="M13 3l0 7l6 0l-8 11l0 -7l-6 0l8 -11" />
    </IconWrapper>
);

export const BuildingFactoryIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path d="M4 21h16" />
        <path d="M5 21v-12l5 4v-4l5 4h4" />
        <path d="M19 21v-8l-1.436 -9.564a.5 .5 0 0 0 -.495 -.436h-1.14a.5 .5 0 0 0 -.495 .436l-1.436 9.564" />
        <path d="M9 17h1" />
        <path d="M14 17h1" />
    </IconWrapper>
);

export const FileExportIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path d="M14 3v4a1 1 0 0 0 1 1h4" />
        <path d="M11.5 21h-4.5a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v5m-5 6h7m-3 -3l3 3l-3 3" />
    </IconWrapper>
);

export const ExclamationTriangleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path d="M12 9v4" />
        <path d="M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0z" />
        <path d="M12 16h.01" />
    </IconWrapper>
);

export const ClockIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" />
        <path d="M12 7v5l3 3" />
    </IconWrapper>
);

export const XIcon: React.FC<{ className?: string; title?: string }> = ({ className, title }) => (
    <IconWrapper className={className} title={title}><path d="M18 6l-12 12" /><path d="M6 6l12 12" /></IconWrapper>
);

export const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}><path d="M5 12l5 5l10 -10" /></IconWrapper>
);

export const MessageDotsIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path d="M4 21v-13a3 3 0 0 1 3 -3h10a3 3 0 0 1 3 3v6a3 3 0 0 1 -3 3h-9l-4 4" />
        <path d="M12 11l.01 0" /><path d="M8 11l.01 0" /><path d="M16 11l.01 0" />
    </IconWrapper>
);

export const TrashIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path d="M4 7l16 0" />
        <path d="M10 11l0 6" />
        <path d="M14 11l0 6" />
        <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" />
        <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />
    </IconWrapper>
);

export const ChevronLeftIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}><path d="M15 6l-6 6l6 6" /></IconWrapper>
);

export const ChevronRightIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}><path d="M9 6l6 6l-6 6" /></IconWrapper>
);

export const PrinterIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path d="M17 17h2a2 2 0 0 0 2 -2v-4a2 2 0 0 0 -2 -2h-14a2 2 0 0 0 -2 2v4a2 2 0 0 0 2 2h2" />
        <path d="M17 9v-4a2 2 0 0 0 -2 -2h-6a2 2 0 0 0 -2 2v4" />
        <path d="M7 13m0 2a2 2 0 0 1 2 -2h6a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-6a2 2 0 0 1 -2 -2z" />
    </IconWrapper>
);

export const MapPinIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
        <path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z" />
    </IconWrapper>
);

export const CubeIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path d="M21 16l-8 -4.5l-8 4.5" />
        <path d="M3 16l8 -4.5l8 4.5" />
        <path d="M12 21l8 -4.5" />
        <path d="M12 3l-8 4.5l8 4.5l8 -4.5z" />
    </IconWrapper>
);

export const ListBulletIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path d="M9 6l11 0" />
        <path d="M9 12l11 0" />
        <path d="M9 18l11 0" />
        <path d="M5 6l0 .01" />
        <path d="M5 12l0 .01" />
        <path d="M5 18l0 .01" />
    </IconWrapper>
);

export const ShieldExclamationIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path d="M12 21.5c-3.04 0-5.68 -1.2-7.5 -3c-1.82 -1.8-2.86 -4.11 -3 -6.5c.14 -2.39 1.18 -4.7 3 -6.5c1.82 -1.8 4.46 -3 7.5 -3c3.04 0 5.68 1.2 7.5 3c1.82 1.8 2.86 4.11 3 6.5c-.14 2.39 -1.18 4.7 -3 6.5c-1.82 1.8 -4.46 3 -7.5 3z" />
        <path d="M12 8v4" />
        <path d="M12 16h.01" />
    </IconWrapper>
);

export const DatabaseIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path d="M12 6m-8 0a8 3 0 1 0 16 0a8 3 0 1 0 -16 0" />
        <path d="M4 6v6a8 3 0 0 0 16 0v-6" />
        <path d="M4 12v6a8 3 0 0 0 16 0v-6" />
    </IconWrapper>
);