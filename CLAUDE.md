# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Context: Kalankash eCommerce Platform

**Project:** Kalankash - Multi-vendor eCommerce platform  
**Status:** ⚠️ **TIGHT DEADLINE - MVP COMPLETION URGENT**  
**SRS Document:** `/Kalankash SRS.docx` (contains detailed requirements)

**Development Priorities for MVP:**

1. **Complete vendor product management** (highest priority)
2. ✅ **Implement customer-facing shopping features** (Phase 1 complete - see CUSTOMER-PORTAL.md)
3. **Complete order management workflow**
4. **Basic payment integration**
5. **Essential admin features**

**Architecture Decision:** Monorepo structure chosen for rapid development and code sharing across multiple app surfaces (backoffice, customer portal, public portal).

## 📋 Specialized Documentation

- **Customer Portal**: See `CUSTOMER-PORTAL.md` for complete implementation details, architecture, and development guide for the customer-facing eCommerce application

## Development Commands

### Core Development

- `pnpm dev` - Start development server with Turbopack optimization (runs all packages)
- `pnpm build` - Production build (turbo build across monorepo)
- `pnpm lint` - Run ESLint across all packages (turbo lint)
- `pnpm format` - Format code with Prettier

### Package Management

- `pnpm install` - Install dependencies for all packages in workspace
- `pnpm -F @lapsi/ui dev` - Run dev command for specific package
- `pnpm -F @lapsi/ui lint` - Run lint for specific package

### App-Specific Commands

- `pnpm dev:backoffice` or `pnpm -F backoffice dev` - Run backoffice app on port 3001
- `pnpm dev:customer` or `pnpm -F customer dev` - Run customer app on port 3002
- `pnpm -F portal dev` - Run portal app on port 3003
- `pnpm -F portal-admin dev` - Run portal admin app on port 3004
- `pnpm build:backoffice` - Build backoffice app
- `pnpm build:customer` - Build customer app
- `pnpm start:backoffice` - Start production backoffice app
- `pnpm start:customer` - Start production customer app

## Architecture Overview

### Monorepo Structure

This is a **monorepo** for the eCommerce platform using **pnpm workspaces** and **Turbo**:

**Workspace Packages:**

- `@lapsi/ui` - UI components (shadcn/ui based, forms, tables, auth)
- `@lapsi/ecommerce-domain` - eCommerce business logic (models, hooks, stores)
- `@lapsi/shared` - Shared utilities, hooks, and common functionality
- `@lapsi/eslint-config` - Shared ESLint configuration
- `@lapsi/typescript-config` - Shared TypeScript configuration

**Apps:**

- `apps/backoffice/` - Admin interface Next.js app (admin and vendor portals) - Port 3001
- `apps/customer/` - ✅ **CUSTOMER PORTAL** (Phase 1 complete) - Multi-lingual eCommerce frontend - Port 3002
- `apps/portal/` - ⚠️ **NEWS PORTAL** (separate project - ignore for eCommerce development)
- `apps/portal-admin/` - ⚠️ **NEWS PORTAL ADMIN** (separate project - ignore for eCommerce development)

### Package Import Patterns

Use workspace imports instead of relative paths:

```tsx
// ✅ Correct monorepo imports
import { Button } from "@lapsi/ui/components/button";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import { LoginDto } from "@lapsi/shared/models/auth/login";
import { ProductDto } from "@lapsi/ecommerce-domain/models/product";

// ❌ Avoid relative imports across packages
import { Button } from "../../ui/src/components/button";
```

### App Import Mapping

For apps (backoffice, customer), use these workspace imports instead of @/ aliases:

```tsx
// ✅ Correct workspace imports for apps
import { ProductDto } from "@lapsi/ecommerce-domain/models/product";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import { Button } from "@lapsi/ui/components/button";
import { CreateFormDrawer } from "@lapsi/ui/blocks/crud/create-form-drawer";
import { BreadcrumbSection } from "@lapsi/ui/blocks/navigation/breadcrumb-section";

// ❌ Avoid @/ path aliases in apps
import { ProductDto } from "@/lib/models/product";
import { useApiService } from "@/hooks/use-api";
```

**Complete Import Mapping for Apps:**

