
# CompanySignalsResult

The signals delivered at the accounts, newest first.

## Properties

Name | Type
------------ | -------------
`since` | string
`signals` | Array&lt;object | null&gt;
`count` | number
`credits` | number
`note` | string

## Example

```typescript
import type { CompanySignalsResult } from '@cleanlist-ai/sdk'

// TODO: Update the object below with actual values
const example = {
  "since": null,
  "signals": null,
  "count": null,
  "credits": null,
  "note": null,
} satisfies CompanySignalsResult

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CompanySignalsResult
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


