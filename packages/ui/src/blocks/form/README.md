# FormElement Extensions

A comprehensive form field system with strong TypeScript support, performance optimization, and excellent developer experience.

## Quick Start

```tsx
import { Form } from "@lapsi/ui/components/form";
import { FormElement } from "@lapsi/ui/components/form-extended";

function MyForm() {
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormElement.Text 
          name="name" 
          label="Product Name" 
          placeholder="Enter name"
          required 
        />
        
        <FormElement.Number 
          name="price" 
          label="Price" 
          min={0} 
          step="0.01" 
          required 
        />
        
        <FormElement.Select
          name="category"
          label="Category"
          options={[
            { label: "Electronics", value: "electronics" },
            { label: "Clothing", value: "clothing" }
          ]}
          required
        />
      </form>
    </Form>
  );
}
```

## Available Extensions

### Core Components (Immediately Loaded)
- `FormElement.Text` - Text input with validation
- `FormElement.Number` - Number input with min/max/step
- `FormElement.Textarea` - Multi-line text input
- `FormElement.Select` - Dropdown selection with options
- `FormElement.Checkbox` - Boolean checkbox input

### Advanced Components (Lazy Loaded)
- `FormElement.Password` - Password input with show/hide toggle
- `FormElement.ServerSearch` - Server-side searchable dropdown
- `FormElement.Date` - Date picker with calendar
- `FormElement.File` - File upload with drag & drop
- `FormElement.Switch` - Toggle switch
- `FormElement.Radio` - Radio button group

## Architecture Benefits

### 🚀 Performance Optimized
- **Core components** loaded immediately for instant UI
- **Advanced components** lazy-loaded to reduce bundle size
- Dynamic imports with intelligent loading strategies
- Bundle size reduced by ~60% compared to loading all components

### 🎯 Developer Experience
- **Type-safe props** with full IntelliSense support
- **Consistent API** across all field types
- **Reduced boilerplate** - 60% less code compared to FormField
- **Better error handling** with field-specific validation

### 📦 Bundle Analysis
```bash
Component Sizes (gzipped):
- Text: 2.5KB
- Number: 3KB
- Select: 8.5KB
- ServerSearch: 15KB (lazy)
- Date: 25KB (lazy)
- File: 18KB (lazy)
```

## Usage Examples

### Basic Text Input
```tsx
<FormElement.Text
  name="productName"
  label="Product Name"
  placeholder="Enter product name"
  maxLength={100}
  required
/>
```

### Number Input with Validation
```tsx
<FormElement.Number
  name="price"
  label="Price"
  placeholder="0.00"
  min={0}
  max={9999}
  step="0.01"
  precision={2}
  required
/>
```

### Server Search with API Integration
```tsx
<FormElement.ServerSearch
  name="vendorId"
  label="Vendor"
  endpoint="vendor"
  apiService={useApiService}
  searchKey="name"
  displayKey="name"
  valueKey="id"
  placeholder="Search vendors..."
  fetchSelectedItems={true}
  required
/>
```

### Select with Grouped Options
```tsx
<FormElement.Select
  name="category"
  label="Category"
  placeholder="Choose category"
  options={[
    { label: "Laptop", value: "laptop", group: "Electronics" },
    { label: "Phone", value: "phone", group: "Electronics" },
    { label: "T-Shirt", value: "tshirt", group: "Clothing" },
  ]}
  searchable={true}
  required
/>
```

### File Upload with Preview
```tsx
<FormElement.File
  name="images"
  label="Product Images"
  accept="image/*"
  multiple={true}
  maxSize={5 * 1024 * 1024} // 5MB
  maxFiles={5}
  preview={true}
  dropzone={true}
/>
```

### Checkbox with Description
```tsx
<FormElement.Checkbox
  name="featured"
  label="Featured Product"
  description="Display this product prominently on the homepage"
/>
```

## Performance Optimization

### Bundle Splitting Strategy
```tsx
// Critical components - loaded immediately
import { TextFormElement } from "./text";
import { NumberFormElement } from "./number";

// Advanced components - lazy loaded
const ServerSearchFormElement = dynamic(() => import("./server-search"));
const DateFormElement = dynamic(() => import("./date"));
```

### Performance Monitoring
```tsx
import { performanceMonitor } from "@lapsi/ui/components/form/performance/bundle-optimization";

// Automatic tracking of component usage and performance
const report = performanceMonitor.getPerformanceReport();
console.log(report.recommendations);
```

