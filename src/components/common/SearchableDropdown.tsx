import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Search, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface DropdownOption {
  value: string;
  label: string;
}

interface SearchableDropdownProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: DropdownOption[];
  placeholder?: string;
  searchPlaceholder?: string;
  error?: boolean;
  className?: string;
}

export const SearchableDropdown: React.FC<SearchableDropdownProps> = ({
  id,
  value,
  onChange,
  options,
  placeholder = 'Select options',
  searchPlaceholder = 'Search input',
  error = false,
  className,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === value),
    [options, value]
  );

  const filteredOptions = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return options;
    return options.filter((opt) => opt.label.toLowerCase().includes(trimmed));
  }, [options, query]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      const timer = setTimeout(() => searchInputRef.current?.focus(), 20);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className={cn('relative w-full', className)}>
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-invalid={error}
        onClick={() => setIsOpen((prev) => !prev)}
        className={cn(
          'w-full flex items-center justify-between px-3.5 py-2.5 text-sm bg-slate-50 border rounded-[5px] transition-all text-left cursor-pointer',
          'focus:bg-white focus:outline-none focus:ring-2 focus:ring-cygnusa-sky/40 focus:border-cygnusa-sky',
          isOpen && 'bg-white ring-2 ring-cygnusa-sky/40 border-cygnusa-sky',
          error ? 'border-cygnusa-error' : 'border-cygnusa-border'
        )}
      >
        <span
          className={cn(
            'truncate',
            selectedOption ? 'text-cygnusa-void font-medium' : 'text-slate-400'
          )}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={cn(
            'w-4 h-4 text-slate-500 shrink-0 ml-2 transition-transform duration-200',
            isOpen && 'rotate-180 text-cygnusa-sky'
          )}
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          className="absolute z-50 mt-2 w-full rounded-xl bg-white border border-cygnusa-border shadow-xl p-2.5 space-y-2 animate-in fade-in-0 zoom-in-95 duration-150"
        >
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full pl-9 pr-3 py-2 text-sm bg-slate-100 text-cygnusa-void placeholder:text-slate-400 rounded-lg border border-transparent focus:bg-white focus:border-cygnusa-sky/40 focus:outline-none transition-colors"
            />
          </div>

          {/* Options List */}
          <div className="max-h-56 overflow-y-auto pr-1 space-y-1">
            {filteredOptions.length === 0 ? (
              <div className="py-4 text-center text-xs text-cygnusa-mist">
                No matching options
              </div>
            ) : (
              filteredOptions.map((option) => {
                const isSelected = option.value === value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelect(option.value)}
                    className={cn(
                      'w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-lg text-sm text-left transition-colors cursor-pointer',
                      isSelected
                        ? 'bg-cygnusa-ether text-cygnusa-cosmic font-semibold'
                        : 'text-cygnusa-void hover:bg-slate-100'
                    )}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={cn(
                          'w-3 h-3 rounded-full shrink-0 transition-colors',
                          isSelected ? 'bg-cygnusa-sky' : 'bg-slate-200'
                        )}
                      />
                      <span className="truncate">{option.label}</span>
                    </span>
                    {isSelected && (
                      <Check className="w-4 h-4 text-cygnusa-sky shrink-0" />
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};
