import React from 'react';

export default function Report({ report }) {
  const cleanDate = (iso) => iso ? iso.split('T')[0] : '';

  return (
    <div className="bg-white p-6 rounded-lg shadow border border-slate-200" id="printableReportSection">
      <div className="flex justify-between items-center mb-4 no-print">
        <h2 className="text-2xl font-bold text-slate-800">Report for Swiftwheels</h2>
        <button onClick={() => window.print()} className="bg-sky-600 hover:bg-sky-700 text-white font-bold px-4 py-2 rounded text-sm transition">
          Print Report Document
        </button>
      </div>
      <p className="text-sm text-slate-500 mb-4">Report Generated: <strong className="text-slate-700">{report.generatedAt}</strong></p>
      
      <div className="overflow-x-auto rounded border border-slate-200">
        <table className="min-w-full divide-y divide-slate-200 text-xs">
          <thead className="bg-slate-100 font-bold text-slate-600">
            <tr>
              <th className="px-2 py-3 border">Cust Name</th>
              <th className="px-2 py-3 border">National ID</th>
              <th className="px-2 py-3 border">Phone</th>
              <th className="px-2 py-3 border">Plate No</th>
              <th className="px-2 py-3 border">Brand</th>
              <th className="px-2 py-3 border">Model</th>
              <th className="px-2 py-3 border">Year</th>
              <th className="px-2 py-3 border">Type</th>
              <th className="px-2 py-3 border">Res Date</th>
              <th className="px-2 py-3 border">Start Date</th>
              <th className="px-2 py-3 border">End Date</th>
              <th className="px-2 py-3 border">Res Status</th>
              <th className="px-2 py-3 border">Return Date</th>
              <th className="px-2 py-3 border">Fee</th>
              <th className="px-2 py-3 border">Rental Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white text-slate-700">
            {report.data.map((row, idx) => (
              <tr key={idx} className="hover:bg-slate-50">
                <td className="p-2 border">{row.customer_fullname}</td>
                <td className="p-2 border">{row.customer_national_id}</td>
                <td className="p-2 border">{row.customer_phonenumber}</td>
                <td className="p-2 border">{row.vehicle_plate_number}</td>
                <td className="p-2 border">{row.vehicle_brand}</td>
                <td className="p-2 border">{row.vehicle_model}</td>
                <td className="p-2 border">{row.vehicle_year}</td>
                <td className="p-2 border">{row.vehicle_type}</td>
                <td className="p-2 border whitespace-nowrap">{cleanDate(row.reservation_date)}</td>
                <td className="p-2 border whitespace-nowrap">{cleanDate(row.rental_start_date)}</td>
                <td className="p-2 border whitespace-nowrap">{cleanDate(row.rental_end_date)}</td>
                <td className="p-2 border">{row.reservation_status}</td>
                <td className="p-2 border whitespace-nowrap">{cleanDate(row.return_date)}</td>
                <td className="p-2 border text-emerald-600 font-semibold">${row.rental_fee}</td>
                <td className="p-2 border">{row.rental_status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
