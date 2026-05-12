# Security Specification for Aura Fit

## Data Invariants
- A product must have a valid name, price (positive), and at least one image.
- A banner must have an image.
- Category names must be strings.
- Only "authenticated" admins should write (verified via rules for now, though App currently uses a simple password check).

## The "Dirty Dozen" Payloads (Test Scenarios)
1.  **Product Spoofing**: Attempt to create a product with an `ownerId` field (not in schema).
2.  **Price Poisoning**: Set product price to -100.
3.  **Large ID Write**: Create product with 2KB string ID.
4.  **Schema Bypass**: Create product missing `images` field.
5.  **Banner Injection**: Create banner with `isFixed: true` and 1MB string title.
6.  **Setting Corruption**: Overwrite `settings/categories` with a boolean instead of an array.
7.  **Unauthorized Delete**: Delete a product document (simulate non-logged-in user).
8.  **Type Mismatch**: Write a number to `product.description`.
9.  **Empty Array**: Create product with `images: []`.
10. **Shadow Field**: Update product with `isFeatured: true` (not in schema).
11. **ID Poisoning**: Use `.` or `..` in document IDs.
12. **Metadata Tampering**: Attempt to set a `createdAt` in the future from client.

## Verification
Rules will enforce:
- Type safety for all fields.
- Key consistency (no shadow fields).
- Public read access for shop content.
- Restricted write access (initially permit all for dev, but with strict schema).
