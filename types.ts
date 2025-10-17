import { StringLiteral } from 'recharts/types/util/types';

export interface GHSData {
    ghsPictograms: string[];
    signalWord: string;
    hazardStatements: string[];
}

export interface SdsDatabaseEntry extends GHSData {
    id: string;
    name: string;
    casNo: string;
    precautionaryStatements: string[];
}


export interface Chemical extends GHSData {
    id: string;
    name: string;
    casNo: string;
    supplier: string;
    status: 'Approved' | 'Pending' | 'Rejected';
    sdsVersion: string;
    expiryDate: string;
    location?: {
        areaId: string;
        x: number; // percentage from left
        y: number; // percentage from top
    };
    inventory?: {
        currentQuantity: number;
        maxQuantity: number;
        unit: string;
    };
}

export interface ParsedSdsData {
    chemicalName: string;
    casNumber: string;
    supplier: string;
    ghsPictograms: string[];
    signalWord: string;
    hazardStatements: string[];
}

export interface SdsVerificationRequest {
    id: string;
    chemicalName: string;
    casNo: string;
    supplierName: string;
    submissionDate: string;
    status: 'Pending' | 'Attention';
    supplierData: GHSData;
    databaseData: GHSData;
    diff: {
        missingPictograms: string[];
        extraPictograms: string[];
        signalWordMatch: boolean;
        missingStatements: string[];
        extraStatements: string[];
    };
    aiSummary: string;
}

export interface MixtureComponent {
    id: string;
    casNo: string;
    name: string;
    concentration: string;
    isCbi: boolean;
}

export interface SdsAuthoringData {
    productName: string;
    components: MixtureComponent[];
    physicalState: string;
    ph: string;
    boilingPoint: string;
    flashPoint: string;
}

export type ViewType = 
  | 'dashboard'
  | 'sds-management'
  | 'sds-authoring'
  | 'compliance-verification'
  | 'carbon-accounting'
  | 'factory-map'
  | 'ccb-assessment'
  | 'sds-database';