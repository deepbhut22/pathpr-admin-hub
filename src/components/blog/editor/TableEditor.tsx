import React, { useState } from 'react';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { TableData } from '@/types';
import { PenLine, Plus, X, Upload } from 'lucide-react';
import * as XLSX from 'xlsx';
import { toast } from 'sonner';

interface TableEditorProps {
    tables: TableData[];
    onTablesChange: (tables: TableData[]) => void;
}

const TableEditor: React.FC<TableEditorProps> = ({ tables, onTablesChange }) => {
    const [tableDataEditing, setTableDataEditing] = useState(false);
    const [currentTableIndex, setCurrentTableIndex] = useState<number | null>(null);
    const [tableData, setTableData] = useState<TableData>({
        headers: [],
        rows: [[]],
        caption: '',
    });

    const addNewTable = () => {
        setTableData({
            headers: ['Header 1', 'Header 2', 'Header 3'],
            rows: [['Data 1', 'Data 2', 'Data 3']],
            caption: 'Table Caption',
        });
        setCurrentTableIndex(null);
        setTableDataEditing(true);
    };

    const editTable = (index: number) => {
        setTableData(tables[index]);
        setCurrentTableIndex(index);
        setTableDataEditing(true);
    };

    const saveTableData = () => {
        const updatedTableData = [...tables];

        if (currentTableIndex !== null) {
            // Edit existing table
            updatedTableData[currentTableIndex] = tableData;
        } else {
            // Add new table
            updatedTableData.push(tableData);
        }

        onTablesChange(updatedTableData);
        setTableDataEditing(false);
        resetTableEditor();
    };

    const removeTable = (index: number) => {
        const updatedTableData = [...tables];
        updatedTableData.splice(index, 1);
        onTablesChange(updatedTableData);
    };

    const handleTableHeaderChange = (index: number, value: string) => {
        const updatedHeaders = [...tableData.headers];
        updatedHeaders[index] = value;
        setTableData({
            ...tableData,
            headers: updatedHeaders,
        });
    };

    const handleTableRowChange = (rowIndex: number, colIndex: number, value: string) => {
        const updatedRows = [...tableData.rows];
        if (!updatedRows[rowIndex]) {
            updatedRows[rowIndex] = [];
        }
        updatedRows[rowIndex][colIndex] = value;
        setTableData({
            ...tableData,
            rows: updatedRows,
        });
    };

    const addTableRow = () => {
        const newRow = Array(tableData.headers.length).fill('');
        setTableData({
            ...tableData,
            rows: [...tableData.rows, newRow],
        });
    };

    const removeTableRow = (index: number) => {
        const updatedRows = [...tableData.rows];
        updatedRows.splice(index, 1);
        setTableData({
            ...tableData,
            rows: updatedRows,
        });
    };

    const handleTableHeaderAdd = () => {
        setTableData({
            ...tableData,
            headers: [...tableData.headers, 'New Header'],
            rows: tableData.rows.map(row => [...row, '']),
        });
    };

    const handleTableHeaderRemove = (index: number) => {
        const updatedHeaders = [...tableData.headers];
        updatedHeaders.splice(index, 1);

        const updatedRows = tableData.rows.map(row => {
            const updatedRow = [...row];
            updatedRow.splice(index, 1);
            return updatedRow;
        });

        setTableData({
            ...tableData,
            headers: updatedHeaders,
            rows: updatedRows,
        });
    };

    const resetTableEditor = () => {
        setCurrentTableIndex(null);
        setTableData({
            headers: [],
            rows: [[]],
            caption: '',
        });
    };

    // Excel Import for Table Data
    const handleExcelImport = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const data = new Uint8Array(event.target?.result as ArrayBuffer);
                const workbook = XLSX.read(data, { type: 'array' });
                const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
                const jsonData = XLSX.utils.sheet_to_json(firstSheet, { header: 1 });

                // First row is headers, rest are data rows
                if (jsonData.length > 0) {
                    const headers = jsonData[0] as string[];
                    const rows = jsonData.slice(1).map((row: any[]) => row.map((item: any) => String(item || '')));

                    setTableData({
                        ...tableData,
                        headers,
                        rows,
                    });

                    toast.success('Excel data imported successfully');
                } else {
                    toast.error('Empty Excel file');
                }
            } catch (error) {
                console.error('Error parsing Excel file:', error);
                toast.error('Error parsing Excel file');
            }
        };
        reader.readAsArrayBuffer(file);
    };

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <Label className="text-lg font-medium">Tables</Label>
                <Button
                    type="button"
                    variant="outline"
                    onClick={addNewTable}
                    size="sm"
                >
                    <Plus size={16} className="mr-1" />
                    Add Table
                </Button>
            </div>

            {/* Table List */}
            <div className="space-y-2">
                {tables && tables.length > 0 ? (
                    tables.map((table, index) => (
                        <Card key={index} className="p-4">
                            <div className="flex justify-between items-center mb-2">
                                <h4 className="font-medium">
                                    Table {index + 1}: {table.caption}
                                </h4>
                                <div className="flex space-x-2">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() => editTable(index)}
                                    >
                                        <PenLine size={14} className="mr-1" />
                                        Edit
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() => removeTable(index)}
                                    >
                                        <X size={14} className="mr-1" />
                                        Remove
                                    </Button>
                                </div>
                            </div>
                            <div className="border rounded overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <caption className="sr-only">{table.caption}</caption>
                                    <thead>
                                        <tr>
                                            {table.headers.map((header, i) => (
                                                <th key={i} className="px-4 py-2 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    {header}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {table.rows.map((row, rowIndex) => (
                                            <tr key={rowIndex}>
                                                {row.map((cell, cellIndex) => (
                                                    <td key={cellIndex} className="px-4 py-2 whitespace-nowrap text-sm text-gray-500">
                                                        {cell}
                                                    </td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </Card>
                    ))
                ) : (
                    <div className="text-center py-4 text-gray-500">
                        No tables added yet.
                    </div>
                )}
            </div>

            {/* Table Editor Dialog */}
            <Dialog open={tableDataEditing} onOpenChange={setTableDataEditing}>
                <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>
                            {currentTableIndex !== null ? 'Edit Table' : 'Add New Table'}
                        </DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="tableCaption">Table Caption</Label>
                            <Input
                                id="tableCaption"
                                value={tableData.caption}
                                onChange={(e) =>
                                    setTableData({
                                        ...tableData,
                                        caption: e.target.value,
                                    })
                                }
                            />
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center">
                                <Label>Table Data</Label>
                                <div className="flex space-x-2">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={handleTableHeaderAdd}
                                    >
                                        Add Column
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={addTableRow}
                                    >
                                        Add Row
                                    </Button>
                                    <div className="relative">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            className="relative"
                                        >
                                            <Upload size={14} className="mr-1" />
                                            Import Excel
                                            <Input
                                                type="file"
                                                accept=".xlsx,.xls,.csv"
                                                onChange={handleExcelImport}
                                                className="absolute inset-0 opacity-0 cursor-pointer"
                                            />
                                        </Button>
                                    </div>
                                </div>
                            </div>

                            <div className="border rounded overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead>
                                        <tr>
                                            <th className="w-10 px-2 py-2 bg-gray-50"></th>
                                            {tableData.headers.map((header, index) => (
                                                <th key={index} className="px-2 py-2 bg-gray-50">
                                                    <div className="flex space-x-1 items-center">
                                                        <Input
                                                            value={header}
                                                            onChange={(e) =>
                                                                handleTableHeaderChange(
                                                                    index,
                                                                    e.target.value
                                                                )
                                                            }
                                                            className="h-8 text-xs"
                                                        />
                                                        <Button
                                                            type="button"
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() => handleTableHeaderRemove(index)}
                                                            className="h-6 w-6"
                                                        >
                                                            <X size={12} />
                                                        </Button>
                                                    </div>
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {tableData.rows.map((row, rowIndex) => (
                                            <tr key={rowIndex}>
                                                <td className="px-2 py-2">
                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() => removeTableRow(rowIndex)}
                                                        className="h-6 w-6"
                                                    >
                                                        <X size={12} />
                                                    </Button>
                                                </td>
                                                {tableData.headers.map((_, colIndex) => (
                                                    <td key={colIndex} className="px-2 py-2">
                                                        <Input
                                                            value={row[colIndex] || ''}
                                                            onChange={(e) =>
                                                                handleTableRowChange(
                                                                    rowIndex,
                                                                    colIndex,
                                                                    e.target.value
                                                                )
                                                            }
                                                            className="h-8 text-xs"
                                                        />
                                                    </td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={() => {
                                setTableDataEditing(false);
                                resetTableEditor();
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="button"
                            onClick={saveTableData}
                        >
                            Save Table
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default TableEditor;