- `@/lib/models/*` → `@lapsi/ecommerce-domain/models/*`
- `@/hooks/use-api` → `@lapsi/shared/hooks/use-api`
- `@/hooks/use-columns` → `@lapsi/shared/hooks/use-columns`
- `@lapsi/ui/components/*` → `@lapsi/ui/components/*`
- `@/components/breadcrumb-section` → `@lapsi/ui/blocks/navigation/breadcrumb-section`
- `@/components/error-pages/*` → `@lapsi/ui/blocks/error-pages/*`
- `@lapsi/ui/components/auto-detail/*` → `@lapsi/ui/blocks/auto-detail/*`
- `@/containers/*` → `@lapsi/ui/blocks/crud/*`
- `@/stores/*` → `@lapsi/shared/stores/*`

### Tech Stack

- **Framework**: Next.js 15 with App Router, React 19, TypeScript
- **Styling**: Tailwind CSS 4.1, Radix UI primitives
- **State**: Zustand (client), React Query (server state)
- **Forms**: React Hook Form + Zod validation + @autoform/react
- **Tables**: TanStack Table with advanced features
- **Deployment**: Cloudflare Pages with OpenNext.js

## Form Handling Patterns

### Enhanced Form Elements (Recommended)

Use the enhanced `FormElement` extensions for type-safe, performant form controls:

```tsx
import { Form } from "@lapsi/ui/components/form";
import { FormElement } from "@lapsi/ui/components/form-extended";

// Text input with validation
<FormElement.Text
  name="productName"
  label="Product Name"
  placeholder="Enter product name"
  maxLength={100}
  required
/>

// Number input with constraints
<FormElement.Number
  name="price"
  label="Price"
  min={0}
  step="0.01"
  precision={2}
  required
/>

// Server-searchable dropdown
<FormElement.ServerSearch
  name="categoryId"
  label="Category"
  endpoint="category"
  apiService={useApiService}
  searchKey="name"
  displayKey="name"
  valueKey="id"
  required
/>

// Simple select dropdown
<FormElement.Select
  name="status"
  label="Status"
  options={[
    { label: "Active", value: "active" },
    { label: "Inactive", value: "inactive" }
  ]}
  required
/>
```

### Advanced Pattern: AutoForm

For rapid form generation from Zod schemas:

```tsx
import AutoForm from "@lapsi/ui/components/autoform/AutoForm";

<AutoForm
  schema={ProductSchema}
  onSubmit={handleSubmit}
  formComponents={{ custom: CustomField }}
/>;
```

### Form Setup Requirements

- Use `zodResolver` from `@hookform/resolvers/zod`
- Import schema from `/lib/models/[entity].ts`
- Import enhanced FormElement from `/components/ui/form-extended`
- Handle submissions with toast notifications via `sonner`

### Available Form Elements

**Core Components** (instantly loaded):

- `FormElement.Text` - Text input with validation
- `FormElement.Number` - Number input with min/max/step
- `FormElement.Textarea` - Multi-line text input
- `FormElement.Select` - Dropdown selection with options
- `FormElement.Checkbox` - Boolean checkbox input

**Advanced Components** (lazy-loaded for performance):

- `FormElement.Password` - Password input with show/hide toggle
- `FormElement.ServerSearch` - Server-side searchable dropdown
- `FormElement.Date` - Date picker with calendar
- `FormElement.File` - File upload with drag & drop
- `FormElement.Switch` - Toggle switch
- `FormElement.Radio` - Radio button group

## API Service Pattern

### Generic API Hooks

Use the `useApiService` hook for type-safe CRUD operations:

```tsx
import { useApiService } from "@lapsi/shared/hooks/use-api";

const { useGetPaginatedList, useCreate, useUpdate, useDelete } =
  useApiService("product");
const { useSelectList } = useApiService("category"); // For dropdowns
```

### API Service Features

- Automatic React Query integration
- Built-in pagination, filtering, sorting
- Toast notifications for success/error states
- Type-safe with Zod schema validation
- Bulk operations support

## Project Status & Implementation

### Current Implementation Status

**Completed Models in @lapsi/ecommerce-domain:**

- ✅ **Product** - Full schema with ProductDto, CreateProductDto, UpdateProductDto
- ✅ **Advertisement** - Complete schema with all CRUD DTOs
- ✅ **Banner** - Complete schema with all CRUD DTOs
- ✅ **Category** - Basic model structure
- ✅ **Product Tag** - Basic model structure
- ✅ **Review** - Basic model structure
- ✅ **Vendor** - Model with vendor type enum support

**Completed Pages in Backoffice:**

- ✅ `/admin/advertisement/` - List, Create, Update, Detail pages
- ✅ `/admin/banner/` - List, Create, Update, Detail pages
- ✅ `/admin/dashboard/` - Admin dashboard with data visualization
- 🚧 `/vendor/` - Vendor portal structure (in progress)

