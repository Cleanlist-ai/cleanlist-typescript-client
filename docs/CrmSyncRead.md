
# CrmSyncRead

What the latest CRM sync did with this person.

## Properties

Name | Type
------------ | -------------
`provider` | string
`outcome` | string
`record_id` | string
`reason` | string
`possible_matches` | [Array&lt;CrmPossibleMatch&gt;](CrmPossibleMatch.md)
`synced_at` | Date

## Example

```typescript
import type { CrmSyncRead } from '@cleanlist-ai/sdk'

// TODO: Update the object below with actual values
const example = {
  "provider": null,
  "outcome": null,
  "record_id": null,
  "reason": null,
  "possible_matches": null,
  "synced_at": null,
} satisfies CrmSyncRead

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CrmSyncRead
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