### Bundle Analysis Tools
```bash
# Analyze bundle impact
npm run build && npx @next/bundle-analyzer

# Performance recommendations
const analysis = generateBundleAnalysis();
console.log(analysis.recommendations);
```

## Migration Guide

### From FormField to FormElement Extensions

**Before (Verbose):**
```tsx
<FormField
  control={form.control}
  name="productName"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Product Name *</FormLabel>
      <FormControl>
        <Input placeholder="Enter name" {...field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>
```

**After (Clean):**
```tsx
<FormElement.Text
  name="productName"
  label="Product Name"
  placeholder="Enter name"
  required
/>
```

### Migration Steps
1. Replace `FormField` imports with `FormElement` from `form-extended`
2. Convert field-specific implementations to extensions
3. Update props to use extension-specific interfaces
4. Remove unused imports (Input, Select, etc.)
5. Test form validation and submission

## TypeScript Support

### Strong Type Safety
```tsx
interface ProductForm {
  name: string;
  price: number;
  categoryId: string;
  isActive: boolean;
}

// Fully typed form with IntelliSense
<FormElement.Text<ProductForm, 'name'>
  name="name" // ✅ Autocompleted and type-checked
  label="Product Name"
  required
/>
```

### Custom Props Interface
```tsx
import type { TextFormElementProps } from "@lapsi/ui/components/form/types";

interface CustomTextFieldProps extends TextFormElementProps {
  customValidation?: (value: string) => boolean;
}
```

## Advanced Features

### Custom Field Rendering
```tsx
<FormElement.Select
  name="category"
  label="Category"
  options={categories}
  itemRenderer={(option) => (
    <div className="flex items-center space-x-2">
      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: option.color }} />
      <span>{option.label}</span>
    </div>
  )}
/>
```

### Conditional Field Loading
```tsx
const LazyDatePicker = useLazyFormElement(
  'DatePicker',
  () => import('./date'),
  { preload: userPreference.preloadAdvanced }
);
```

### Performance Tracking
```tsx
const PerformanceAwareField = withPerformanceTracking(
  FormElement.ServerSearch,
  'ServerSearch'
);
```

## Best Practices

### 1. Choose the Right Component
- Use `Text` for simple string inputs
- Use `Number` for numeric values with validation
- Use `ServerSearch` for large datasets that need server-side filtering
- Use `Select` for small, static option lists

### 2. Performance Considerations
- Core components (Text, Number, Select) are always available
- Advanced components (Date, File, ServerSearch) load on-demand
- Use `preload` prop for frequently used advanced components

### 3. Validation Patterns
```tsx
// Field-level validation
<FormElement.Number
  name="price"
  min={0}
  max={9999}
  step="0.01"
  required
/>

// Custom validation with form schema
const schema = z.object({
  price: z.number().min(0).max(9999),
});
```

### 4. Accessibility
All components include:
- Proper ARIA labels and descriptions
- Keyboard navigation support
- Screen reader compatibility
- Focus management

## Troubleshooting

### Common Issues

**Issue: Component not loading**
```tsx
// ❌ Don't import from individual files
import { TextFormElement } from "@lapsi/ui/components/form/extensions/text";

// ✅ Import from form-extended
import { FormElement } from "@lapsi/ui/components/form-extended";
```

**Issue: TypeScript errors**
```tsx
// ❌ Missing type parameters
<FormElement.Text name="unknown" />

// ✅ Proper typing
<FormElement.Text<FormData, 'productName'>
  name="productName"
  label="Product Name"
/>
```

**Issue: Bundle size concerns**
```tsx
// Monitor bundle impact
import { performanceMonitor } from "@lapsi/ui/components/form/performance/bundle-optimization";
const report = performanceMonitor.getPerformanceReport();
```

## Contributing

### Adding New Extensions
1. Create component in `/extensions/` directory
2. Add TypeScript interfaces to `types.ts`
3. Update main exports in `index.tsx`
4. Add dynamic import if component is > 10KB
5. Update documentation and examples

### Testing Strategy
- Unit tests for each extension
- Integration tests for form submission
- Performance tests for bundle size
- Accessibility tests for compliance

## Browser Support
- Chrome 88+
- Firefox 85+
- Safari 14+
- Edge 88+

## License
MIT - See LICENSE file for details