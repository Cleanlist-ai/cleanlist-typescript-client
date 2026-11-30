
# FolderDetailResponse


## Properties

Name | Type
------------ | -------------
`task_id` | string
`timestamp_ms` | number
`agent_instructions` | string
`usage` | string
`message` | string
`folder_id` | string
`name` | string
`parent_id` | string
`list_count` | number
`owned` | boolean
`created_at` | string
`reused` | boolean

## Example

```typescript
import type { FolderDetailResponse } from '@cleanlist-ai/sdk'

// TODO: Update the object below with actual values
const example = {
  "task_id": null,
  "timestamp_ms": null,
  "agent_instructions": null,
  "usage": null,
  "message": null,
  "folder_id": null,
  "name": null,
  "parent_id": null,
  "list_count": null,
  "owned": null,
  "created_at": null,
  "reused": null,
} satisfies FolderDetailResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as FolderDetailResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