**Additional Features:**

- ✅ Authentication system with login pages
- ✅ Demo/mock pages for testing
- ✅ Portal structure with news/content management
- ✅ Member registration functionality
- ✅ Vendor public registration and sign-up

### ⚠️ CRITICAL: Code Quality Issues Found

**Current Admin Code Problems:**

- 🚨 **Mixed Form Patterns** - Advertisement uses inline forms, Banner uses commented AutoForm
- 🚨 **Massive Dead Code** - 200+ lines of commented code in create actions
- 🚨 **Code Duplication** - 95% identical pages (advertisement/banner)
- 🚨 **Inconsistent Dependencies** - Mixed `@autoform/zod` vs `@autoform/zod/v4`
- 🚨 **Hardcoded Values** - Styling and colors repeated everywhere

**MUST FIX BEFORE VENDOR PORTAL:**

1. **Refactor to DRY Architecture** - Create generic CRUD components
2. **Remove Dead Code** - Clean up commented blocks
3. **Standardize Form Pattern** - Single approach for all entities
4. **Fix Import Inconsistencies** - Uniform schema handling

### DRY Architecture Solution

**Proposed Generic Pattern:**

```typescript
// Single reusable component for all entities
<GenericEntityPage
  entityConfig={ENTITY_CONFIGS.product.vendor}
  userRole="vendor"
  permissions={['create', 'read', 'update']}
/>

// Role-based configurations prevent duplication
const ENTITY_CONFIGS = {
  product: {
    admin: { permissions: ['read', 'update', 'delete'] },
    vendor: { permissions: ['create', 'read', 'update'] }
  }
}
```

**Benefits:**

- ✅ **90% Code Reduction** - One component vs 8+ duplicated CRUD sets
- ✅ **Zero Duplication** - Same logic for admin/vendor
- ✅ **Role-Based Access** - Built-in permission system
- ✅ **Faster Development** - New entities in minutes
- ✅ **Single Maintenance Point** - Fix once, works everywhere

### Missing Critical Features for MVP

**High Priority (After DRY Refactoring):**

- ❌ Product management pages (vendor portal)
- ❌ Category management (hierarchical structure)
- ❌ Order management system
- ❌ Customer authentication and profile
- ❌ Shopping cart implementation (store exists)
- ❌ Payment integration (eSewa, Khalti, COD)
- ❌ Inventory management

**Medium Priority:**

- ❌ Customer review system
- ❌ Advanced search and filtering
- ❌ Email/SMS notifications
- ❌ Analytics and reporting

## Data Models & Validation

### Schema Pattern

All entities follow this pattern in `/lib/models/`:

```typescript
// 1. Define entity fields
export const EntityFields = z.object({
  name: z.string().min(1).max(300),
  // ... other fields
});

// 2. Compose with base DTOs
export const CreateEntityDto = EntityFields.extend(CreateDto.shape);
export const UpdateEntityDto = EntityFields.extend(UpdateDto.shape);
export const EntityDto = EntityFields.extend(DetailDto.shape);

// 3. Export types
export type CreateEntityDto = z.infer<typeof CreateEntityDto>;
```

### Key Models

- **Product**: Full eCommerce fields with pricing, inventory, SEO
- **Vendor**: Multi-type support with registration workflow
- **Category**: Hierarchical product categorization
- **Advertisement/Banner**: Marketing content management

## Component Development

### UI Components

- Base components are in `/components/ui/` (shadcn/ui)
- Use existing components before creating new ones
- Commerce-specific components in `/components/commerce-ui/`

### App Structure

