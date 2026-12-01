# PublicActionsApi

All URIs are relative to *https://api.cleanlist.ai*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**callAction**](PublicActionsApi.md#callaction) | **POST** /api/v2/actions/{name} | Call an action |
| [**confirmCard**](PublicActionsApi.md#confirmcard) | **POST** /api/v2/actions/confirm | Confirm a card |
| [**listActions**](PublicActionsApi.md#listactions) | **GET** /api/v2/actions | List actions |



## callAction

> ActionResult callAction(name, actionCall)

Call an action

Run one action by name. A read or write answers with its result; an action that sends, writes to a CRM, deletes or spends answers with an approval card, which POST /actions/confirm runs once (or send &#x60;commit: true&#x60; to confirm in the same call, under the same rules).

### Example

```ts
import {
  Configuration,
  PublicActionsApi,
} from '@cleanlist-ai/sdk';
import type { CallActionRequest } from '@cleanlist-ai/sdk';

async function example() {
  console.log("🚀 Testing @cleanlist-ai/sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: HTTPBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new PublicActionsApi(config);

  const body = {
    // string | The action\'s name, from GET /actions.
    name: name_example,
    // ActionCall
    actionCall: ...,
  } satisfies CallActionRequest;

  try {
    const data = await api.callAction(body);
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
| **name** | `string` | The action\&#39;s name, from GET /actions. | [Defaults to `undefined`] |
| **actionCall** | [ActionCall](ActionCall.md) |  | |

### Return type

[**ActionResult**](ActionResult.md)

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


## confirmCard

> ConfirmResult confirmCard(confirmCall)

Confirm a card

Run a card\&#39;s held arguments once, after the person said yes.

### Example

```ts
import {
  Configuration,
  PublicActionsApi,
} from '@cleanlist-ai/sdk';
import type { ConfirmCardRequest } from '@cleanlist-ai/sdk';

async function example() {
  console.log("🚀 Testing @cleanlist-ai/sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: HTTPBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new PublicActionsApi(config);

  const body = {
    // ConfirmCall
    confirmCall: ...,
  } satisfies ConfirmCardRequest;

  try {
    const data = await api.confirmCard(body);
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
| **confirmCall** | [ConfirmCall](ConfirmCall.md) |  | |

### Return type

[**ConfirmResult**](ConfirmResult.md)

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


## listActions

> Manifest listActions()

List actions

The actions this credential can call, after its scope and plan checks, each with its description and input schema, and the groups they fall in.

### Example

```ts
import {
  Configuration,
  PublicActionsApi,
} from '@cleanlist-ai/sdk';
import type { ListActionsRequest } from '@cleanlist-ai/sdk';

async function example() {
  console.log("🚀 Testing @cleanlist-ai/sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: HTTPBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new PublicActionsApi(config);

  try {
    const data = await api.listActions();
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

[**Manifest**](Manifest.md)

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

