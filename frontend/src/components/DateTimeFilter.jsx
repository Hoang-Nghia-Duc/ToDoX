import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import { options } from "@/lib/data"
import React, { useState, useEffect } from 'react'

const DateTimeFilter = ({ dateQuery, setDateQuery }) => {
  const [displayLabel, setDisplayLabel] = useState("")

  // Cập nhật display label khi dateQuery thay đổi
  useEffect(() => {
    const selectedItem = options.find(item => item.value === dateQuery)
    setDisplayLabel(selectedItem ? selectedItem.label : "")
  }, [dateQuery])

  const handleValueChange = (value) => {
    setDateQuery(value)
  }

  return (
    <Combobox items={options} value={dateQuery} onValueChange={handleValueChange}>
      <ComboboxInput placeholder="Chọn" className="bg-white" value={displayLabel} />
      <ComboboxContent >
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(item) => (
            <ComboboxItem key={item.value} value={item.value}>
              {item.label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

export default DateTimeFilter