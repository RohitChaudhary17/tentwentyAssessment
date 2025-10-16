export default function Table({ 
  headers = [], 
  children, 
  className = '' 
}) {
  return (
    <div className="overflow-hidden bg-white rounded-lg shadow-soft">
      <div className="overflow-x-auto">
        <table className={`w-full ${className}`}>
          <thead className="bg-secondary-50">
            <tr>
              {headers.map((header, index) => (
                <th
                  key={index}
                  className="px-4 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-secondary-200">
            {children}
          </tbody>
        </table>
      </div>
    </div>
  );
}


export function TableRow({ children, className = '' }) {
  return (
    <tr className={`hover:bg-secondary-50 transition-colors ${className}`}>
      {children}
    </tr>
  );
}


export function TableCell({ children, className = '' }) {
  return (
    <td className={`px-4 py-3 text-sm text-secondary-900 ${className}`}>
      {children}
    </td>
  );
}
