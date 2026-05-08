


import React, { useState, useRef, useEffect } from 'react';

const ProductFilters = () => {
  const [filters, setFilters] = useState({
    transaction: '',
    location: '',
    category: '',
  });

  const [openDropdown, setOpenDropdown] = useState(null);

  const dropdownRefs = {
    transaction: useRef(null),
    location: useRef(null),
    category: useRef(null),
  };

  // Options
  const options = {
    transaction: [
      { value: 'buy', label: 'Buy' },
      { value: 'invest', label: 'Invest' },
      { value: 'lease', label: 'Lease' },
      { value: 'pre-launch', label: 'Pre-Launch' },
    ],
    location: [
      { value: 'ghaziabad', label: 'Ghaziabad' },
      { value: 'greater-noida', label: 'Greater Noida' },
      { value: 'noida', label: 'Noida' },
    ],
    category: [
      { value: 'commercial', label: 'Commercial' },
      { value: 'office-space', label: 'Office Space' },
      { value: 'plotted-development', label: 'Plotted Development' },
      { value: 'ready-to-move', label: 'Ready to Move' },
      { value: 'residential', label: 'Residential' },
      { value: 'retail', label: 'Retail' },
      { value: 'under-construction', label: 'Under Construction' },
    ],
  };

  const getSelectedLabel = (type) => {
    const selectedValue = filters[type];
    if (!selectedValue) return '';
    const opt = options[type].find((o) => o.value === selectedValue);
    return opt ? opt.label : '';
  };

  const handleSelect = (type, value) => {
    setFilters((prev) => ({ ...prev, [type]: value }));
    setOpenDropdown(null);
  };

  const handleRemove = (type, e) => {
    e.stopPropagation();
    setFilters((prev) => ({ ...prev, [type]: '' }));
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        openDropdown &&
        dropdownRefs[openDropdown] &&
        !dropdownRefs[openDropdown].current.contains(event.target)
      ) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [openDropdown]);

  const FilterComponent = ({ type, title }) => {
    const selectedLabel = getSelectedLabel(type);
    const isOpen = openDropdown === type;

    return (
      <div
        className={`relative w-full ${isOpen ? 'z-50' : 'z-10'}`}
        ref={dropdownRefs[type]}
      >
        {/* Input Box */}
        <div
          className="flex items-center justify-between w-full h-11 px-4 border border-gray-300 rounded-md cursor-pointer bg-white text-gray-800 text-xs uppercase hover:border-gray-400"
          onClick={() => setOpenDropdown(isOpen ? null : type)}
        >
          {/* Left Title */}
          <span className="font-semibold text-gray-500">
            {title}
          </span>

          {/* Right Selected Value with Hover Cross */}
          <div className="flex items-center gap-2">
            {selectedLabel && (
              <div
                onClick={(e) => handleRemove(type, e)}
                className="relative group flex items-center cursor-pointer"
              >
                {/* Cross Icon (hover pe show) */}
                <span className="absolute left-0 opacity-0 group-hover:opacity-100 transition-all duration-200 text-[10px]">
                  ✕
                </span>

                {/* Text */}
                <span className="pl-0 group-hover:pl-3 transition-all duration-200 text-gray-800 font-semibold normal-case">
                  {selectedLabel}
                </span>
              </div>
            )}

            {/* Arrow */}
            <svg
              className={`w-3 h-3 transition-transform ${
                isOpen ? 'rotate-180' : ''
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        {/* Dropdown (Always Down) */}
        {isOpen && (
          <div
            className="absolute left-0 top-full mt-1 w-full bg-white border border-gray-200 rounded-md shadow-lg"
            style={{ zIndex: 9999 }}
          >
            <ul className="max-h-60 overflow-y-auto py-1">
              {options[type].map((opt) => (
                <li key={opt.value}>
                  <button
                    onClick={() => handleSelect(type, opt.value)}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                      filters[type] === opt.value
                        ? 'bg-gray-50 font-semibold'
                        : ''
                    }`}
                  >
                    {opt.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="relative w-full max-w-7xl mx-auto mt-10 mb-5 px-4 z-20">
      <div className="rounded-xl shadow-lg bg-white border border-gray-100 overflow-visible">
        <div className="p-6 md:p-8">
          <form className="flex flex-wrap items-end gap-3">
            <div className="flex-1 min-w-[150px]">
              <FilterComponent type="transaction" title="Transaction Type" />
            </div>

            <div className="flex-1 min-w-[150px]">
              <FilterComponent type="location" title="Select Location" />
            </div>

            <div className="flex-1 min-w-[150px]">
              <FilterComponent type="category" title="Property Category" />
            </div>

            <button
              type="submit"
              className="px-8 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-semibold uppercase text-sm rounded-md shadow-md"
            >
              Filter
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProductFilters;