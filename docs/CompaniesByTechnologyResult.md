
# CompaniesByTechnologyResult

Companies using the named technologies, and what they cost.

## Properties

Name | Type
------------ | -------------
`companies` | Array&lt;object | null&gt;
`count` | number
`more` | boolean
`credits_charged` | number
`note` | string

## Example

```typescript
import type { CompaniesByTechnologyResult } from '@cleanlist-ai/sdk'

// TODO: Update the object below with actual values
const example = {
  "companies": null,
  "count": null,
  "more": null,
  "credits_charged": null,
  "note": null,
} satisfies CompaniesByTechnologyResult

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CompaniesByTechnologyResult
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


