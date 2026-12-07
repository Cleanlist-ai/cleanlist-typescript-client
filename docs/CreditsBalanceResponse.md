
# CreditsBalanceResponse

The balance, and on an AppSumo deal when its monthly credits next refill and how many of the balance expire then, so an agent can plan spend around the refill.

## Properties

Name | Type
------------ | -------------
`task_id` | string
`timestamp_ms` | number
`agent_instructions` | string
`usage` | string
`message` | string
`organization_id` | string
`credits` | number
`monthly_credits` | number
`next_refill_at` | Date
`credits_expiring_at_refill` | number

## Example

```typescript
import type { CreditsBalanceResponse } from '@cleanlist-ai/sdk'

// TODO: Update the object below with actual values
const example = {
  "task_id": null,
  "timestamp_ms": null,
  "agent_instructions": null,
  "usage": null,
  "message": null,
  "organization_id": null,
  "credits": null,
  "monthly_credits": null,
  "next_refill_at": null,
  "credits_expiring_at_refill": null,
} satisfies CreditsBalanceResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CreditsBalanceResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


