import React from 'react';
import type { Chemical } from '../../types';
import { GHSPictogram } from '../icons/GHSPictograms';
import { Button } from '../ui/Button';
import { PrinterIcon } from '../icons/HeroIcons';

interface GHSLabelProps {
  chemical: Chemical;
}

export const GHSLabel: React.FC<GHSLabelProps> = ({ chemical }) => {
  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write('<html><head><title>Print Label</title>');
      printWindow.document.write('<script src="https://cdn.tailwindcss.com"></script>'); // For styling
      printWindow.document.write('<style>@page { size: auto; margin: 0.5in; } body { font-family: sans-serif; }</style>');
      printWindow.document.write('</head><body>');
      const labelElement = document.getElementById('ghs-label-printable');
      if (labelElement) {
        printWindow.document.write(labelElement.innerHTML);
      }
      printWindow.document.write('</body></html>');
      printWindow.document.close();
      printWindow.focus();
      // Use a timeout to ensure styles are loaded before printing
      setTimeout(() => {
        printWindow.print();
        printWindow.close();
      }, 500);
    }
  };

  return (
    <div>
        <div id="ghs-label-printable" className="p-4 border-2 border-black space-y-4">
            {/* Section 1: Product Identifier */}
            <div className="text-center">
                <h3 className="text-2xl font-bold">{chemical.name}</h3>
                <p className="text-lg">CAS 號碼: {chemical.casNo}</p>
            </div>

            {/* Section 2: Pictograms */}
            <div className="flex justify-center items-center gap-4 py-4">
                {chemical.ghsPictograms.map(p => <GHSPictogram key={p} name={p} />)}
            </div>

            {/* Section 3: Signal Word */}
            <div className="text-center">
                <p className="text-3xl font-bold uppercase">{chemical.signalWord}</p>
            </div>
            
            {/* Section 4: Hazard Statements */}
            <div>
                <h4 className="font-bold text-lg">危害警告訊息</h4>
                <ul className="list-disc list-inside text-sm">
                    {chemical.hazardStatements.map(h => <li key={h}>{h}</li>)}
                </ul>
            </div>

            {/* Section 5: Supplier Info */}
            <div className="pt-4 border-t border-gray-300 mt-4">
                <p className="font-semibold">{chemical.supplier}</p>
                <p className="text-xs">詳細資訊請參閱安全資料表 (SDS)。</p>
            </div>
        </div>
        <div className="mt-6 flex justify-end">
            <Button onClick={handlePrint} className="flex items-center gap-2">
                <PrinterIcon className="w-5 h-5" />
                列印標籤
            </Button>
        </div>
    </div>
  );
};