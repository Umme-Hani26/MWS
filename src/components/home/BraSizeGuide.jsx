const sizeData = {
  BC: [
    ["32", "B", "27–28", "34"],
    ["34", "B", "29–30", "36"],
    ["36", "B", "31–32", "38"],
    ["38", "B", "33–34", "40"],
    ["40", "B", "35–36", "42"],
    ["42", "B", "37–38", "44"],
    ["44", "B", "39–40", "46"],
    ["32", "C", "27–28", "35"],
    ["34", "C", "29–30", "37"],
    ["36", "C", "31–32", "39"],
    ["38", "C", "33–34", "41"],
    ["40", "C", "35–36", "43"],
    ["42", "C", "37–38", "45"],
    ["44", "C", "39–40", "47"],
  ],

  DE: [
    ["32", "D", "27–28", "36"],
    ["34", "D", "29–30", "38"],
    ["36", "D", "31–32", "40"],
    ["38", "D", "33–34", "42"],
    ["40", "D", "35–36", "44"],
    ["42", "D", "37–38", "46"],
    ["44", "D", "39–40", "48"],
    ["46", "D", "41–42", "50"],
    ["48", "D", "43–44", "52"],
    ["50", "D", "45–46", "54"],
    ["52", "D", "47–48", "56"],
    ["32", "E", "27–28", "37"],
    ["34", "E", "29–30", "39"],
    ["36", "E", "31–32", "41"],
    ["38", "E", "33–34", "43"],
    ["40", "E", "35–36", "45"],
    ["42", "E", "37–38", "47"],
    ["44", "E", "39–40", "49"],
    ["46", "E", "41–42", "51"],
    ["48", "E", "43–44", "53"],
  ],
};

const SizeTable = ({ title, data, rowCount }) => (
  <div className="flex flex-col min-w-0">
    <h3 className="text-sm font-semibold text-[#013F8C] mb-2">{title}</h3>

    <div className="overflow-x-auto rounded-md border border-gray-200 flex-1">
      <table className="w-full h-full table-fixed text-center text-[10px] md:text-xs">
        <colgroup>
          <col className="w-[23%]" />
          <col className="w-[13%]" />
          <col className="w-[32%]" />
          <col className="w-[32%]" />
        </colgroup>

        <thead className="bg-[#013F8C] text-white">
          <tr>
            <th className="px-1.5 py-1.5 font-semibold">Bra Size</th>
            <th className="px-1.5 py-1.5 font-semibold">Cup</th>
            <th className="px-1.5 py-1.5 font-semibold">Underbust</th>
            <th className="px-1.5 py-1.5 font-semibold">Overbust</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item, index) => (
            <tr
              key={index}
              className={`border-t border-gray-100 ${
                index % 2 === 0 ? "bg-white" : "bg-gray-50"
              }`}
            >
              {item.map((value, i) => (
                <td
                  key={i}
                  className="px-1.5 py-1 text-gray-700 text-center whitespace-nowrap"
                >
                  {value}
                  {(i === 2 || i === 3) && (
                    <span className="text-[9px] text-gray-400">"</span>
                  )}
                </td>
              ))}
            </tr>
          ))}

          {Array.from({ length: rowCount - data.length }).map((_, index) => (
            <tr key={`empty-${index}`} className="border-t border-gray-100">
              <td colSpan={4} className="px-1.5 py-1">
                &nbsp;
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const BraSizeGuide = () => {
  return (
    <section id="bra-size-guide" className="bg-white py-5 md:py-7">
      <div className="max-w-7xl mx-auto px-4">
        {/* How to Measure */}
        <div className="mb-5">
          <h2 className="text-2xl md:text-3xl font-semibold text-[#013F8C] mb-8">
            How to Measure
          </h2>

          <div className="grid grid-cols-2 gap-2">
            <div className="border border-gray-200 rounded-md p-2.5">
              <h3 className="font-semibold text-[18px] text-[#013F8C] mb-1">
                A — Overbust
              </h3>
              <p className="text-[13px] text-gray-600 leading-5">
                Measure around the fullest part of your bust. Keep the measuring
                tape straight and comfortable.
              </p>
            </div>

            <div className="border border-gray-200 rounded-md p-2.5">
              <h3 className="font-semibold text-[18px] text-[#013F8C] mb-1">
                B — Underbust
              </h3>
              <p className="text-[13px] text-gray-600 leading-5">
                Measure around your ribcage, just below your bust. Keep the tape
                snug but not too tight.
              </p>
            </div>
          </div>
        </div>

        {/* Bra Size Chart */}
        <div>
          <h2 className="text-lg font-semibold text-[#013F8C] mb-3">
            Bra Size Chart
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
            <SizeTable title="B & C Cup" data={sizeData.BC} rowCount={20} />

            <SizeTable title="D & E Cup" data={sizeData.DE} rowCount={20} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BraSizeGuide;
