
# WebhookDelivery

One delivery attempt. The v1 route\'s ``PublicWebhookDeliveryResponse``, restated for the doc: ``public_api`` imports this package while it loads, so it can\'t be imported here.

## Properties

Name | Type
------------ | -------------
`id` | string
`webhook_id` | string
`workflow_id` | string
`event_type` | string
`attempt_number` | number
`status` | string
`response_status_code` | number
`error_message` | string
`duration_ms` | number
`created_at` | Date

## Example

```typescript
import type { WebhookDelivery } from '@cleanlist-ai/sdk'

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "webhook_id": null,
  "workflow_id": null,
  "event_type": null,
  "attempt_number": null,
  "status": null,
  "response_status_code": null,
  "error_message": null,
  "duration_ms": null,
  "created_at": null,
} satisfies WebhookDelivery

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as WebhookDelivery
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