**apps/backoffice/** - Admin and vendor interface with multi-tenant routing:

- Admin pages: `/app/admin/[entity]/` (advertisements, banners)
- Vendor pages: `/app/vendor/[entity]/` (products, categories, tags)
- Authentication: `/app/login/` and `/app/auth/`
- Dashboard: `/app/dashboard/`
- Include `BreadcrumbSection` component from `@lapsi/ui/blocks/navigation/breadcrumb-section`

**All apps are fully configured with:**

- Turbopack development server
- TypeScript configuration
- ESLint and Prettier setup
- Cloudflare deployment configuration

### Component Patterns

- Use `"use client"` directive for interactive components
- Import icons from `lucide-react` or `@tabler/icons-react`
- Apply responsive design with Tailwind's mobile-first approach

## State Management

### Server State

Use React Query via `useApiService` hooks for all API data

### Client State

Use Zustand stores for:

- Shopping cart state
- UI state (modals, sidebars)
- User preferences

### Form State

Use React Hook Form with Zod validation for all forms

## Performance Considerations

### Dynamic Imports

Heavy components should use dynamic imports:

```tsx
const HeavyComponent = dynamic(() => import("./HeavyComponent"), {
  loading: () => <Skeleton />,
});
```

### Bundle Optimization

- The project uses Turbopack for development
- Code splitting is configured at route and component level
- Analyze bundles before major releases

## Common Development Tasks

### Creating New Entity Pages

1. Define Zod schema in `@lapsi/ecommerce-domain/models/[entity].ts`
2. Create CRUD pages in appropriate app directory (`apps/backoffice/app/admin/[entity]/` or `apps/backoffice/app/vendor/[entity]/`)
3. Use `IndexTable` from `@lapsi/ui/blocks/crud/index-table` for paginated list views with `useApiService`
4. Use enhanced `FormElement` extensions for create/edit forms
5. Add navigation links and breadcrumbs using `@lapsi/ui/blocks/navigation/breadcrumb-section`

### Adding Form Fields

1. Update Zod schema in models
2. Choose appropriate `FormElement` extension (Text, Number, Select, etc.)
3. Add type-safe form element to form component
4. Configure validation rules and constraints
5. Test with different field types and validation scenarios

### Debugging API Issues

- Check network tab for API calls
- Verify Zod schema matches API response
- Use React Query DevTools (add to dev dependencies if needed)
- Check toast notifications for error details

## API Integration Strategy

### .NET Backend Integration

**Recommended Approach: OpenAPI JSON (Not Embedded .NET Project)**

**Why OpenAPI JSON is Better:**

- ✅ **Frontend Focus** - Keep monorepo lean and frontend-focused
- ✅ **Type Safety** - Auto-generate TypeScript types from OpenAPI spec
- ✅ **Version Control** - Track API changes via spec file updates
- ✅ **Development Speed** - No need to run .NET locally for frontend dev
- ✅ **Better Testing** - Mock API responses using OpenAPI spec
- ✅ **CI/CD Friendly** - Automated type generation on spec changes

**Implementation:**

```bash
# Add to monorepo structure
/api-specs/
  - kalankash-api.json     # OpenAPI 3.0 specification
  - generated-types.ts     # Auto-generated TypeScript types
  - api-client.ts          # Type-safe API client

# Package.json scripts
"api:generate": "openapi-typescript ./api-specs/kalankash-api.json -o ./api-specs/generated-types.ts",
"api:validate": "swagger-codegen validate -i ./api-specs/kalankash-api.json"
```

**Benefits for Kalankash:**

- **Payment Integration**: Type-safe eSewa/Khalti API calls
- **Order Management**: Structured vendor-customer-admin data flow
- **Multi-tenant**: Proper role-based API endpoint access
- **Real-time Updates**: WebSocket support for order status changes

### API Service Pattern Enhancement

Current `useApiService` hook needs enhancement for multi-vendor requirements:

```typescript
// Enhanced API service for Kalankash requirements
const { useGetPaginatedList, useCreate, useUpdate } = useApiService("product", {
  context: "vendor", // admin | vendor | customer
  vendorId: getCurrentVendorId(), // For multi-tenant isolation
  filters: { assignedVendor: true }, // Vendor sees only their products
});
```

## Testing Notes

No testing framework is currently configured. When adding tests, consider:

- Vitest for unit tests
- Testing Library for component tests
- Playwright for E2E tests
- **API Testing**: Use OpenAPI spec for contract testing

## Migration Notes

### Legacy FormElement Support

The basic `FormElement` component from `/components/ui/form` is still available for backward compatibility, but **enhanced FormElement extensions** are recommended for new development:

```tsx
// ❌ Legacy (still works but not recommended for new code)
import { FormElement } from "@lapsi/ui/components/form";
<FormElement name="field" label="Label" required>
  <Input placeholder="Enter value" />
</FormElement>;

// ✅ Enhanced (recommended for new development)
import { FormElement } from "@lapsi/ui/components/form-extended";
<FormElement.Text
  name="field"
  label="Label"
  placeholder="Enter value"
  required
/>;
```

**Migration Benefits:**

- 60% less code with type-safe props
- Bundle size optimization with lazy loading
- Better performance and developer experience
- Consistent API across all field types
