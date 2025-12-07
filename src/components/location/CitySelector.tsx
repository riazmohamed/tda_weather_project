import { useState, useRef, useEffect } from 'react';
import { FiChevronDown, FiMapPin } from 'react-icons/fi';
import type { City } from '../../types';
import { PRESET_CITIES } from '../../constants';

interface CitySelectorProps {
  selectedCity: City;
  onCityChange: (city: City) => void;
}

/**
 * Dropdown selector for choosing a city from preset list
 */
export function CitySelector({ selectedCity, onCityChange }: CitySelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function handleSelect(city: City) {
    onCityChange(city);
    setIsOpen(false);
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg
                   hover:bg-white/30 transition-colors text-white font-medium"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <FiMapPin className="w-4 h-4" />
        <span>{selectedCity.name}, {selectedCity.country}</span>
        <FiChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <ul
          role="listbox"
          className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl
                     overflow-hidden z-50 max-h-64 overflow-y-auto"
        >
          {PRESET_CITIES.map((city) => (
            <li key={`${city.name}-${city.country}`}>
              <button
                type="button"
                role="option"
                aria-selected={city.name === selectedCity.name}
                onClick={() => handleSelect(city)}
                className={`w-full px-4 py-3 text-left hover:bg-blue-50 transition-colors
                           flex items-center gap-2 ${
                             city.name === selectedCity.name
                               ? 'bg-blue-100 text-blue-700 font-medium'
                               : 'text-gray-700'
                           }`}
              >
                <FiMapPin className="w-4 h-4 text-gray-400" />
                <span>{city.name}</span>
                <span className="text-gray-400 text-sm ml-auto">{city.country}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
