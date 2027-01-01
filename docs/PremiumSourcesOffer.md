
# PremiumSourcesOffer

What opens the paid providers a finished run skipped.

## Properties

Name | Type
------------ | -------------
`reason` | string
`credits_per_email` | number
`credits_per_phone` | number
`enable_with` | string
`settings_url` | string

## Example

```typescript
import type { PremiumSourcesOffer } from '@cleanlist-ai/sdk'

// TODO: Update the object below with actual values
const example = {
  "reason": null,
  "credits_per_email": null,
  "credits_per_phone": null,
  "enable_with": null,
  "settings_url": null,
} satisfies PremiumSourcesOffer

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PremiumSourcesOffer
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


