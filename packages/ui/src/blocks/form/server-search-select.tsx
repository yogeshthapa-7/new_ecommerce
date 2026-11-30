"use client";

import { FilterParams } from "@lapsi/shared/api/client";
import { useDebounce } from "@lapsi/shared/hooks/use-debounce";
import { AnyType } from "@lapsi/shared/types/any-type";
import { Badge } from "@lapsi/ui/components/badge";
import { Button } from "@lapsi/ui/components/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@lapsi/ui/components/command";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@lapsi/ui/components/dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@lapsi/ui/components/popover";
import { cn } from "@lapsi/ui/lib/utils";
import {
  AlertCircle,
  Check,
  ChevronsUpDown,
  Loader2,
  Plus,
  Search,
} from "lucide-react";
import * as React from "react";

export interface ServerSearchItem {
  id: string | number;
  label: string;
  value: string | number;
  description?: string;
  disabled?: boolean;
  group?: string;
}

export interface ServerSearchSelectProps {
  // Data props
  value?: string | number | string[] | number[];
  onValueChange?: (value: string | number | string[] | number[]) => void;
  placeholder?: string;
  emptyText?: string;
  searchPlaceholder?: string;

  // API props
  endpoint: string;
  apiService: AnyType; // Will accept the API service hook
  searchKey?: string; // Key to search by (e.g., 'name', 'title')
  displayKey?: string; // Key to display (e.g., 'name', 'title')
  valueKey?: string; // Key to use as value (e.g., 'id')
  initialData?: ServerSearchItem[];

  // Edit scenario support
  preselectedItems?: ServerSearchItem[]; // For when you already have item details
  fetchSelectedItems?: boolean; // Whether to fetch item details for selected values

  // UI props
  className?: string;
  disabled?: boolean;
  loading?: boolean;
  error?: string;

  // Search props
  enableSearch?: boolean;
  searchDelay?: number;
  minSearchLength?: number;
  showAdvancedSearch?: boolean;

  // Multiple selection
  multiple?: boolean;
  maxSelections?: number;

  // Callbacks
  onSearch?: (searchTerm: string) => void;
  onSelectItem?: (item: ServerSearchItem) => void;
  onCreateNew?: () => void;

  // Customization
  itemRenderer?: (item: ServerSearchItem) => React.ReactNode;
  // groupRenderer?: (group: string, items: ServerSearchItem[]) => React.ReactNode;

  // Advanced features
  allowCreate?: boolean;
  createText?: string;
}

