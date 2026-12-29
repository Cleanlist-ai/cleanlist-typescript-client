
# Response200ReplyInInboxThreadApiV2InboxThreadsThreadIdReplyPost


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
`messages` | Array&lt;object&gt;
`enrollment_id` | string
`mailbox_id` | string
`lead_id` | string
`sender_email` | string
`assignee_user_id` | string
`snoozed_until` | string
`archived_at` | string
`committed` | boolean
`action` | string
`preview` | [ChangePreviewDetails](ChangePreviewDetails.md)

## Example

```typescript
import type { Response200ReplyInInboxThreadApiV2InboxThreadsThreadIdReplyPost } from '@cleanlist-ai/sdk'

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
  "committed": null,
  "action": null,
  "preview": null,
} satisfies Response200ReplyInInboxThreadApiV2InboxThreadsThreadIdReplyPost

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as Response200ReplyInInboxThreadApiV2InboxThreadsThreadIdReplyPost
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


