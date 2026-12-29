
# InboxThread

An Inbox conversation, as the Inbox reads it.

## Properties

Name | Type
------------ | -------------
`id` | string
`sequence_id` | string
`name` | string
`email` | string
`channel` | string
`company` | string
`subject` | string
`text` | string
`last_message_at` | string
`needs_reply` | boolean
`label` | string
`messages` | Array&lt;object | null&gt;
`enrollment_id` | string
`mailbox_id` | string
`lead_id` | string
`sender_email` | string
`assignee_user_id` | string
`snoozed_until` | string
`archived_at` | string

## Example

```typescript
import type { InboxThread } from '@cleanlist-ai/sdk'

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "sequence_id": null,
  "name": null,
  "email": null,
  "channel": null,
  "company": null,
  "subject": null,
  "text": null,
  "last_message_at": null,
  "needs_reply": null,
  "label": null,
  "messages": null,
  "enrollment_id": null,
  "mailbox_id": null,
  "lead_id": null,
  "sender_email": null,
  "assignee_user_id": null,
  "snoozed_until": null,
  "archived_at": null,
} satisfies InboxThread

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as InboxThread
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