export function ServerSearchSelect({
  value,
  onValueChange,
  placeholder = "Select an option...",
  emptyText = "No options found.",
  searchPlaceholder = "Search...",

  // API props
  endpoint,
  apiService,
  searchKey = "name",
  displayKey = "name",
  valueKey = "id",
  initialData = [],

  // Edit scenario support
  preselectedItems = [],
  fetchSelectedItems = false,

  // UI props
  className,
  disabled = false,
  loading = false,
  error,

  // Search props
  enableSearch = true,
  searchDelay = 300,
  minSearchLength = 2,
  showAdvancedSearch = false,

  // Multiple selection
  multiple = false,
  maxSelections,

  // Callbacks
  onSearch,
  onSelectItem,
  onCreateNew,

  // Customization
  itemRenderer,
  // groupRenderer,

  // Advanced features
  allowCreate = false,
  createText = "Create new",
}: Readonly<ServerSearchSelectProps>) {
  const [open, setOpen] = React.useState(false);
  const [searchTerm, setSearchTerm] = React.useState("");
  const [internalItems, setInternalItems] = React.useState<ServerSearchItem[]>(
    []
  );
  const [isSearching, setIsSearching] = React.useState(false);
  const [selectedValues, setSelectedValues] = React.useState<
    (string | number | string[] | number[])[]
  >(
    multiple
      ? Array.isArray(value)
        ? value
        : value
          ? [value]
          : []
      : value
        ? [value]
        : []
  );

  const debouncedSearchTerm = useDebounce(searchTerm, searchDelay);

  // Get API service hooks
  const { useSearch, useGetItem } = apiService(endpoint);

  const filterData: FilterParams[] = [{key:"recordStatus",value:"1"},{key:"",value:"searchParam"}]
  const { data: initialApiData,
    isLoading: isLoadingInitial,
    error: initialError, } = useSearch(
    debouncedSearchTerm,
    {
      page: 1,
      pageSize: 10,
      filterData:JSON.stringify(filterData)
    },
  );

  // Fetch selected item details for edit scenarios
  const normalizedSelectedValues = React.useMemo(() => {
    if (!value) return [];
    return Array.isArray(value) ? value : [value];
  }, [value]);

  // Fetch individual selected items if not in preselectedItems
  const selectedItemQueries = normalizedSelectedValues
    .filter(
      (val) =>
        fetchSelectedItems &&
        val &&
        !preselectedItems.some((item) => item.value === val)
    )
    .map((val) => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      return useGetItem(val, { enabled: !!val });
    });

  const selectedItemsFromApi = selectedItemQueries
    .filter((query) => query.data)
    .map((query) => query.data);

  // const isLoadingSelectedItems = selectedItemQueries.some(
  //   (query) => query.isLoading
  // );

  // Search data
  const shouldSearch = debouncedSearchTerm.length >= minSearchLength;
  const {
    data: searchData,
    isLoading: isLoadingSearch,
    error: searchError,
  } = useSearch(
    debouncedSearchTerm,
    {
      page: 1,
      limit: 50,
      searchKey,
    },
    {
      enabled: shouldSearch && enableSearch,
      keepPreviousData: true,
    }
  );

  // Transform API data to internal format
  const transformApiData = React.useCallback(
    (data: AnyType[]): ServerSearchItem[] => {
      if (!data) return [];

      return data.map((item: AnyType) => ({
        id: item[valueKey],
        label: item[displayKey] || item[searchKey] || "Unknown",
        value: item[valueKey],
        description: item.description,
        disabled: item.disabled || item.status === "inactive",
        group: item.category || item.group,
        ...item, // Include original data
      }));
    },
    [valueKey, displayKey, searchKey]
  );

  // Update internal items when data changes
  React.useEffect(() => {
    let newItems: ServerSearchItem[] = [];

    // Start with base data source
    if (shouldSearch && searchData?.data) {
      newItems = transformApiData(searchData.data);
    } else if (initialApiData?.data) {
      newItems = transformApiData(initialApiData.data);
    } else if (initialData.length > 0) {
      newItems = initialData;
    }

    // Add preselected items (for edit scenarios)
    const preselectedItemsMap = new Map(
      preselectedItems.map((item) => [String(item.value), item])
    );

    // Add items fetched for selected values
    const fetchedSelectedItems = selectedItemsFromApi
      .map((apiItem) => transformApiData([apiItem])[0])
      .filter(Boolean);

    fetchedSelectedItems.forEach((item) => {
      preselectedItemsMap.set(String(item?.value), item!);
    });

    // Merge with existing items, giving priority to preselected/fetched items
    const itemsMap = new Map(
      newItems.map((item) => [String(item.value), item])
    );

    // Override with preselected items
    preselectedItemsMap.forEach((item, key) => {
      itemsMap.set(key, item);
    });

    const finalItems = Array.from(itemsMap.values());

    // Sort so that selected items appear first for better UX
    const sortedItems = finalItems.sort((a, b) => {
      const aSelected = normalizedSelectedValues.includes(a.value);
      const bSelected = normalizedSelectedValues.includes(b.value);

      if (aSelected && !bSelected) return -1;
      if (!aSelected && bSelected) return 1;
      return 0;
    });

    setInternalItems(sortedItems);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    initialApiData,
    searchData,
    transformApiData,
    shouldSearch,
    // preselectedItems,
    // selectedItemsFromApi,
    // normalizedSelectedValues,
  ]);

  // Handle search
  const handleSearch = React.useCallback(
    (newSearchTerm: string) => {
      setSearchTerm(newSearchTerm);
      setIsSearching(newSearchTerm.length >= minSearchLength);
      onSearch?.(newSearchTerm);
    },
    [minSearchLength, onSearch]
  );

  // Handle selection
  const handleSelect = React.useCallback(
    (selectedValue: string | number) => {
      const selectedItem = internalItems.find(
        (item) => item.value === selectedValue
      );

      if (!selectedItem || selectedItem.disabled) return;

      if (multiple) {
        const newSelectedValues = selectedValues.includes(selectedValue)
          ? selectedValues.filter((v) => v !== selectedValue)
          : maxSelections && selectedValues.length >= maxSelections
            ? selectedValues
            : [...selectedValues, selectedValue];

        setSelectedValues(newSelectedValues);
        onValueChange?.(newSelectedValues as string[] | number[]);
      } else {
        setSelectedValues([selectedValue]);
        onValueChange?.(selectedValue);
        setOpen(false);
      }

      onSelectItem?.(selectedItem);
    },
    [
      internalItems,
      multiple,
      selectedValues,
      maxSelections,
      onValueChange,
      onSelectItem,
    ]
  );

  // Get display text
  const getDisplayText = React.useCallback(() => {
    if (selectedValues.length === 0) return placeholder;

    if (multiple) {
      if (selectedValues.length === 1) {
        const item = internalItems.find((i) => i.value === selectedValues[0]);
        return item?.label || placeholder;
      }
      return `${selectedValues.length} selected`;
    }

    const item = internalItems.find((i) => i.value === selectedValues[0]);
    return item?.label || placeholder;
  }, [selectedValues, internalItems, placeholder, multiple]);

  // Group items by group property
  const groupedItems = React.useMemo(() => {
    const groups = new Map<string, ServerSearchItem[]>();

    internalItems.forEach((item) => {
      const groupName = item.group || "default";
      if (!groups.has(groupName)) {
        groups.set(groupName, []);
      }
      groups.get(groupName)!.push(item);
    });

    return groups;
  }, [internalItems]);

  const isLoading =
    loading || isLoadingInitial || (isSearching && isLoadingSearch);
  const hasError = error || initialError || searchError;

  return (
    <div className={cn("relative", className)}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className={cn(
              "w-full justify-between",
              !selectedValues.length && "text-muted-foreground",
              hasError && "border-destructive"
            )}
            disabled={disabled || isLoading}
          >
            <div className="flex items-center gap-2 flex-1 min-w-0">
              {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
              {hasError && <AlertCircle className="h-4 w-4 text-destructive" />}

              <span className="truncate">{getDisplayText()}</span>

              {multiple && selectedValues.length > 1 && (
                <Badge variant="secondary" className="ml-auto shrink-0">
                  {selectedValues.length}
                </Badge>
              )}
            </div>
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>

        <PopoverContent
          className="w-[--radix-popover-trigger-width] p-0"
          align="start"
        >
          <Command shouldFilter={!enableSearch}>
            {enableSearch && (
              <CommandInput
                placeholder={searchPlaceholder}
                value={searchTerm}
                onValueChange={handleSearch}
              />
            )}

            <CommandList>
              <CommandEmpty>
                {isLoading ? (
                  <div className="flex items-center justify-center py-6">
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    Loading...
                  </div>
                ) : (
                  <div className="py-6 text-center text-sm">
                    {hasError ? "Error loading data" : emptyText}
                  </div>
                )}
              </CommandEmpty>

              {/* Render grouped items */}
              {Array.from(groupedItems.entries()).map(([groupName, items]) => (
                <CommandGroup
                  key={groupName}
                  heading={groupName !== "default" ? groupName : undefined}
                >
                  {items.map((item) => {
                    const isSelected = selectedValues.includes(item.value);

                    return (
                      <CommandItem
                        key={item.id}
                        value={String(item.value)}
                        onSelect={() => handleSelect(item.value)}
                        disabled={item.disabled}
                        className={cn(
                          "flex items-center gap-2",
                          item.disabled && "opacity-50 cursor-not-allowed"
                        )}
                      >
                        <Check
                          className={cn(
                            "h-4 w-4",
                            isSelected ? "opacity-100" : "opacity-0"
                          )}
                        />

                        {itemRenderer ? (
                          itemRenderer(item)
                        ) : (
                          <div className="flex-1">
                            <div className="font-medium">{item.label}</div>
                            {item.description && (
                              <div className="text-sm text-muted-foreground">
                                {item.description}
                              </div>
                            )}
                          </div>
                        )}
                      </CommandItem>
                    );
                  })}
                </CommandGroup>
              ))}

              {/* Create new option */}
              {allowCreate && onCreateNew && (
                <CommandGroup>
                  <CommandItem onSelect={onCreateNew} className="text-primary">
                    <Plus className="h-4 w-4 mr-2" />
                    {createText}
                  </CommandItem>
                </CommandGroup>
              )}
            </CommandList>
          </Command>

          {/* Advanced search trigger */}
          {showAdvancedSearch && (
            <div className="border-t p-2">
              <AdvancedSearchDialog
                endpoint={endpoint}
                apiService={apiService}
                onSelect={handleSelect}
              />
            </div>
          )}
        </PopoverContent>
      </Popover>

      {/* Error message */}
      {hasError && (
        <p className="text-sm text-destructive mt-1">
          {typeof hasError === "string" ? hasError : "An error occurred"}
        </p>
      )}
    </div>
  );
}

