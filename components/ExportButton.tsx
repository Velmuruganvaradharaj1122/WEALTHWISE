import React from 'react';
import * as XLSX from 'xlsx';
import { Download } from 'lucide-react';
import { Transaction } from '../types';

interface ExportButtonProps {
  transactions: Transaction[];
  monthStr: string;
}

export const ExportButton: React.FC<ExportButtonProps> = ({ transactions, monthStr }) => {
  
  const handleExport = () => {
    if (transactions.length === 0) {
      alert("No data to export for the selected period.");
      return;
    }

    // Prepare data for Excel (Flatten and format)
    const dataToExport = transactions.map(t => ({
      Date: new Date(t.date).toLocaleDateString(),
      Description: t.text,
      Category: t.category,
      'Payment Method': t.paymentMethod,
      Type: t.amount > 0 ? 'Income' : 'Expense',
      Amount: Math.abs(t.amount)
    }));

    // Create Worksheet
    const ws = XLSX.utils.json_to_sheet(dataToExport);
    
    // Create Workbook
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Budget Report");

    // Generate File Name
    const cleanMonthStr = monthStr.replace(/ /g, '_'); // e.g., "January 2026" -> "January_2026"
    const fileName = `Budget_Report_${cleanMonthStr}.xlsx`;

    // Download
    XLSX.writeFile(wb, fileName);
  };

  return (
    <button
      onClick={handleExport}
      className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
    >
      <Download size={16} />
      <span>Download Report</span>
    </button>
  );
};