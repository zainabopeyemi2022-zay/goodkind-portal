# Limitations and Next Steps

## Known limitations
- Enquiries are stored in the browser (`localStorage`), so they are not shared across devices and disappear if browser data is cleared. (To be replaced by Supabase.)
- No staff or admin view; request status cannot be changed from the interface.
- File upload checks type and size but does not store the file.
- No email or SMS confirmations are sent.
- Accessibility and performance have not yet been formally audited (see T11 and T12).
- Contact details are placeholders for a fictional company.

## Recommended next improvements
1. Move storage to Supabase (PostgreSQL) with row-level security so customers can only read their own request.
2. Add a staff dashboard to update request status.
3. Send email confirmations with the reference number.
4. Store uploaded photos in Supabase Storage.
5. Add automated tests for the validation rules.

## If usage grew 10x
Move from browser storage to a hosted database with indexes on reference and email, add rate limiting on lookups, and add server-side validation.

Customers must remember their reference or use the same device. Next: email the reference and status updates to customers.
