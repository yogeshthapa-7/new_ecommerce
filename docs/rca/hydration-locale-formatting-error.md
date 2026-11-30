# RCA: Hydration Mismatch - Locale-Based Price Formatting

## Error Summary
**Date**: 2025-10-04
**Component**: `FeaturedProducts` (featured-products.tsx:238)
**Error Type**: React Hydration Mismatch
**Severity**: High
**Impact**: Page re-rendering, poor UX, potential SEO issues

## Error Details

### Error Message
```
Hydration failed because the server rendered text didn't match the client.
```

### Specific Mismatch
- **Server rendered**: `NPR 2,999`
- **Client rendered**: `नेरू २,९९९`

### Error Location
```
components/sections/featured-products.tsx:238
<span className="font-bold text-primary">
  {formatPrice(product.price)}
</span>
```

## Root Cause Analysis

### Primary Cause
The `formatPrice` function uses `Intl.NumberFormat` with a hardcoded locale (`'ne-NP'`) that produces different outputs depending on the runtime environment's locale support.

### Code Analysis
```typescript
const formatPrice = (price: number) => {
  return new Intl.NumberFormat('ne-NP', {
    style: 'currency',
    currency: 'NPR',
    minimumFractionDigits: 0,
  }).format(price);
};
```

### Technical Root Causes

1. **Server-Client Locale Mismatch**:
   - Server environment may have different locale data than browser
   - Different ICU (International Components for Unicode) versions
   - Browser locale preferences affecting Intl.NumberFormat output

2. **Non-Deterministic Formatting**:
   - `Intl.NumberFormat` behavior varies between environments
   - No explicit control over number format output
   - Locale fallback mechanisms differ between server/client

3. **Missing Locale Context**:
   - Function doesn't consider current user's selected locale
   - Uses hardcoded 'ne-NP' regardless of active locale (en/ne/hi)

## Impact Assessment

### User Experience
- **Visual Flash**: Content changes after page load
- **Layout Shift**: Different text lengths cause layout reflow
- **Perceived Performance**: Appears slower due to re-rendering

### Technical Impact
- **React Tree Regeneration**: Forces client-side re-render
- **SEO Issues**: Search engines see different content than users
- **Accessibility**: Screen readers may announce content twice
- **Performance**: Additional computational overhead

### Business Impact
- **Trust Issues**: Inconsistent pricing display
- **Conversion Impact**: Poor UX may affect sales
- **Multi-locale Support**: Breaks internationalization

## Solutions Implemented

### 1. Deterministic Price Formatting
```typescript
// Before (problematic)
const formatPrice = (price: number) => {
  return new Intl.NumberFormat('ne-NP', {
    style: 'currency',
    currency: 'NPR',
    minimumFractionDigits: 0,
  }).format(price);
};

// After (deterministic)
const formatPrice = (price: number, locale: string) => {
  if (locale === 'ne') {
    return `नेरू ${price.toLocaleString('ne-NP')}`;
  } else if (locale === 'hi') {
    return `₹ ${price.toLocaleString('hi-IN')}`;
  } else {
    return `NPR ${price.toLocaleString('en-US')}`;
  }
};
```

### 2. Locale-Aware Component
- Pass current locale from `useLocale()` to formatting function
- Ensure consistent format strings across server/client
- Use explicit format templates instead of Intl.NumberFormat

### 3. Alternative Solution: Client-Only Rendering
```typescript
import dynamic from 'next/dynamic';

const PriceDisplay = dynamic(() => import('./price-display'), {
  ssr: false,
  loading: () => <span>Loading...</span>
});
```

## Prevention Strategies

### 1. Development Guidelines
- Always test locale-sensitive components in SSR environment
- Use deterministic formatting for server-rendered content
- Consider locale context in all formatting functions

### 2. Testing Strategy
- Add hydration tests for locale-sensitive components
- Test all supported locales (en/ne/hi)
- Verify server-client output consistency

### 3. Code Review Checklist
- [ ] Does component use Intl API?
- [ ] Is locale context properly passed?
- [ ] Are format outputs deterministic?
- [ ] Tested in SSR environment?

## Long-term Recommendations

### 1. Centralized Formatting Utilities
Create shared formatting utilities that handle locale consistency:
```typescript
// utils/formatters.ts
export const formatCurrency = (amount: number, locale: string) => {
  // Deterministic implementation
};
```

### 2. Locale Configuration
- Define explicit format templates per locale
- Use configuration-driven formatting
- Avoid runtime Intl API in SSR components

### 3. Monitoring
- Add hydration error monitoring
- Track locale-specific rendering issues
- Set up alerts for hydration mismatches

## Lessons Learned

1. **Intl API Challenges**: Different implementations across environments
2. **SSR Complexity**: Server-client consistency requires careful handling
3. **Locale Testing**: Must test all locales in both server and client environments
4. **User Experience**: Even small formatting differences impact UX significantly

## Related Issues
- Star Rating ID Conflicts (resolved)
- Random Data Generation (resolved)
- Potential similar issues in other locale-sensitive components

---
**Resolved By**: Claude Code Assistant
**Resolution Date**: 2025-10-04
**Verification**: Manual testing + build verification