
# JobChangeCheckResult

Where each person named works now, and what the reads cost.

## Properties

Name | Type
------------ | -------------
`people` | Array&lt;object | null&gt;
`count` | number
`read` | number
`credits` | number
`credits_refunded` | number
`note` | string
`replayed` | boolean

## Example

```typescript
import type { JobChangeCheckResult } from '@cleanlist-ai/sdk'

// TODO: Update the object below with actual values
const example = {
  "people": null,
  "count": null,
  "read": null,
  "credits": null,
  "credits_refunded": null,
  "note": null,
  "replayed": null,
} satisfies JobChangeCheckResult

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as JobChangeCheckResult
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


