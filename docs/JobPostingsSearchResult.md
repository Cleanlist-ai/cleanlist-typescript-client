
# JobPostingsSearchResult

Job postings, newest first, and what they cost.

## Properties

Name | Type
------------ | -------------
`postings` | Array&lt;object | null&gt;
`count` | number
`asked` | number
`total_matching` | number
`posted_within_days` | number
`credits` | number
`credits_refunded` | number
`note` | string

## Example

```typescript
import type { JobPostingsSearchResult } from '@cleanlist-ai/sdk'

// TODO: Update the object below with actual values
const example = {
  "postings": null,
  "count": null,
  "asked": null,
  "total_matching": null,
  "posted_within_days": null,
  "credits": null,
  "credits_refunded": null,
  "note": null,
} satisfies JobPostingsSearchResult

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as JobPostingsSearchResult
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


