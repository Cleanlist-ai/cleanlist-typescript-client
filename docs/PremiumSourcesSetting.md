
# PremiumSourcesSetting

Premium sources: the paid providers an enrichment asks for what CluGTM data doesn\'t have.

## Properties

Name | Type
------------ | -------------
`task_id` | string
`timestamp_ms` | number
`agent_instructions` | string
`usage` | string
`message` | string
`available` | boolean
`enabled` | boolean
`monthly_cap` | number
`spent_this_month` | number
`resets_at` | Date
`credits_per_email` | number
`credits_per_phone` | number

## Example

```typescript
import type { PremiumSourcesSetting } from '@cleanlist-ai/sdk'

// TODO: Update the object below with actual values
const example = {
  "task_id": null,
  "timestamp_ms": null,
  "agent_instructions": null,
  "usage": null,
  "message": null,
  "available": null,
  "enabled": null,
  "monthly_cap": null,
  "spent_this_month": null,
  "resets_at": null,
  "credits_per_email": null,
  "credits_per_phone": null,
} satisfies PremiumSourcesSetting

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PremiumSourcesSetting
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


