
// FIX: Corrected import path for types.
import type { ParsedSdsData } from '../types';

// This is a mock service that simulates an AI parsing an SDS file.
// It returns a predefined data structure after a delay to mimic an API call.
// NO API KEY IS REQUIRED.

const mockParsedData: ParsedSdsData = {
    chemicalName: "Toluene",
    casNumber: "108-88-3",
    supplier: "Mock Supplier Inc.",
    ghsPictograms: ["Flame", "Health hazard", "Exclamation mark"],
    signalWord: "Danger",
    hazardStatements: [
        "H225: Highly flammable liquid and vapor.",
        "H304: May be fatal if swallowed and enters airways.",
        "H315: Causes skin irritation.",
        "H336: May cause drowsiness or dizziness.",
        "H361d: Suspected of damaging the unborn child.",
        "H373: May cause damage to organs through prolonged or repeated exposure."
    ]
};

export const parseSdsWithAI = (sdsText: string): Promise<ParsedSdsData> => {
    console.log("Simulating AI parsing for SDS text:", sdsText.substring(0, 100) + "...");

    return new Promise((resolve, reject) => {
        if (!sdsText || sdsText.trim() === '') {
            return reject(new Error("SDS 內容不可為空。"));
        }

        setTimeout(() => {
            console.log("Mock AI parsing complete.", mockParsedData);
            resolve(mockParsedData);
        }, 1500); // Simulate network delay
    });
};
