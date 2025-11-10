'use client'

import React from "react";

interface DropdownProps<T> {
  items: T[];
  getKey: (item: T) => string;
  getLabel: (item: T) => string;
  selectedValue: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function Dropdown<T>({
  items,
  getKey,
  getLabel,
  selectedValue,
  onChange,
  placeholder = "Choose an option..."
}: DropdownProps<T>) {
  return (
    <div>
      <select
        id="generic-dropdown"
        value={selectedValue}
        onChange={(e) => onChange(e.target.value)}
        className="border rounded px-2 py-1"
      >
        <option value="">{placeholder}</option>
        {items.map((item) => {
          const key = getKey(item);
          return (
            <option key={key} value={key}>
              {getLabel(item)}
            </option>
          );
        })}
      </select>
    </div>
  );
}
