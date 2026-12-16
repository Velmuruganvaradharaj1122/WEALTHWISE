import React from 'react';
import { Workbook } from 'exceljs';
import { Download } from 'lucide-react';
import { Transaction } from '../types';

interface ExportButtonProps {
  transactions: Transaction[];
  monthStr: string;
}

export const ExportButton: React.FC<ExportButtonProps> = ({ transactions, monthStr }) => {
  
  const [exporting, setExporting] = React.useState(false);
  const handleExport = async () => {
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

    setExporting(true);
    try {
      const wb = new Workbook();
      const ws = wb.addWorksheet('Budget Report');
      ws.addRow(['Date', 'Description', 'Category', 'Payment Method', 'Type', 'Amount']);
      for (const row of dataToExport) ws.addRow(Object.values(row));
      ws.getRow(1).font = { bold: true };
      ws.getColumn(6).numFmt = '0.00';
      const buffer = await wb.xlsx.writeBuffer();
      const url = URL.createObjectURL(new Blob([new Uint8Array(buffer)], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = `Budget_Report_${monthStr.replace(/[^a-zA-Z0-9_-]/g, '_')}.xlsx`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      alert('Unable to export the report. Please try again.');
    } finally {
      setExporting(false);
    }
  };

  return (
    <button
      onClick={handleExport}
      disabled={exporting}
      className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
    >
      <Download size={16} />
      <span>{exporting ? 'Exporting…' : 'Download Report'}</span>
    </button>
  );
};