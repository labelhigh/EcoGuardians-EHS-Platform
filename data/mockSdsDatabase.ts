import { SdsDatabaseEntry } from '../types';

export const sdsDatabase: SdsDatabaseEntry[] = [
    {
        id: 'DB001',
        name: 'Toluene',
        casNo: '108-88-3',
        ghsPictograms: ['Flame', 'Health hazard', 'Exclamation mark'],
        signalWord: 'Danger',
        hazardStatements: [
            'H225: Highly flammable liquid and vapor.',
            'H304: May be fatal if swallowed and enters airways.',
            'H315: Causes skin irritation.',
            'H336: May cause drowsiness or dizziness.',
            'H361d: Suspected of damaging the unborn child.',
            'H373: May cause damage to organs through prolonged or repeated exposure.'
        ],
        precautionaryStatements: [
            'P210: Keep away from heat, hot surfaces, sparks, open flames and other ignition sources. No smoking.',
            'P260: Do not breathe dust/fume/gas/mist/vapors/spray.',
            'P301+P310: IF SWALLOWED: Immediately call a POISON CENTER/doctor.',
            'P331: Do NOT induce vomiting.',
            'P403+P235: Store in a well-ventilated place. Keep cool.'
        ]
    },
    {
        id: 'DB002',
        name: 'Acetone',
        casNo: '67-64-1',
        ghsPictograms: ['Flame', 'Exclamation mark'],
        signalWord: 'Danger',
        hazardStatements: [
            'H225: Highly flammable liquid and vapor.',
            'H319: Causes serious eye irritation.',
            'H336: May cause drowsiness or dizziness.'
        ],
        precautionaryStatements: [
            'P210: Keep away from heat/sparks/open flames/hot surfaces. — No smoking.',
            'P280: Wear protective gloves/protective clothing/eye protection/face protection.',
            'P305+P351+P338: IF IN EYES: Rinse cautiously with water for several minutes. Remove contact lenses, if present and easy to do. Continue rinsing.'
        ]
    },
    {
        id: 'DB003',
        name: 'Formaldehyde',
        casNo: '50-00-0',
        ghsPictograms: ['Skull and crossbones', 'Corrosion', 'Health hazard'],
        signalWord: 'Danger',
        hazardStatements: [
            'H301: Toxic if swallowed.',
            'H311: Toxic in contact with skin.',
            'H314: Causes severe skin burns and eye damage.',
            'H317: May cause an allergic skin reaction.',
            'H330: Fatal if inhaled.',
            'H341: Suspected of causing genetic defects.',
            'H350: May cause cancer.'
        ],
        precautionaryStatements: [
            'P201: Obtain special instructions before use.',
            'P260: Do not breathe gas/mist/vapors/spray.',
            'P280: Wear protective gloves/protective clothing/eye protection/face protection.',
            'P301+P310+P330: IF SWALLOWED: Immediately call a POISON CENTER or doctor/physician. Rinse mouth.',
            'P303+P361+P353: IF ON SKIN (or hair): Take off immediately all contaminated clothing. Rinse skin with water/shower.',
            'P304+P340: IF INHALED: Remove person to fresh air and keep comfortable for breathing.'
        ]
    },
    {
        id: 'DB004',
        name: 'Methanol',
        casNo: '67-56-1',
        ghsPictograms: ['Flame', 'Skull and crossbones', 'Health hazard'],
        signalWord: 'Danger',
        hazardStatements: [
            'H225: Highly flammable liquid and vapor.',
            'H301: Toxic if swallowed.',
            'H331: Toxic if inhaled.',
            'H370: Causes damage to organs (optic nerve, central nervous system).'
        ],
        precautionaryStatements: [
            'P210: Keep away from heat/sparks/open flames/hot surfaces. — No smoking.',
            'P260: Do not breathe dust/fume/gas/mist/vapors/spray.',
            'P301+P310: IF SWALLOWED: Immediately call a POISON CENTER or doctor/physician.',
            'P308+P311: IF exposed or concerned: Call a POISON CENTER or doctor/physician.'
        ]
    },
    {
        id: 'DB005',
        name: 'Sodium Hydroxide',
        casNo: '1310-73-2',
        ghsPictograms: ['Corrosion'],
        signalWord: 'Danger',
        hazardStatements: [
            'H290: May be corrosive to metals.',
            'H314: Causes severe skin burns and eye damage.'
        ],
        precautionaryStatements: [
            'P260: Do not breathe dusts or mists.',
            'P280: Wear protective gloves/protective clothing/eye protection/face protection.',
            'P301+P330+P331: IF SWALLOWED: rinse mouth. Do NOT induce vomiting.',
            'P303+P361+P353: IF ON SKIN (or hair): Remove/Take off immediately all contaminated clothing. Rinse skin with water/shower.',
            'P305+P351+P338: IF IN EYES: Rinse cautiously with water for several minutes. Remove contact lenses, if present and easy to do. Continue rinsing.'
        ]
    },
    {
        id: 'DB006',
        name: 'Sulfuric Acid',
        casNo: '7664-93-9',
        ghsPictograms: ['Corrosion'],
        signalWord: 'Danger',
        hazardStatements: [
            'H290: May be corrosive to metals.',
            'H314: Causes severe skin burns and eye damage.'
        ],
        precautionaryStatements: [
            'P280: Wear protective gloves/ protective clothing/ eye protection/ face protection.',
            'P301 + P330 + P331: IF SWALLOWED: Rinse mouth. Do NOT induce vomiting.',
            'P303 + P361 + P353: IF ON SKIN (or hair): Take off immediately all contaminated clothing. Rinse skin with water or shower.',
            'P305 + P351 + P338: IF IN EYES: Rinse cautiously with water for several minutes. Remove contact lenses, if present and easy to do. Continue rinsing.',
            'P310: Immediately call a POISON CENTER or doctor/ physician.'
        ]
    },
];
