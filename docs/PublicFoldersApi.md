# PublicFoldersApi

All URIs are relative to *https://api.cleanlist.ai*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**createFolder**](PublicFoldersApi.md#createfolderoperation) | **POST** /api/v2/folders | Create a folder |
| [**deleteFolder**](PublicFoldersApi.md#deletefolder) | **DELETE** /api/v2/folders/{folder_id} | Delete a folder |
| [**listFolders**](PublicFoldersApi.md#listfolders) | **GET** /api/v2/folders | List folders |
| [**updateFolder**](PublicFoldersApi.md#updatefolderoperation) | **PATCH** /api/v2/folders/{folder_id} | Rename a folder |



## createFolder

> FolderDetailResponse createFolder(createFolderRequest)

Create a folder

Create a root-level folder for filing lead lists (see &#x60;folder_id&#x60; on create_list / rename_list). Idempotent on name: an exact same-name folder you already own (case-insensitive) is returned with &#x60;reused: true&#x60; instead of a duplicate — MCP agents commonly fire the same create twice. Free; requires the &#x60;lists:write&#x60; scope.  **📖 Docs:** https://docs.cleanlist.ai/api-reference/lead-lists · https://docs.cleanlist.ai/guides/managing-lists  **Required scope:** &#x60;lists:write&#x60;

### Example

```ts
import {
  Configuration,
  PublicFoldersApi,
} from '@cleanlist-ai/sdk';
import type { CreateFolderOperationRequest } from '@cleanlist-ai/sdk';

async function example() {
  console.log("🚀 Testing @cleanlist-ai/sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: HTTPBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new PublicFoldersApi(config);

  const body = {
    // CreateFolderRequest
    createFolderRequest: ...,
  } satisfies CreateFolderOperationRequest;

  try {
    const data = await api.createFolder(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **createFolderRequest** | [CreateFolderRequest](CreateFolderRequest.md) |  | |

### Return type

[**FolderDetailResponse**](FolderDetailResponse.md)

### Authorization

[HTTPBearer](../README.md#HTTPBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **201** | Successful Response |  -  |
| **422** | Request failed validation. |  -  |
| **400** | Bad request. |  -  |
| **401** | Authentication required or invalid. |  -  |
| **403** | Permission denied or feature not enabled. |  -  |
| **404** | Resource not found. |  -  |
| **409** | Resource conflict. |  -  |
| **429** | Rate limited. Wait the seconds in the Retry-After header. |  * Retry-After - Seconds to wait before retrying. <br>  |
| **500** | Internal error. |  -  |
| **502** | Upstream provider error. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## deleteFolder

> DeleteFolderResponse deleteFolder(folderId, force)

Delete a folder

Delete a folder. Lists inside are unfiled (their &#x60;folder_id&#x60; becomes null), never deleted; child folders are removed with it. A non-empty folder returns 409 &#x60;folder_not_empty&#x60; with the list count unless &#x60;force&#x3D;true&#x60;, because unfiling affects every member\&#39;s lists in it. Organization members share folder access. Free; requires &#x60;lists:write&#x60;.  **📖 Docs:** https://docs.cleanlist.ai/api-reference/lead-lists · https://docs.cleanlist.ai/guides/managing-lists  **Required scope:** &#x60;lists:write&#x60;

### Example

```ts
import {
  Configuration,
  PublicFoldersApi,
} from '@cleanlist-ai/sdk';
import type { DeleteFolderRequest } from '@cleanlist-ai/sdk';

async function example() {
  console.log("🚀 Testing @cleanlist-ai/sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: HTTPBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new PublicFoldersApi(config);

  const body = {
    // string | The folder\'s id.
    folderId: folderId_example,
    // boolean | Delete even when the folder still holds lists. The lists are unfiled (moved to the root), never deleted. (optional)
    force: true,
  } satisfies DeleteFolderRequest;

  try {
    const data = await api.deleteFolder(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **folderId** | `string` | The folder\&#39;s id. | [Defaults to `undefined`] |
| **force** | `boolean` | Delete even when the folder still holds lists. The lists are unfiled (moved to the root), never deleted. | [Optional] [Defaults to `false`] |

### Return type

[**DeleteFolderResponse**](DeleteFolderResponse.md)

### Authorization

[HTTPBearer](../README.md#HTTPBearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Request failed validation. |  -  |
| **400** | Bad request. |  -  |
| **401** | Authentication required or invalid. |  -  |
| **403** | Permission denied or feature not enabled. |  -  |
| **404** | Resource not found. |  -  |
| **409** | Resource conflict. |  -  |
| **429** | Rate limited. Wait the seconds in the Retry-After header. |  * Retry-After - Seconds to wait before retrying. <br>  |
| **500** | Internal error. |  -  |
| **502** | Upstream provider error. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listFolders

> FoldersPageResponse listFolders()

List folders

Return every folder in the credential\&#39;s organization as a flat list with a live per-folder list count. Folders are few, so there is no paging; build the tree from &#x60;parent_id&#x60; if you need one. Free; requires the &#x60;lists:read&#x60; scope.  **📖 Docs:** https://docs.cleanlist.ai/api-reference/lead-lists · https://docs.cleanlist.ai/guides/managing-lists  **Required scope:** &#x60;lists:read&#x60;

### Example

```ts
import {
  Configuration,
  PublicFoldersApi,
} from '@cleanlist-ai/sdk';
import type { ListFoldersRequest } from '@cleanlist-ai/sdk';

async function example() {
  console.log("🚀 Testing @cleanlist-ai/sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: HTTPBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new PublicFoldersApi(config);

  try {
    const data = await api.listFolders();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

This endpoint does not need any parameter.

### Return type

[**FoldersPageResponse**](FoldersPageResponse.md)

### Authorization

[HTTPBearer](../README.md#HTTPBearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **400** | Bad request. |  -  |
| **401** | Authentication required or invalid. |  -  |
| **403** | Permission denied or feature not enabled. |  -  |
| **404** | Resource not found. |  -  |
| **409** | Resource conflict. |  -  |
| **429** | Rate limited. Wait the seconds in the Retry-After header. |  * Retry-After - Seconds to wait before retrying. <br>  |
| **500** | Internal error. |  -  |
| **502** | Upstream provider error. |  -  |
| **422** | Request failed validation. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## updateFolder

> FolderDetailResponse updateFolder(folderId, updateFolderRequest)

Rename a folder

Rename a folder. PATCH semantics: only the fields present change; an empty body is a 422. Renaming to the current name is an idempotent 200 no-op. Organization members share folder access. Free; requires &#x60;lists:write&#x60;.  **📖 Docs:** https://docs.cleanlist.ai/api-reference/lead-lists · https://docs.cleanlist.ai/guides/managing-lists  **Required scope:** &#x60;lists:write&#x60;

### Example

```ts
import {
  Configuration,
  PublicFoldersApi,
} from '@cleanlist-ai/sdk';
import type { UpdateFolderOperationRequest } from '@cleanlist-ai/sdk';

async function example() {
  console.log("🚀 Testing @cleanlist-ai/sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: HTTPBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new PublicFoldersApi(config);

  const body = {
    // string | The folder\'s id.
    folderId: folderId_example,
    // UpdateFolderRequest
    updateFolderRequest: ...,
  } satisfies UpdateFolderOperationRequest;

  try {
    const data = await api.updateFolder(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **folderId** | `string` | The folder\&#39;s id. | [Defaults to `undefined`] |
| **updateFolderRequest** | [UpdateFolderRequest](UpdateFolderRequest.md) |  | |

### Return type

[**FolderDetailResponse**](FolderDetailResponse.md)

### Authorization

[HTTPBearer](../README.md#HTTPBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Request failed validation. |  -  |
| **400** | Bad request. |  -  |
| **401** | Authentication required or invalid. |  -  |
| **403** | Permission denied or feature not enabled. |  -  |
| **404** | Resource not found. |  -  |
| **409** | Resource conflict. |  -  |
| **429** | Rate limited. Wait the seconds in the Retry-After header. |  * Retry-After - Seconds to wait before retrying. <br>  |
| **500** | Internal error. |  -  |
| **502** | Upstream provider error. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

