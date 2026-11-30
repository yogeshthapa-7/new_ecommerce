# PlacementBanner Component

A reusable banner carousel component that fetches and displays banners based on placement field from the backend.

## Features

- ✅ **Placement-based filtering** - Show banners for specific locations (e.g., "header", "deals", "promo")
- ✅ **Automatic data fetching** - Integrated with `useApiService` hook
- ✅ **Loading states** - Built-in skeleton loader
- ✅ **Autoplay support** - Configurable carousel autoplay
- ✅ **Customizable styling** - Full control over carousel, items, and overlay styles
- ✅ **Responsive design** - Works on all screen sizes

## Usage

### Basic Usage

```tsx
import { PlacementBanner } from "@/components/common/placement-banner";

// Show all active banners
<PlacementBanner />
```

### Filter by Placement

```tsx
// Show only banners with placement="deals"
<PlacementBanner placement="deals" />

// Show only banners with placement="header"
<PlacementBanner placement="header" />

// Show only banners with placement="promo"
<PlacementBanner placement="promo" />
```

### Custom Styling

```tsx
<PlacementBanner
  placement="deals"
  carouselClassName="h-[500px] lg:h-[400px]"
  itemClassName="h-[500px] lg:h-[400px]"
  overlayClassName="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end"
  className="shadow-2xl"
/>
```

### Disable Autoplay

```tsx
<PlacementBanner
  placement="header"
  autoplay={false}
  showNavigation={true}
/>
```

### Custom Autoplay Delay

```tsx
<PlacementBanner
  placement="promo"
  autoplay={true}
  autoplayDelay={5000} // 5 seconds
/>
```

### Hide Navigation Controls

```tsx
<PlacementBanner
  placement="footer"
  showNavigation={false}
/>
```

### Hide Overlay

```tsx
<PlacementBanner
  placement="minimal"
  showOverlay={false}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `placement` | `string` | `undefined` | Filter banners by placement field (e.g., "header", "deals", "promo") |
| `pageSize` | `number` | `10` | Number of banners to fetch |
| `autoplay` | `boolean` | `true` | Enable/disable carousel autoplay |
| `autoplayDelay` | `number` | `3000` | Autoplay delay in milliseconds |
| `showNavigation` | `boolean` | `true` | Show/hide carousel navigation buttons |
| `className` | `string` | `""` | Additional CSS classes for the wrapper |
| `carouselClassName` | `string` | `"h-[500px] lg:h-[400px]"` | CSS classes for the carousel container |
| `itemClassName` | `string` | `"h-[500px] lg:h-[400px]"` | CSS classes for each carousel item |
| `showOverlay` | `boolean` | `true` | Show/hide the gradient overlay |
| `overlayClassName` | `string` | `"absolute inset-0 bg-gradient-to-t from-black/70..."` | CSS classes for the overlay |

## Examples

### Example 1: Deals Page Banner

```tsx
<PlacementBanner placement="deals" />
```

### Example 2: Homepage Promo Banner

```tsx
<PlacementBanner
  placement="promo"
  carouselClassName="w-full h-[420px] lg:h-[480px]"
  itemClassName="h-[420px] lg:h-[480px]"
  overlayClassName="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent flex items-end"
/>
```

### Example 3: Header Banner (Wide Aspect Ratio)

```tsx
<PlacementBanner
  placement="header"
  carouselClassName="w-full"
  itemClassName="m-2 relative aspect-[3/1]"
  overlayClassName="absolute inset-0 bg-black/40 flex items-end"
/>
```

### Example 4: Minimal Banner (No Overlay, No Autoplay)

```tsx
<PlacementBanner
  placement="sidebar"
  autoplay={false}
  showOverlay={false}
  carouselClassName="w-full h-[300px]"
  itemClassName="h-[300px]"
/>
```

## Migration Guide

### Before (Old Pattern)

```tsx
const { useGetPaginatedList: useGetBanners } = useApiService(
  "public-banner/Banner/GetActiveBannerPublic"
);
const { data: bannerData, isLoading: bannerLoading } = useGetBanners<BannerDto>({
  page: 1,
  pageSize: 10,
});
const banners = bannerData?.data || [];

{bannerLoading ? (
  <div className="w-full h-[500px] bg-gray-200 animate-pulse" />
) : (
  <Carousel plugins={[Autoplay({ delay: 3000 })]}>
    <CarouselContent className="h-[500px]">
      {banners.map((banner) => (
        <CarouselItem key={banner.id}>
          {/* Banner rendering logic */}
        </CarouselItem>
      ))}
    </CarouselContent>
    <CarouselPrevious />
    <CarouselNext />
  </Carousel>
)}
```

### After (New Pattern)

```tsx
<PlacementBanner placement="deals" />
```

**Code Reduction**: ~50 lines → 1 line

## Backend Integration

The component automatically fetches banners from:
```
GET /api/v1/public-banner/Banner/GetActiveBannerPublic
```

With filters applied:
```json
{
  "page": 1,
  "pageSize": 10,
  "filters": {
    "placement": "deals"
  }
}
```

## Placement Values

Common placement values (based on Banner schema):
- `"header"` - Top of page banners
- `"sidebar"` - Sidebar promotional banners
- `"footer"` - Footer banners
- `"popup"` - Modal/popup banners
- `"deals"` - Deals page banners
- `"promo"` - Promotional section banners

You can define custom placement values based on your needs.
