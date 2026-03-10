import { useState, useEffect } from "react";
import { Form, useLoaderData } from "react-router-dom";

type Region = {
  id: number;
  name: string;
};

type Regency = Region & {
  province_id: number;
};

type District = Region & {
  regency_id: number;
};

type LoaderData = {
  provinces: Region[];
  regencies: Regency[];
  districts: District[];
};

export async function loader(): Promise<LoaderData> {
  const response = await fetch("/data/indonesia_regions.json");
  return await response.json();
}

const GlobeIcon = ({ className }: { className?: string }) => (
  <div
    className={`flex items-center justify-center rounded-[10px] bg-[#eaf2ff] p-1.5 ${className}`}
  >
    <svg
      className="w-5 h-5 text-[#3b82f6]"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  </div>
);

const MapIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.5}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
    />
  </svg>
);

const BuildingIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.5}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
    />
  </svg>
);

const MapPinIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.5}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
    />
  </svg>
);

const ChevronDownIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

const ResetIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.5}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
    />
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4l16 16" />
  </svg>
);

const ArrowDownLightIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 4v16m0 0l-4-4m4 4l4-4"
    />
  </svg>
);

export default function App() {
  const data = useLoaderData() as LoaderData;

  const [selectedProvinceId, setSelectedProvinceId] = useState<string | null>(
    () => localStorage.getItem("province"),
  );
  const [selectedRegencyId, setSelectedRegencyId] = useState<string | null>(
    () => localStorage.getItem("regency"),
  );
  const [selectedDistrictId, setSelectedDistrictId] = useState<string | null>(
    () => localStorage.getItem("district"),
  );

  useEffect(() => {
    if (selectedProvinceId)
      localStorage.setItem("province", selectedProvinceId);
    else localStorage.removeItem("province");
  }, [selectedProvinceId]);

  useEffect(() => {
    if (selectedRegencyId) localStorage.setItem("regency", selectedRegencyId);
    else localStorage.removeItem("regency");
  }, [selectedRegencyId]);

  useEffect(() => {
    if (selectedDistrictId)
      localStorage.setItem("district", selectedDistrictId);
    else localStorage.removeItem("district");
  }, [selectedDistrictId]);

  const filteredRegencies = data.regencies.filter(
    (r) => r.province_id.toString() === selectedProvinceId,
  );
  const filteredDistricts = data.districts.filter(
    (d) => d.regency_id.toString() === selectedRegencyId,
  );

  const selectedProvince = data.provinces.find(
    (p) => p.id.toString() === selectedProvinceId,
  );
  const selectedRegency = filteredRegencies.find(
    (r) => r.id.toString() === selectedRegencyId,
  );
  const selectedDistrict = filteredDistricts.find(
    (d) => d.id.toString() === selectedDistrictId,
  );

  const handleProvinceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSelectedProvinceId(value || null);
    setSelectedRegencyId(null);
    setSelectedDistrictId(null);
  };

  const handleRegencyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSelectedRegencyId(value || null);
    setSelectedDistrictId(null);
  };

  const handleDistrictChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSelectedDistrictId(value || null);
  };

  const handleReset = () => {
    setSelectedProvinceId(null);
    setSelectedRegencyId(null);
    setSelectedDistrictId(null);
  };

  return (
    <div className="flex flex-col md:flex-row h-screen w-full md:overflow-hidden text-[#1a2536] font-sans">
      {/* Sidebar */}
      <aside className="w-full md:w-[300px] bg-[#F9FBFC] border-b md:border-b-0 md:border-r border-gray-200 flex flex-col shrink-0 relative z-10 md:h-full max-h-[55vh] md:max-h-full">
        {/* Logo */}
        <div className="p-4 md:p-6 flex items-center gap-3 shrink-0">
          <GlobeIcon />
          <h1 className="font-bold text-[#111827] text-base md:text-lg">
            Frontend Assessment
          </h1>
        </div>

        {/* Form Content */}
        <div className="px-4 md:px-6 py-2 md:py-6 flex-1 overflow-y-auto">
          <h2 className="text-[10px] font-bold text-gray-400 mb-4 md:mb-6 tracking-widest uppercase hidden md:block">
            Filter Wilayah
          </h2>

          <Form className="flex flex-col md:flex-col gap-4 md:gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-1 gap-4 md:gap-6">
              {/* Province */}
              <div className="flex flex-col gap-2 md:gap-2.5">
                <label
                  htmlFor="province"
                  className="text-[10px] md:text-[12px] font-bold text-gray-500 uppercase tracking-widest"
                >
                  Provinsi
                </label>
                <div className="relative">
                  <MapIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[16px] md:w-[18px] h-[16px] md:h-[18px] text-gray-400" />
                  <select
                    name="province"
                    id="province"
                    value={selectedProvinceId || ""}
                    onChange={handleProvinceChange}
                    className="w-full pl-9 md:pl-10 pr-8 py-2.5 md:py-3.5 bg-white border border-black rounded-[10px] md:rounded-[15px] text-xs md:text-sm appearance-none outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 hover:border-gray-400 transition-all font-medium text-gray-700 "
                  >
                    <option value="" className="text-gray-400">
                      Pilih Provinsi
                    </option>
                    {data.provinces.map((p) => (
                      <option key={p.id} value={p.id} className="text-gray-800">
                        {p.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDownIcon className="absolute right-3.5 top-1/2 -translate-y-1/2 w-[14px] h-[14px] text-gray-500 pointer-events-none" />
                </div>
              </div>

              {/* Regency */}
              <div className="flex flex-col gap-2 md:gap-2.5">
                <label
                  htmlFor="regency"
                  className="text-[10px] md:text-[12px] font-bold text-gray-500 uppercase tracking-widest"
                >
                  Kota/Kabupaten
                </label>
                <div className="relative">
                  <BuildingIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[16px] md:w-[18px] h-[16px] md:h-[18px] text-gray-400" />
                  <select
                    name="regency"
                    id="regency"
                    value={selectedRegencyId || ""}
                    onChange={handleRegencyChange}
                    disabled={!selectedProvinceId}
                    className="w-full pl-9 md:pl-10 pr-8 py-2.5 md:py-3.5 bg-white border border-black rounded-[10px] md:rounded-[15px] text-xs md:text-sm appearance-none outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 hover:border-gray-400 transition-all font-medium text-gray-700 disabled:bg-gray-50 disabled:text-gray-400 disabled:border-gray-200 disabled:shadow-none disabled:cursor-not-allowed"
                  >
                    <option value="" className="text-gray-400">
                      Pilih Kota/Kabupaten
                    </option>
                    {filteredRegencies.map((r) => (
                      <option key={r.id} value={r.id} className="text-gray-800">
                        {r.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDownIcon className="absolute right-3.5 top-1/2 -translate-y-1/2 w-[14px] h-[14px] text-gray-500 pointer-events-none" />
                </div>
              </div>

              {/* District */}
              <div className="flex flex-col gap-2 md:gap-2.5">
                <label
                  htmlFor="district"
                  className="text-[10px] md:text-[12px] font-bold text-gray-500 uppercase tracking-widest"
                >
                  Kecamatan
                </label>
                <div className="relative">
                  <MapPinIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[16px] md:w-[18px] h-[16px] md:h-[18px] text-gray-400" />
                  <select
                    name="district"
                    id="district"
                    value={selectedDistrictId || ""}
                    onChange={handleDistrictChange}
                    disabled={!selectedRegencyId}
                    className="w-full pl-9 md:pl-10 pr-8 py-2.5 md:py-3.5 bg-white border border-black rounded-[10px] md:rounded-[15px] text-xs md:text-sm appearance-none outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 hover:border-gray-400 transition-all font-medium text-gray-700 disabled:bg-gray-50 disabled:text-gray-400 disabled:border-gray-200 disabled:shadow-none disabled:cursor-not-allowed"
                  >
                    <option value="" className="text-gray-400">
                      Pilih Kecamatan
                    </option>
                    {filteredDistricts.map((d) => (
                      <option key={d.id} value={d.id} className="text-gray-800">
                        {d.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDownIcon className="absolute right-3.5 top-1/2 -translate-y-1/2 w-[14px] h-[14px] text-gray-500 pointer-events-none" />
                </div>
              </div>
            </div>
          </Form>

          <button
            type="button"
            onClick={handleReset}
            className="w-full flex items-center justify-center gap-2 py-3 md:py-4 px-4 mt-6 md:mt-20 border-[1.5px] border-[#3b82f6] hover:text-[#2563eb] hover:bg-blue-50/50 rounded-[10px] md:rounded-[15px] text-[10px] md:text-[11px] font-bold uppercase tracking-widest transition-all shadow-sm"
          >
            <ResetIcon className="w-[14px] h-[14px]" />
            Reset
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#fefeff]">
        {/* Header Breadcrumb */}
        <header className="h-[73px] flex items-center px-8 bg-white border-b border-gray-200 shrink-0">
          <nav aria-label="Breadcrumb" className="w-full">
            <ol className="breadcrumb flex items-center gap-2.5 text-xs font-medium tracking-wide text-gray-400">
              <li>
                <button
                  type="button"
                  onClick={handleReset}
                  className={
                    !selectedProvince
                      ? "text-[#3b82f6]"
                      : "hover:text-gray-600 transition-colors"
                  }
                >
                  Indonesia
                </button>
              </li>
              {selectedProvince && (
                <>
                  <li className="text-gray-300 font-bold">›</li>
                  <li>
                    <span className={!selectedRegency ? "text-[#3b82f6]" : ""}>
                      {selectedProvince.name}
                    </span>
                  </li>
                </>
              )}
              {selectedRegency && (
                <>
                  <li className="text-gray-300 font-bold">›</li>
                  <li>
                    <span className={!selectedDistrict ? "text-[#3b82f6]" : ""}>
                      {selectedRegency.name}
                    </span>
                  </li>
                </>
              )}
              {selectedDistrict && (
                <>
                  <li className="text-gray-300 font-bold">›</li>
                  <li>
                    <span className="text-[#3b82f6]">
                      {selectedDistrict.name}
                    </span>
                  </li>
                </>
              )}
            </ol>
          </nav>
        </header>

        {/* Main View */}
        <main className="flex-1 h-screen bg-[#F9FBFC] justify-center flex flex-col items-center p-10 overflow-y-auto">
          <div className="w-full max-w-3xl flex flex-col items-center">
            {selectedProvince && (
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-bold text-blue-300 tracking-[0.2em] uppercase mb-3.5">
                  Provinsi
                </span>
                <h1 className="text-[4.25rem] font-bold leading-none tracking-tight">
                  {selectedProvince.name}
                </h1>
              </div>
            )}

            {selectedRegency && (
              <>
                <div className="py-15">
                  <ArrowDownLightIcon className="w-8 h-8 text-gray-300" />
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[10px] font-bold text-blue-300 tracking-[0.2em] uppercase mb-3.5">
                    Kota / Kabupaten
                  </span>
                  <h2 className="text-[3rem] font-bold leading-none tracking-tight">
                    {selectedRegency.name}
                  </h2>
                </div>
              </>
            )}

            {selectedDistrict && (
              <>
                <div className="py-15">
                  <ArrowDownLightIcon className="w-8 h-8 text-gray-300" />
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[10px] font-bold text-blue-300 tracking-[0.2em] uppercase mb-3.5">
                    Kecamatan
                  </span>
                  <h2 className="text-[2.25rem] font-bold leading-none tracking-tight">
                    {selectedDistrict.name}
                  </h2>
                </div>
              </>
            )}

            {!selectedProvince && (
              <div className="flex flex-col items-center opacity-60">
                <GlobeIcon className="w-16 h-16 mb-4 p-4! bg-blue-50/50!" />
                <p className="text-4xl font-medium text-gray-500">
                  Silakan pilih wilayah pada menu di sebelah kiri.
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
