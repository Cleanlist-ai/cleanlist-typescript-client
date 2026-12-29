
# CrmPossibleMatch

A CRM record that may be this person.

## Properties

Name | Type
------------ | -------------
`record_id` | string
`object_type` | string
`name` | string
`title` | string
`company` | string
`record_url` | string
`why` | string

## Example

```typescript
import type { CrmPossibleMatch } from '@cleanlist-ai/sdk'

// TODO: Update the object below with actual values
const example = {
  "record_id": null,
  "object_type": null,
  "name": null,
  "title": null,
  "company": null,
  "record_url": null,
  "why": null,
} satisfies CrmPossibleMatch

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CrmPossibleMatch
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


