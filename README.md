# Maths Seekhlo Landing Page

## Lead capture setup

1. Open the target Google Sheet: `1bjSfv72xufAKZkokPSy3c36o9nMwzjFNVkzG-rRK4ro`.
2. Go to `Extensions -> Apps Script`.
3. Paste the contents of [google-apps-script/lead-capture.gs](/D:/projects/monies/mathseekhlo/google-apps-script/lead-capture.gs:1) into the script editor.
4. Deploy it as a web app with:
   - Execute as: `Me`
   - Who has access: `Anyone`
5. Copy the deployed `/exec` URL into `.env` as:

```bash
VITE_LEADS_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

6. Start the site with `npm run dev` or build it with `npm run build`.

The early-access form sends the following columns to the sheet in this exact order:

`Date`, `Parent Name`, `Phone`, `Child Class`, `City`, `Language`, `Maths Challenge`, `Source`, `Status`, `Follow up date`, `Notes`

Default values:

- `Source`: `Website Form`
- `Status`: `New Lead`
- `Follow up date`: blank
- `Notes`: blank
