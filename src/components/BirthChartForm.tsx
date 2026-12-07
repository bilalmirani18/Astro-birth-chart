import { AlertCircle, ChevronDown, Clock, MapPin, Search } from 'lucide-react';
import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  COUNTRIES_LIST,
  COUNTRY_DEFAULT_COORDS,
  CityRecord,
  TIMEZONES_LIST,
  WORLD_CITIES,
} from '../data/cities';
import { BirthInput, HouseSystem, ZodiacSystem } from '../engine/astrology';

interface BirthChartFormProps {
  initialValues?: Partial<BirthInput>;
  compact?: boolean;
  idPrefix?: string;
  hideSampleButton?: boolean;
  submitLabel?: string;
  onSubmit: (data: BirthInput) => void;
}

export function BirthChartForm({
  initialValues,
  compact = false,
  idPrefix,
  hideSampleButton = false,
  submitLabel = 'Calculate My Birth Chart',
  onSubmit,
}: BirthChartFormProps) {
  const formPrefix = idPrefix ?? (compact ? 'home' : 'calc');
  const todayIso = useMemo(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }, []);

  const [name, setName] = useState(initialValues?.name ?? '');
  const [birthDate, setBirthDate] = useState(initialValues?.birthDate ?? '');
  const [birthTime, setBirthTime] = useState(initialValues?.birthTime ?? '');
  const [unknownTime, setUnknownTime] = useState(initialValues?.unknownTime ?? false);

  const [cityQuery, setCityQuery] = useState(
    initialValues?.city && initialValues?.country
      ? `${initialValues.city}, ${initialValues.country}`
      : initialValues?.city ?? ''
  );
  const [city, setCity] = useState(initialValues?.city ?? '');
  const [country, setCountry] = useState(initialValues?.country ?? '');
  const [timezone, setTimezone] = useState(initialValues?.timezone ?? '');
  const [lat, setLat] = useState<string>(
    initialValues?.lat !== undefined ? String(initialValues.lat) : ''
  );
  const [lng, setLng] = useState<string>(
    initialValues?.lng !== undefined ? String(initialValues.lng) : ''
  );

  const [zodiacSystem, setZodiacSystem] = useState<ZodiacSystem>(
    initialValues?.zodiacSystem ?? 'tropical'
  );
  const [houseSystem, setHouseSystem] = useState<HouseSystem>(
    initialValues?.houseSystem ?? 'placidus'
  );
  const [showAdvancedLocation, setShowAdvancedLocation] = useState(false);

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState(0);
  const [errors, setErrors] = useState<string[]>([]);

  const autocompleteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (autocompleteRef.current && !autocompleteRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const cityMatches = useMemo(() => {
    const q = cityQuery.trim().toLowerCase();
    if (!q) {
      return WORLD_CITIES.filter((c) =>
        ['Karachi', 'Lahore', 'London', 'New York', 'Dubai', 'Toronto', 'Mumbai', 'Sydney'].includes(
          c.city
        )
      ).slice(0, 8);
    }
    return WORLD_CITIES.filter(
      (c) =>
        c.city.toLowerCase().includes(q) ||
        c.country.toLowerCase().includes(q) ||
        `${c.city}, ${c.country}`.toLowerCase().includes(q)
    ).slice(0, 10);
  }, [cityQuery]);

  const selectCityRecord = (record: CityRecord) => {
    setCity(record.city);
    setCountry(record.country);
    setCityQuery(`${record.city}, ${record.country}`);
    setTimezone(record.timezone);
    setLat(String(record.lat));
    setLng(String(record.lng));
    setDropdownOpen(false);
    setErrors([]);
  };

  const handleCountryChange = (selectedCountry: string) => {
    setCountry(selectedCountry);
    const fallback = COUNTRY_DEFAULT_COORDS[selectedCountry];
    if (fallback) {
      if (!timezone) setTimezone(fallback.timezone);
      if (!lat) setLat(String(fallback.lat));
      if (!lng) setLng(String(fallback.lng));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors: string[] = [];

    if (!birthDate) {
      validationErrors.push('Please enter your date of birth.');
    } else {
      const [y, m, d] = birthDate.split('-').map(Number);
      const parsed = new Date(Date.UTC(y, m - 1, d));
      if (
        Number.isNaN(parsed.getTime()) ||
        y < 1800 ||
        parsed.getUTCFullYear() !== y ||
        parsed.getUTCMonth() + 1 !== m ||
        parsed.getUTCDate() !== d
      ) {
        validationErrors.push('Please enter a valid calendar date between 1800 and today.');
      } else if (birthDate > todayIso) {
        validationErrors.push('Date of birth cannot be in the future.');
      }
    }

    if (!unknownTime) {
      if (!birthTime || !/^\d{2}:\d{2}$/.test(birthTime)) {
        validationErrors.push(
          'Please enter a valid birth time (HH:MM) or select "I don’t know my birth time".'
        );
      } else {
        const [hh, mm] = birthTime.split(':').map(Number);
        if (hh < 0 || hh > 23 || mm < 0 || mm > 59) {
          validationErrors.push('Birth time must be between 00:00 and 23:59.');
        }
      }
    }

    const effectiveCity = city.trim() || cityQuery.split(',')[0].trim();
    if (!effectiveCity) {
      validationErrors.push('Please enter or select your birth city.');
    }

    if (!country) {
      validationErrors.push('Please select your birth country.');
    }

    let resolvedTz = timezone;
    let resolvedLat = Number(lat);
    let resolvedLng = Number(lng);

    if (!resolvedTz && country && COUNTRY_DEFAULT_COORDS[country]) {
      resolvedTz = COUNTRY_DEFAULT_COORDS[country].timezone;
    }
    if ((lat === '' || Number.isNaN(resolvedLat)) && country && COUNTRY_DEFAULT_COORDS[country]) {
      resolvedLat = COUNTRY_DEFAULT_COORDS[country].lat;
    }
    if ((lng === '' || Number.isNaN(resolvedLng)) && country && COUNTRY_DEFAULT_COORDS[country]) {
      resolvedLng = COUNTRY_DEFAULT_COORDS[country].lng;
    }

    if (!resolvedTz) {
      validationErrors.push('Please select the birth location timezone.');
    }

    if (Number.isNaN(resolvedLat) || resolvedLat < -90 || resolvedLat > 90) {
      validationErrors.push('Latitude must be between -90° and +90°.');
    }
    if (Number.isNaN(resolvedLng) || resolvedLng < -180 || resolvedLng > 180) {
      validationErrors.push('Longitude must be between -180° and +180°.');
    }

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors([]);
    onSubmit({
      name: name.trim() || undefined,
      birthDate,
      birthTime: unknownTime ? '12:00' : birthTime,
      unknownTime,
      city: effectiveCity,
      country,
      lat: resolvedLat,
      lng: resolvedLng,
      timezone: resolvedTz,
      zodiacSystem,
      houseSystem,
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {errors.length > 0 && (
        <div
          role="alert"
          className="rounded-xl border border-rose-400/40 bg-rose-950/40 p-4 text-sm text-rose-100 space-y-1.5"
        >
          <div className="flex items-center gap-2 font-semibold text-rose-200">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>Please review your birth details</span>
          </div>
          <ul className="list-disc pl-5 space-y-0.5 text-rose-100/90">
            {errors.map((err, i) => (
              <li key={i}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Name + Date of Birth */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`name-${formPrefix}`} className="block text-xs font-medium text-[#A5ADC4] mb-1.5">
            Full Name <span className="text-[#A5ADC4]/70">(optional)</span>
          </label>
          <input
            id={`name-${formPrefix}`}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Nadia Rahman"
            autoComplete="name"
            className="w-full h-11 px-3.5 rounded-lg bg-[#0B1020] border border-[#B8A5FF]/20 text-sm text-[#F5F3FF] placeholder-[#A5ADC4]/50 focus:border-[#D9B76E] focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label htmlFor={`dob-${formPrefix}`} className="block text-xs font-medium text-[#A5ADC4] mb-1.5">
            Date of Birth <span className="text-[#D9B76E]">*</span>
          </label>
          <input
            id={`dob-${formPrefix}`}
            type="date"
            required
            min="1800-01-01"
            max={todayIso}
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            className="w-full h-11 px-3.5 rounded-lg bg-[#0B1020] border border-[#B8A5FF]/20 text-sm text-[#F5F3FF] focus:border-[#D9B76E] focus:outline-none transition-colors [color-scheme:dark]"
          />
        </div>
      </div>

      {/* Birth Time + Unknown Time Toggle */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
        <div>
          <label htmlFor={`tob-${formPrefix}`} className="block text-xs font-medium text-[#A5ADC4] mb-1.5">
            Birth Time <span className="text-[#A5ADC4]/70">(local time)</span>
          </label>
          <div className="relative">
            <Clock className="w-4 h-4 text-[#A5ADC4] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id={`tob-${formPrefix}`}
              type="time"
              disabled={unknownTime}
              value={unknownTime ? '' : birthTime}
              onChange={(e) => setBirthTime(e.target.value)}
              className="w-full h-11 pl-10 pr-3.5 rounded-lg bg-[#0B1020] border border-[#B8A5FF]/20 text-sm text-[#F5F3FF] disabled:opacity-45 disabled:cursor-not-allowed focus:border-[#D9B76E] focus:outline-none transition-colors [color-scheme:dark]"
            />
          </div>
        </div>

        <div className="sm:pt-6">
          <label className="inline-flex items-start gap-2.5 cursor-pointer select-none min-h-[44px] py-1">
            <input
              type="checkbox"
              checked={unknownTime}
              onChange={(e) => setUnknownTime(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded border-[#B8A5FF]/35 bg-[#0B1020] accent-[#D9B76E] cursor-pointer"
            />
            <span className="text-sm text-[#F5F3FF]">
              I don’t know my birth time
            </span>
          </label>
        </div>
      </div>

      {unknownTime && (
        <div className="rounded-lg border border-[#D9B76E]/35 bg-[#D9B76E]/10 px-4 py-3 text-xs text-[#F5F3FF]/90 leading-relaxed">
          Without an exact birth time, planetary signs are calculated for 12:00 PM local time,
          while your <strong>Rising Sign (Ascendant)</strong>, <strong>Midheaven</strong>, and{' '}
          <strong>astrological houses</strong> will be marked unavailable because they depend on
          Earth’s daily rotation.
        </div>
      )}

      {/* Birth City Search + Country */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div ref={autocompleteRef} className="relative">
          <label htmlFor={`city-${formPrefix}`} className="block text-xs font-medium text-[#A5ADC4] mb-1.5">
            Birth City <span className="text-[#D9B76E]">*</span>
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-[#A5ADC4] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id={`city-${formPrefix}`}
              type="text"
              value={cityQuery}
              onFocus={() => setDropdownOpen(true)}
              onChange={(e) => {
                setCityQuery(e.target.value);
                setCity(e.target.value.split(',')[0].trim());
                setDropdownOpen(true);
                setHighlightedIdx(0);
              }}
              onKeyDown={(e) => {
                if (!dropdownOpen || cityMatches.length === 0) return;
                if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  setHighlightedIdx((prev) => (prev + 1) % cityMatches.length);
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault();
                  setHighlightedIdx((prev) => (prev - 1 + cityMatches.length) % cityMatches.length);
                } else if (e.key === 'Enter' && dropdownOpen) {
                  e.preventDefault();
                  selectCityRecord(cityMatches[highlightedIdx]);
                } else if (e.key === 'Escape') {
                  setDropdownOpen(false);
                }
              }}
              placeholder="Search e.g. Karachi, Lahore, London, New York"
              autoComplete="off"
              role="combobox"
              aria-expanded={dropdownOpen}
              aria-autocomplete="list"
              className="w-full h-11 pl-10 pr-3.5 rounded-lg bg-[#0B1020] border border-[#B8A5FF]/20 text-sm text-[#F5F3FF] placeholder-[#A5ADC4]/50 focus:border-[#D9B76E] focus:outline-none transition-colors"
            />
          </div>

          {dropdownOpen && cityMatches.length > 0 && (
            <ul
              role="listbox"
              className="absolute z-30 mt-1.5 w-full max-h-60 overflow-y-auto rounded-xl border border-[#B8A5FF]/25 bg-[#101729] shadow-xl py-1"
            >
              {cityMatches.map((item, idx) => (
                <li
                  key={`${item.city}-${item.country}-${item.lat}`}
                  role="option"
                  aria-selected={idx === highlightedIdx}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    selectCityRecord(item);
                  }}
                  onMouseEnter={() => setHighlightedIdx(idx)}
                  className={`px-3.5 py-2.5 text-sm cursor-pointer flex items-center justify-between gap-2 ${
                    idx === highlightedIdx
                      ? 'bg-[#171F35] text-[#D9B76E]'
                      : 'text-[#F5F3FF] hover:bg-[#171F35]/60'
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <MapPin className="w-3.5 h-3.5 shrink-0 text-[#B8A5FF]" />
                    <span className="truncate">
                      {item.city}, {item.country}
                    </span>
                  </span>
                  <span className="font-mono-tabular text-[11px] text-[#A5ADC4] shrink-0">
                    {item.timezone.split('/')[1]?.replace('_', ' ') ?? item.timezone}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <label htmlFor={`country-${formPrefix}`} className="block text-xs font-medium text-[#A5ADC4] mb-1.5">
            Country <span className="text-[#D9B76E]">*</span>
          </label>
          <select
            id={`country-${formPrefix}`}
            value={country}
            onChange={(e) => handleCountryChange(e.target.value)}
            className="w-full h-11 px-3.5 rounded-lg bg-[#0B1020] border border-[#B8A5FF]/20 text-sm text-[#F5F3FF] focus:border-[#D9B76E] focus:outline-none transition-colors"
          >
            <option value="">Select country…</option>
            {COUNTRIES_LIST.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Timezone + Advanced Coordinates */}
      {!compact && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="tz-select" className="block text-xs font-medium text-[#A5ADC4] mb-1.5">
                Birth Time Zone <span className="text-[#D9B76E]">*</span>
              </label>
              <select
                id="tz-select"
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className="w-full h-11 px-3 rounded-lg bg-[#0B1020] border border-[#B8A5FF]/20 text-sm text-[#F5F3FF] focus:border-[#D9B76E] focus:outline-none transition-colors"
              >
                <option value="">Select timezone…</option>
                {TIMEZONES_LIST.map((tz) => (
                  <option key={tz} value={tz}>
                    {tz}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="zodiac-system" className="block text-xs font-medium text-[#A5ADC4] mb-1.5">
                Zodiac System
              </label>
              <select
                id="zodiac-system"
                value={zodiacSystem}
                onChange={(e) => setZodiacSystem(e.target.value as ZodiacSystem)}
                className="w-full h-11 px-3 rounded-lg bg-[#0B1020] border border-[#B8A5FF]/20 text-sm text-[#F5F3FF] focus:border-[#D9B76E] focus:outline-none transition-colors"
              >
                <option value="tropical">Tropical (Western Default)</option>
                <option value="sidereal">Sidereal (Lahiri Ayanamsa)</option>
              </select>
            </div>

            <div>
              <label htmlFor="house-system" className="block text-xs font-medium text-[#A5ADC4] mb-1.5">
                House System
              </label>
              <select
                id="house-system"
                value={houseSystem}
                onChange={(e) => setHouseSystem(e.target.value as HouseSystem)}
                className="w-full h-11 px-3 rounded-lg bg-[#0B1020] border border-[#B8A5FF]/20 text-sm text-[#F5F3FF] focus:border-[#D9B76E] focus:outline-none transition-colors"
              >
                <option value="placidus">Placidus (Default)</option>
                <option value="whole-sign">Whole Sign</option>
                <option value="equal">Equal House</option>
              </select>
            </div>
          </div>

          <div>
            <button
              type="button"
              onClick={() => setShowAdvancedLocation((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B8A5FF] hover:text-[#D9B76E] transition-colors"
            >
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${
                  showAdvancedLocation ? 'rotate-180' : ''
                }`}
              />
              <span>
                {showAdvancedLocation
                  ? 'Hide geographic coordinates'
                  : 'Adjust exact latitude & longitude (optional)'}
              </span>
            </button>

            {showAdvancedLocation && (
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl border border-[#B8A5FF]/15 bg-[#0B1020]/70">
                <div>
                  <label htmlFor="birth-lat" className="block text-xs font-medium text-[#A5ADC4] mb-1.5">
                    Latitude (-90° to +90°)
                  </label>
                  <input
                    id="birth-lat"
                    type="number"
                    step="0.0001"
                    min="-90"
                    max="90"
                    value={lat}
                    onChange={(e) => setLat(e.target.value)}
                    placeholder="e.g. 24.8607"
                    className="w-full h-10 px-3 rounded-lg bg-[#101729] border border-[#B8A5FF]/20 text-sm font-mono-tabular text-[#F5F3FF] focus:border-[#D9B76E] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="birth-lng" className="block text-xs font-medium text-[#A5ADC4] mb-1.5">
                    Longitude (-180° to +180°)
                  </label>
                  <input
                    id="birth-lng"
                    type="number"
                    step="0.0001"
                    min="-180"
                    max="180"
                    value={lng}
                    onChange={(e) => setLng(e.target.value)}
                    placeholder="e.g. 67.0011"
                    className="w-full h-10 px-3 rounded-lg bg-[#101729] border border-[#B8A5FF]/20 text-sm font-mono-tabular text-[#F5F3FF] focus:border-[#D9B76E] focus:outline-none"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Selected Location Summary Note */}
      {timezone && lat && lng && (
        <div className="text-xs text-[#A5ADC4] flex flex-wrap items-center gap-x-2 gap-y-1">
          <span>Resolved coordinates:</span>
          <span className="font-mono-tabular text-[#F5F3FF]">
            {Number(lat).toFixed(4)}°, {Number(lng).toFixed(4)}°
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-tabular text-[#B8A5FF]">{timezone}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="w-full sm:w-auto px-6 py-3 rounded-lg bg-[#D9B76E] text-[#0B1020] font-semibold text-sm hover:bg-[#e5c784] transition-colors cursor-pointer"
        >
          {submitLabel}
        </button>

        {!hideSampleButton && (
          <button
            type="button"
            onClick={() =>
              onSubmit({
                name: 'Sample Chart',
                birthDate: '1995-08-14',
                birthTime: '09:42',
                unknownTime: false,
                city: 'London',
                country: 'United Kingdom',
                lat: 51.5074,
                lng: -0.1278,
                timezone: 'Europe/London',
                zodiacSystem,
                houseSystem,
              })
            }
            className="w-full sm:w-auto px-5 py-3 rounded-lg border border-[#B8A5FF]/25 bg-[#101729] text-[#F5F3FF] font-medium text-sm hover:border-[#D9B76E] hover:text-[#D9B76E] transition-colors cursor-pointer"
          >
            Preview Sample Chart
          </button>
        )}
      </div>
    </form>
  );
}
