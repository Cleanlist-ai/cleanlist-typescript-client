
# JobChangesList

People the employment check found have left, newest check first.

## Properties

Name | Type
------------ | -------------
`since` | string
`job_changes` | Array&lt;object | null&gt;
`count` | number
`more` | boolean
`note` | string

## Example

```typescript
import type { JobChangesList } from '@cleanlist-ai/sdk'

// TODO: Update the object below with actual values
const example = {
  "since": null,
  "job_changes": null,
  "count": null,
  "more": null,
  "note": null,
} satisfies JobChangesList

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as JobChangesList
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


