import React from 'react';

export function Spreadsheet() {
    return (
        <div className="w-full h-screen bg-white text-black font-sans overflow-hidden">
            {/* Toolbar */}
            <div className="flex items-center gap-4 px-4 py-2 border-b border-gray-300 bg-gray-100 text-sm">
                <div className="font-bold text-green-700">Sheets</div>
                <div className="flex gap-4 text-gray-600">
                    <span>File</span>
                    <span>Edit</span>
                    <span>View</span>
                    <span>Insert</span>
                    <span>Format</span>
                    <span>Data</span>
                    <span>Tools</span>
                    <span>Extensions</span>
                    <span>Help</span>
                </div>
            </div>

            {/* Formula Bar */}
            <div className="flex items-center gap-2 px-4 py-1 border-b border-gray-300 bg-white">
                <div className="w-8 text-center text-gray-500 bg-gray-100 border-r border-gray-300">fx</div>
                <div className="flex-1 h-6 bg-white border border-transparent hover:border-gray-300 px-2 text-sm flex items-center">
                    =SUM(B2:B14)
                </div>
            </div>

            {/* Grid */}
            <div className="overflow-auto h-full pb-20">
                <table className="w-full border-collapse text-xs">
                    <thead>
                        <tr className="bg-gray-100">
                            <th className="w-10 border border-gray-300 p-1"></th>
                            {['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'].map(col => (
                                <th key={col} className="w-24 border border-gray-300 p-1 font-normal text-gray-600">{col}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {Array.from({ length: 30 }).map((_, rowIdx) => (
                            <tr key={rowIdx}>
                                <td className="bg-gray-100 border border-gray-300 text-center text-gray-500">{rowIdx + 1}</td>
                                {Array.from({ length: 10 }).map((_, colIdx) => (
                                    <td key={colIdx} className="border border-gray-200 p-1 h-6 outline-none focus:border-blue-500 focus:border-2">
                                        {rowIdx === 0 && colIdx === 0 ? "Q3 Financials" : ""}
                                        {rowIdx === 2 && colIdx === 0 ? "Revenue" : ""}
                                        {rowIdx === 2 && colIdx === 1 ? "$1,204,500" : ""}
                                        {rowIdx === 3 && colIdx === 0 ? "Expenses" : ""}
                                        {rowIdx === 3 && colIdx === 1 ? "$845,200" : ""}
                                        {rowIdx === 4 && colIdx === 0 ? "Net Profit" : ""}
                                        {rowIdx === 4 && colIdx === 1 ? "$359,300" : ""}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
