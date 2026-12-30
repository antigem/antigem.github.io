---
title: "Keep private records and restore a backup"
sidebar: "Private Space"
description: "Create a protected space, store a login or note, manage quick unlock and recover your data on another phone."
updated: 3.0.0-beta.11
---

Open **Pages → Private Space**. If you can't see it on your navigation strip, use the [Pages overview](/docs/using-the-app/main-screen/#find-a-page-missing-from-the-bar). The page is protected against screenshots and screen recording. A blank capture is expected. Follow the labels on your own device and keep your passwords, recovery key and records out of chats and support requests.

![Private Space opens from Pages. Android protects the contents from screenshots.](/screens/b11-pages-list.webp "frame")

Private Space stores text records on this phone, including logins, API keys, secure notes, SSH keys and Wi-Fi details. The app provides no MCP tool for an agent to read these records. Saving an API key here does not configure an agent. To use a provider, open that agent's [provider setup](/docs/agents/bring-your-own-models/) and enter the credential only in the intended field.

## Create your space

1. Choose **Create Private Space**. If you're moving an existing space from a backup, choose **Restore from a backup** instead.
2. Enter a long, unique **Master password** and repeat it in **Type it again**. This build requires at least 12 characters, a **Strong** or **Very strong** rating and matching entries.
3. Tap **Create Private Space** and wait for encryption to finish.
4. On **Your recovery key**, write down the key and keep it somewhere secure away from the phone. **Save as file** requires an off-device location. Local storage can be readable by tools or programs. Avoid placing the key alongside the backup it unlocks.
5. Confirm **I saved my recovery key somewhere safe** only after checking that you can read it back. Tap **Continue**.
6. Set up **Quick unlock** if desired or choose **Done**. Try adding a harmless sample note before storing anything important.

**The recovery key is displayed only during setup or replacement.** Anyone with that key and a matching backup can open the backup. Keep a reliable record of your master password and recovery method.

## Add and find a record

1. Tap **+ → Secure note**. Give it a title such as *Test record* and a line of sample text. The **+** menu also offers **Login**, **API key**, **SSH key**, **Server / database**, **Card** and **Wi-Fi**.
2. Fill only the fields you need. Use **Add field** for another labeled value. Choose a hidden field for private values. Titles, tags and previews can appear in the unlocked list.
3. Add comma-separated **Tags** if useful. Tap **Save**. Open the item and tap the star to include it in **Favorites**.
4. Use **Search** to find titles, tags, notes and ordinary field values. Secret fields are excluded from search. Under **⋮**, choose **Sort by name** or **Sort by last change**.
5. Open the record and choose **Edit** to change it. **Old values**, when present, shows previous saved field values. Review what will be retained before sharing access to your device.

### Show or copy a field

Tap **Show** to reveal an individual value briefly and **Hide** when done. Tap the copy button beside the exact field you need. The quick copy button in the list selects the first filled hidden password or key field. If a record contains several secrets, open the item first.

Paste only into the intended app's private input. Under **Private Space → ⋮ → Settings → Clear copied items after**, choose a short timeout. The initial value is 30 seconds. Android versions and keyboards can differ in how long they retain clipboard history. Avoid copying when typing directly is practical.

### Generate a password

In a supported password field, tap **Password generator**. Choose length, capital and small letters, numbers, symbols and **Avoid look-alikes** if needed. Tap **New password** for another choice. **Use it** fills the field, then **Save** stores the record. Changing a saved password here alone cannot change the login on a website.

### Set up a 2FA code

When a service offers a two-factor setup key, enter its setup secret or `otpauth://` link in the **2FA secret** field of the appropriate login. Save, open the item and use the current code to finish the service's own confirmation. If you see an invalid-key message, check you entered the original setup secret rather than a short rotating code. Keep recovery options supplied by the service separately.

## Lock and unlock

Finish editing, close search and tap the lock, **Lock now**. The space also locks when the screen goes off. To change the delay after leaving the page or app, open **⋮ → Settings → Lock after leaving**. The initial delay is one minute. Choose **At once** for immediate locking when you leave.

Under **Unlock**, review these options.

- **Fingerprint** requires a compatible strong biometric, an enrolled fingerprint and a screen lock on supported Android versions. Enrolling another fingerprint can disable this shortcut. Use the master password and enable it again.
- **Quick PIN** requires supported Android 12 or later hardware. Enter 6 to 12 digits and confirm. Easy patterns are rejected. After five wrong attempts the quick PIN key is removed. Use your master password, then set a new PIN.
- **Ask for the master password every** sets the periodic check. It begins at 14 days. Fingerprint and PIN pause until you enter the master password.

PIN and fingerprint work only on the device where you enabled them. A backup needs the master password or recovery key that applied when it was made.

## Back up before changing phones

1. Unlock **Private Space → ⋮ → Settings → Backups → Create a backup**.
2. Enter your master password and tap **Choose where to save**. Select a destination you can access from another device.
3. Wait for **Backup saved** and check for the dated `.agspace` file in that location. Keep the file separate from the recovery key.
4. On the new phone, open **Private Space → Restore from a backup**. Select the backup and enter its master password, or choose **Use its recovery key instead**. Tap **Open**.
5. Check several records and reconfigure quick unlock on the new device. Keep the original space intact until you've confirmed recovery.

This backup is separate from [agent chats, Linux and project backups](/docs/power-features/backups/).

### Merge into a space you already use

Make a backup of the current space first. Open **Private Space → ⋮ → Settings → Restore or merge a backup**, select the file and unlock it. Review the backup date, item count and whether it came from this space.

- **Merge into my space** adds new items and uses the newer change for a matching record. Check the reported counts and review any changed records.
- **Replace everything** replaces the current item list with the backup's items. Items present only on this phone are deleted. Your current master password and recovery key stay in place. Read the typed confirmation closely before proceeding.

## Recover a password or replace a key

On the locked screen choose **Forgot the master password? Use the recovery key**. Enter the saved recovery key privately and tap **Unlock**. Choose a new master password and **Save**. The recovery key remains usable after this flow.

If you know the current password, use **⋮ → Settings → Change master password**. Review **Someone may know my old password** if the old password may have been exposed. Replacing the keys gives you a new recovery key and turns off fingerprint and PIN until you set them up again. **Make a new recovery key** also replaces the current key. Save the new key safely and make a new backup. Older backups retain their earlier credentials.

If neither the password nor the matching recovery key is available, there is no supported recovery route for that copy. **Lost both? Delete and start over** erases the space on this phone. It cannot recover its contents. Check for accessible backups before considering deletion.

## Recover a deleted item

An item's **⋮ → Move to trash** keeps it in **Trash** for 30 days. Choose **Trash → item → ⋮ → Restore** to return it. **Delete forever** and **Empty trash** permanently remove items from this space. Earlier backups can still contain them. Private Space trash is separate from the Files recycle bin.

For the app's explanation of these protections, open **Private Space → ⋮ → Settings → How Private Space is protected**. If you see an unexpected key-change warning, read the notice, review device and agent access and keep recovery materials private.
