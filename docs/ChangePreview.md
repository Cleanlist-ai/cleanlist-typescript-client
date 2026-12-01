
# ChangePreview

The answer without ``commit: true`` when the change reaches outside Cleanlist: nothing was changed or sent.

## Properties

Name | Type
------------ | -------------
`committed` | boolean
`action` | string
`preview` | [ChangePreviewDetails](ChangePreviewDetails.md)

## Example

```typescript
import type { ChangePreview } from '@cleanlist-ai/sdk'

// TODO: Update the object below with actual values
const example = {
  "committed": null,
  "action": null,
  "preview": null,
} satisfies ChangePreview

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ChangePreview
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


