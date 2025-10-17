import React from 'react';

const pictogramInfo: { [key: string]: { name: string; description: string } } = {
    'flame': { name: 'Flame', description: 'Flammables, pyrophorics, self-heating, emits flammable gas, self-reactives, organic peroxides.' },
    'exclamation mark': { name: 'Exclamation Mark', description: 'Irritant (skin and eye), skin sensitizer, acute toxicity (harmful), narcotic effects, respiratory tract irritant.' },
    'corrosion': { name: 'Corrosion', description: 'Skin corrosion/burns, eye damage, corrosive to metals.' },
    'skull and crossbones': { name: 'Skull and Crossbones', description: 'Acute toxicity (fatal or toxic).' },
    'gas cylinder': { name: 'Gas Cylinder', description: 'Gases under pressure.' },
    'exploding bomb': { name: 'Exploding Bomb', description: 'Explosives, self-reactives, organic peroxides.' },
    'health hazard': { name: 'Health Hazard', description: 'Carcinogen, mutagenicity, reproductive toxicity, respiratory sensitizer, target organ toxicity, aspiration toxicity.' },
    'environment': { name: 'Environment (Non-Mandatory)', description: 'Hazardous to the aquatic environment.' },
    'oxidizing solid': { name: 'Flame Over Circle', description: 'Oxidizers.' }
};

const PictogramWrapper: React.FC<{ children: React.ReactNode; title?: string }> = ({ children, title }) => (
    <div className="relative w-24 h-24 transform rotate-45 border-2 border-red-600" title={title}>
        <div className="absolute inset-1 flex items-center justify-center transform -rotate-45">
            {children}
        </div>
    </div>
);

const Flame: React.FC = () => (
    <svg viewBox="0 0 100 100" className="w-20 h-20"><path d="M50 90 C 20 90, 20 60, 50 60 S 80 90, 50 90 M50 60 C 50 40, 70 40, 70 60 C 70 80, 50 80, 50 60 M50 60 C 50 40, 30 40, 30 60 C 30 80, 50 80, 50 60" fill="black" /></svg>
);
const ExclamationMark: React.FC = () => (
    <svg viewBox="0 0 100 100" className="w-20 h-20"><path d="M45 10 H 55 V 60 H 45 Z M45 70 H 55 V 80 H 45 Z" fill="black" /></svg>
);
const Corrosion: React.FC = () => (
    <svg viewBox="0 0 100 100" className="w-20 h-20"><path d="M10 20 H 90 V 30 H 10 Z M 20 40 L 30 50 L 20 60 Z M 40 40 L 50 50 L 40 60 Z M 60 40 L 70 50 L 60 60 Z M 80 40 L 90 50 L 80 60 Z M 40 70 L 50 80 L 60 70 L 70 80 L 80 70 L 90 80 L 80 90 L 70 80 L 60 90 L 50 80 L 40 90 Z" fill="black" /></svg>
);
const Skull: React.FC = () => (
    <svg viewBox="0 0 100 100" className="w-20 h-20"><circle cx="50" cy="40" r="20" fill="black" /><path d="M40 60 L 30 80 L 40 90 H 60 L 70 80 L 60 60 Z M 65 70 L 75 90 L 85 70 Z M 35 70 L 25 90 L 15 70 Z" fill="black" /></svg>
);
const GasCylinder: React.FC = () => (
    <svg viewBox="0 0 100 100" className="w-20 h-20"><rect x="35" y="10" width="30" height="80" rx="10" fill="black" /><rect x="30" y="15" width="40" height="10" fill="black" /></svg>
);
const ExplodingBomb: React.FC = () => (
    <svg viewBox="0 0 100 100" className="w-20 h-20"><circle cx="50" cy="60" r="25" fill="black" /><path d="M50 10 L 45 35 H 55 Z M 20 20 L 35 35 M 80 20 L 65 35 M 20 80 L 35 65 M 80 80 L 65 65" stroke="black" strokeWidth="5" /></svg>
);
const HealthHazard: React.FC = () => (
    <svg viewBox="0 0 100 100" className="w-20 h-20"><path d="M50,25 a 5,5 0 1 0 0,10 a 5,5 0 1 0 0,-10 z M40,40 h20 l -10,25 z M25,95 v-25 h50 v25 z M50,65 l-12.5,-20 h25 z" fill="black" /><path d="M50,48 l5,10 h10 l-8,7 3,10 -8,-6 -8,6 3,-10 -8,-7 h10 z" fill="black" /></svg>
);
const Environment: React.FC = () => (
    <svg viewBox="0 0 100 100" className="w-20 h-20"><path d="M65,40 L60,20 L55,40 L45,35 L40,50 L20,45 L30,65 L50,60 L55,75 L60,60 L80,65 L70,45z" fill="black" /><path d="M35 85 Q 50 70 60 80 Q 70 90 65 95 L 55 90 Q 40 100 35 85" fill="black" /></svg>
);
const FlameOverCircle: React.FC = () => (
    <svg viewBox="0 0 100 100" className="w-20 h-20"><circle cx="50" cy="65" r="25" stroke="black" strokeWidth="8" fill="none" /><path d="M50,45 C 30,45 30,15 50,15 S 70,45 50,45 M50,15 C 50,-5 70,-5 70,15 C 70,35 50,35 50,15 M50,15 C 50,-5 30,-5 30,15 C 30,35 50,35 50,15" fill="black" /></svg>
);

const pictogramMap: { [key: string]: React.FC } = {
    'flame': Flame,
    'exclamation mark': ExclamationMark,
    'corrosion': Corrosion,
    'skull and crossbones': Skull,
    'gas cylinder': GasCylinder,
    'exploding bomb': ExplodingBomb,
    'health hazard': HealthHazard,
    'environment': Environment,
    'oxidizing solid': FlameOverCircle,
};

export const GHSPictogram: React.FC<{ name: string }> = ({ name }) => {
    const lowerCaseName = name.toLowerCase();
    const PictogramComponent = pictogramMap[lowerCaseName];
    const details = pictogramInfo[lowerCaseName];

    if (!PictogramComponent || !details) {
        // Fallback for any pictograms not in our map yet
        return (
            <PictogramWrapper title={`Unknown Pictogram: ${name}`}>
                <svg viewBox="0 0 100 100" className="w-20 h-20">
                    <text x="50" y="55" fontSize="50" textAnchor="middle">?</text>
                </svg>
            </PictogramWrapper>
        );
    }
    
    return (
        <PictogramWrapper title={`${details.name}: ${details.description}`}>
            <PictogramComponent />
        </PictogramWrapper>
    );
};