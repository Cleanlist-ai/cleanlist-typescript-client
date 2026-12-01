
# PostEngagersResult

People engaging with matching posts, and what the posts cost.

## Properties

Name | Type
------------ | -------------
`people` | Array&lt;object | null&gt;
`count` | number
`posts_scanned` | number
`posts_with_engagers` | number
`more` | boolean
`coverage_note` | string
`untrusted` | string
`credits_charged` | number
`from_cache` | boolean

## Example

```typescript
import type { PostEngagersResult } from '@cleanlist-ai/sdk'

// TODO: Update the object below with actual values
const example = {
  "people": null,
  "count": null,
  "posts_scanned": null,
  "posts_with_engagers": null,
  "more": null,
  "coverage_note": null,
  "untrusted": null,
  "credits_charged": null,
  "from_cache": null,
} satisfies PostEngagersResult

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PostEngagersResult
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


