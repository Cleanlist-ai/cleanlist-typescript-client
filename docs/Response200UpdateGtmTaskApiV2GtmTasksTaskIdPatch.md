
# Response200UpdateGtmTaskApiV2GtmTasksTaskIdPatch


## Properties

Name | Type
------------ | -------------
`id` | string
`sequence_id` | string
`crm` | string
`enrollment_id` | string
`lead_id` | string
`name` | string
`person` | string
`company` | string
`email` | string
`type` | string
`status` | string
`priority` | string
`due_date` | string
`time24` | string
`assignee_user_id` | string
`outcome` | string
`notes` | string
`completed_at` | string
`created_at` | string
`blocked_reason` | string
`actionable` | boolean
`thread_id` | string
`committed` | boolean
`action` | string
`preview` | [ChangePreviewDetails](ChangePreviewDetails.md)

## Example

```typescript
import type { Response200UpdateGtmTaskApiV2GtmTasksTaskIdPatch } from '@cleanlist-ai/sdk'

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "sequence_id": null,
  "crm": null,
  "enrollment_id": null,
  "lead_id": null,
  "name": null,
  "person": null,
  "company": null,
  "email": null,
  "type": null,
  "status": null,
  "priority": null,
  "due_date": null,
  "time24": null,
  "assignee_user_id": null,
  "outcome": null,
  "notes": null,
  "completed_at": null,
  "created_at": null,
  "blocked_reason": null,
  "actionable": null,
  "thread_id": null,
  "committed": null,
  "action": null,
  "preview": null,
} satisfies Response200UpdateGtmTaskApiV2GtmTasksTaskIdPatch

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as Response200UpdateGtmTaskApiV2GtmTasksTaskIdPatch
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


