import React from "react";

const SizeChart = () => {
  return (
    <div className="pt-20 min-h-screen max-w-4xl mx-auto px-6 text-reaper-bone">
      <h1 className="text-4xl font-serif font-bold text-reaper-gold mb-6">
        Size Chart
      </h1>

      <p className="text-reaper-bone/70 mb-8">
        Find your perfect fit. All measurements are in centimeters (CM).
      </p>

      <div className="overflow-x-auto">
        <table className="w-full border border-reaper-bone/20 text-left">
          <thead className="bg-reaper-black text-reaper-gold">
            <tr>
              <th className="p-3 border border-reaper-bone/20">Size</th>
              <th className="p-3 border border-reaper-bone/20">Chest</th>
              <th className="p-3 border border-reaper-bone/20">Length</th>
              <th className="p-3 border border-reaper-bone/20">Sleeve</th>
            </tr>
          </thead>
          <tbody className="text-reaper-bone/80">
            {[
              ["S", "90–95", "65", "60"],
              ["M", "96–100", "67", "61"],
              ["L", "101–106", "69", "62"],
              ["XL", "107–112", "71", "63"],
              ["2XL", "113–118", "73", "64"],
            ].map((row) => (
              <tr key={row[0]} className="border border-reaper-bone/20">
                {row.map((cell) => (
                  <td key={cell} className="p-3 border border-reaper-bone/20">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SizeChart;
