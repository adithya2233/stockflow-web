import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { warehouseOptions,monthOptions } from "@/data/mock/stock-summary";

function StockSummaryFilters() {
  return (
    <div className="flex flex-wrap items-center justify-end gap-3">
      <Select items={warehouseOptions} defaultValue="all">
        <SelectTrigger className="w-full sm:min-w-60 sm:w-auto">
          <SelectValue placeholder="Select a warehouse" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Warehouse</SelectLabel>
            {warehouseOptions.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>

      <Select items={monthOptions} defaultValue="all">
        <SelectTrigger className="w-full sm:min-w-60 sm:w-auto">
          <SelectValue placeholder="Select a month" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Months</SelectLabel>
            {monthOptions.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}

export default StockSummaryFilters;
