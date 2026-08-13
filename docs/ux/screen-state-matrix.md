# Screen State Matrix

| Screen                      | Auth | Role    | Loading  | Empty        | Error    | Success | Mobile Variant | Desktop Variant |
| --------------------------- | ---- | ------- | -------- | ------------ | -------- | ------- | -------------- | --------------- |
| Public landing              | No   | Public  | Possible | Not required | Possible | Yes     | Yes            | Yes             |
| Public pricing              | No   | Public  | Possible | Not required | Possible | Yes     | Yes            | Yes             |
| Public help                 | No   | Public  | Possible | Not required | Possible | Yes     | Yes            | Yes             |
| Sign in                     | No   | Public  | Yes      | N/A          | Yes      | Yes     | Yes            | Yes             |
| Sign up                     | No   | Public  | Yes      | N/A          | Yes      | Yes     | Yes            | Yes             |
| Patient dashboard           | Yes  | Patient | Yes      | Possible     | Yes      | Yes     | Yes            | Yes             |
| Patient appointments        | Yes  | Patient | Yes      | Yes          | Yes      | Yes     | Yes            | Yes             |
| Patient profile             | Yes  | Patient | Yes      | Possible     | Yes      | Yes     | Yes            | Yes             |
| Patient subscription        | Yes  | Patient | Yes      | Possible     | Yes      | Yes     | Yes            | Yes             |
| Doctor dashboard            | Yes  | Doctor  | Yes      | Possible     | Yes      | Yes     | Yes            | Yes             |
| Doctor appointments         | Yes  | Doctor  | Yes      | Yes          | Yes      | Yes     | Yes            | Yes             |
| Doctor messaging            | Yes  | Doctor  | Yes      | Yes          | Yes      | Yes     | Yes            | Yes             |
| Doctor profile/verification | Yes  | Doctor  | Yes      | Possible     | Yes      | Yes     | Yes            | Yes             |

## Notes

- States are included only where the architecture, domain model, or references support them.
- Some empty and error states are required functionally even when not explicitly represented in the references.
- Missing visual references remain documented for later design work.
