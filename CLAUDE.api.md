# Claude.md - Development Notes

## File Upload and Management System

### Overview

The application implements a comprehensive file upload system with approval workflow integration using custom attributes and base service patterns.

### Components

#### 1. File Management Services

- **FileUploadService**: Core service for uploading, downloading, and managing file lifecycle
- **FileFieldService**: Service for working with file field attributes and validation
- **FileAwareBaseService**: Extended base service that automatically handles file operations

#### 2. File Entities and DTOs

- **FileDetail**: Entity for storing file metadata with approval workflow states
- **FileDto/CreateFileDto/UpdateFileDto**: Data transfer objects for API operations
- **FileUploadResponse**: Response object for upload operations

#### 3. Custom Attributes

- **FileFieldAttribute**: Marks properties as file fields with validation constraints
  ```csharp
  [FileField("NewsAttachments", MaxFiles = 10, AllowedExtensions = ".jpg,.jpeg,.png,.pdf")]
  public List<string> FileGuids { get; set; } = new();
  ```

### Implementation Pattern

#### 1. Service Layer Integration

Replace `BaseService` with `FileAwareBaseService` in services that handle files:

```csharp
public class NewsService : FileAwareBaseService<News, NewsDto, CreateNewsDto, UpdateNewsDto>, INewsService
{
    public NewsService(
        INewsRepository repository,
        IMapper mapper,
        ICurrentUserManagement curUser,
        ILogger<NewsService> logger,
        IFileFieldService fileFieldService)
        : base(repository, mapper, curUser, logger, fileFieldService)
    {
    }
}
```

#### 2. DTO Configuration

Add FileField attributes to DTOs for automatic validation and lifecycle management:

```csharp
[FileField("NewsAttachments", MaxFiles = 10, AllowedExtensions = ".jpg,.jpeg,.png,.pdf",
           Description = "News article attachments")]
public List<string> FileGuids { get; set; } = new();
```

### Workflow Process

1. **Upload**: Files uploaded to temporary storage, metadata stored with GUID
2. **Create/Update**: Entity creation/update triggers file validation and association
3. **Approval**: `VerifyAsync()` moves files to permanent storage
4. **Rejection**: `RejectAsync()` deletes temporary files
5. **Cleanup**: Background process removes expired temporary files

### Folder Structure

```
/uploads
├── temp/
│   └── {year}/{month}/{day}/{guid}.{ext}
└── permanent/
    └── {EntityType}/
        └── {year}/{month}/{day}/{guid}.{ext}
```

### API Endpoints

#### File Management

- `POST /api/v1/File/upload` - Upload single file
- `POST /api/v1/File/upload-multiple` - Upload multiple files
- `GET /api/v1/File/{guid}/download` - Download file
- `DELETE /api/v1/File/{guid}` - Delete file

#### Entity Management (Automatic via FileAwareBaseService)

- Entity creation automatically validates and associates files
- Entity verification moves files to permanent storage
- Entity rejection deletes associated files

### Configuration

Add to appsettings.json:

```json
{
  "FileUpload": {
    "UploadPath": "uploads",
    "MaxFileSize": 10485760,
    "AllowedExtensions": ".jpg,.jpeg,.png,.gif,.pdf,.doc,.docx"
  }
}
```

### Service Registration

Register services in DI container:

```csharp
services.AddScoped<IFileUploadService, FileUploadService>();
services.AddScoped<IFileFieldService, FileFieldService>();
```

### Benefits

1. **Automatic File Management**: File operations handled transparently by base service
2. **Declarative Validation**: File constraints specified via attributes
3. **Approval Workflow Integration**: Files follow entity lifecycle automatically
4. **Consistent API**: Standard CRUD operations include file management
5. **Type Safety**: Compile-time validation of file field configurations

### Usage Example

```csharp
// Client uploads files first
var uploadResponse = await httpClient.PostAsync("/api/v1/File/upload", fileContent);
var fileGuid = uploadResponse.FileGuid;

// Client creates news with file references
var createNews = new CreateNewsDto
{
    Title = "Breaking News",
    Content = "News content...",
    FileGuids = new List<string> { fileGuid }
};

// File validation and association happens automatically
var newsResponse = await httpClient.PostAsync("/api/v1/News", createNews);

// Files are automatically moved to permanent storage on verification
await httpClient.PostAsync($"/api/v1/News/{newsId}/verify");
```

### Commands

#### Build and Migration

```bash
# Build the shared project
cd src/eCommerce.Shared && dotnet build

# Create migration (run from main project)
cd src/eCommerce.Web && dotnet ef migrations add "Add_FileDetail_Entity_For_Upload_Management" --context DatabaseContext --project ../eCommerce.Shared

# Apply migration
dotnet ef database update --context DatabaseContext --project ../eCommerce.Shared
```

#### Lint and Type Check

```bash
# Run linting (if configured)
npm run lint

# Run type checking
npm run typecheck
```

### Notes

- File operations are transactional - failures rollback changes
- Temporary files auto-expire after 7 days
- File validation occurs before entity creation
- Entity approval/rejection automatically manages file lifecycle
- Generic pattern allows any entity to support file attachments