// Advanced Search Dialog Component
interface AdvancedSearchDialogProps {
  endpoint: string;
  apiService: AnyType;
  onSelect: (value: string | number) => void;
}

function AdvancedSearchDialog({
  endpoint,
  apiService,
  onSelect,
}: AdvancedSearchDialogProps) {
  const [open, setOpen] = React.useState(false);
  const [searchTerm, setSearchTerm] = React.useState("");
  // const [filters, setFilters] = React.useState<Record<string, AnyType>>({});
  const filters: Record<string, AnyType> = {};

  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  const { useSearch } = apiService(endpoint);
  const filterData: FilterParams[] = [{key:"RecordStatus",value:"1"},{key:"",value:"searchParam"}]
  const { data, isLoading } = useSearch(
    debouncedSearchTerm,
    {
      ...filters,
      page: 1,
      pageSize: 10,
      filterData:JSON.stringify(filterData)
    },
    { enabled: open && debouncedSearchTerm.length >= 2 }
  );

  const handleSelect = (value: string | number) => {
    onSelect(value);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="w-full">
          <Search className="h-4 w-4 mr-2" />
          Advanced Search
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Advanced Search</DialogTitle>
          <DialogDescription>
            Search and filter options with advanced criteria
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex gap-2">
            <div className="flex-1">
              <CommandInput
                placeholder="Search..."
                value={searchTerm}
                onValueChange={setSearchTerm}
              />
            </div>
          </div>

          <div className="max-h-[300px] overflow-y-auto">
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                Searching...
              </div>
            ) : data?.data?.length ? (
              <div className="space-y-1">
                {data.data.map((item: AnyType) => (
                  <Button
                    key={item.id}
                    variant="ghost"
                    className="w-full justify-start text-left h-auto p-3"
                    onClick={() => handleSelect(item.id)}
                  >
                    <div>
                      <div className="font-medium">{item.name}</div>
                      {item.description && (
                        <div className="text-sm text-muted-foreground">
                          {item.description}
                        </div>
                      )}
                    </div>
                  </Button>
                ))}
              </div>
            ) : searchTerm.length >= 2 ? (
              <div className="text-center py-8 text-muted-foreground">
                No results found
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                Type at least 2 characters to search
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default ServerSearchSelect;
