
# ChangePreviewDetails

What a held-back change would do.

## Properties

Name | Type
------------ | -------------
`effect` | string
`summary` | string
`crm` | string
`to_email` | string
`from_email` | string
`subject` | string

## Example

```typescript
import type { ChangePreviewDetails } from '@cleanlist-ai/sdk'

// TODO: Update the object below with actual values
const example = {
  "effect": null,
  "summary": null,
  "crm": null,
  "to_email": null,
  "from_email": null,
  "subject": null,
} satisfies ChangePreviewDetails

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ChangePreviewDetails
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


