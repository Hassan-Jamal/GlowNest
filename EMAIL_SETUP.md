# Email Setup Guide for Contact Form

The contact form is now configured to send emails to **hassanjamal6577987@gmail.com** when users submit messages.

## Setup Instructions

### Option 1: Using Gmail (Recommended)

1. **Enable 2-Factor Authentication** on your Gmail account
   - Go to your Google Account: https://myaccount.google.com/
   - Navigate to Security → 2-Step Verification
   - Enable 2-Step Verification if not already enabled

2. **Generate an App Password**
   - Go to: https://myaccount.google.com/apppasswords
   - Select "Mail" as the app
   - Select "Other (Custom name)" as the device
   - Enter "StyleZone Contact Form" as the name
   - Click "Generate"
   - **Copy the 16-character password** (you'll need this)

3. **Add to `.env.local` file:**
   ```env
   # Email Configuration (Gmail)
   EMAIL_USER=hassanjamal6577987@gmail.com
   EMAIL_PASS=your_16_character_app_password_here
   CONTACT_EMAIL=hassanjamal6577987@gmail.com
   ```

   Replace `your_16_character_app_password_here` with the app password you generated.

### Option 2: Using Custom SMTP Server

If you have a custom email server, you can use SMTP:

```env
# Email Configuration (Custom SMTP)
EMAIL_HOST=smtp.yourdomain.com
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=your_email@yourdomain.com
EMAIL_PASS=your_email_password
CONTACT_EMAIL=hassanjamal6577987@gmail.com
```

## Testing

1. Restart your development server after adding the environment variables:
   ```bash
   npm run dev
   ```

2. Go to the contact page and submit a test message

3. Check your email inbox at hassanjamal6577987@gmail.com

## Troubleshooting

### Email not being sent

1. **Check environment variables**: Make sure `.env.local` has the correct values
2. **Check server logs**: Look for email-related errors in the terminal
3. **Verify App Password**: If using Gmail, ensure the app password is correct (no spaces)
4. **Check spam folder**: Sometimes emails might go to spam

### "Email transporter not configured" warning

- This means the `EMAIL_USER` and `EMAIL_PASS` environment variables are not set
- Add them to your `.env.local` file and restart the server

### Gmail "Less secure app access" errors

- Use App Passwords instead of your regular Gmail password
- App Passwords are required for Gmail accounts with 2FA enabled

## Email Format

The emails sent will include:
- **Subject**: "New Contact Form Submission from [Name]"
- **From**: Your configured email address
- **To**: hassanjamal6577987@gmail.com (or value in CONTACT_EMAIL)
- **Reply-To**: The customer's email address (so you can reply directly)

The email includes:
- Customer's name
- Customer's email (clickable)
- Customer's phone (clickable)
- Customer's message
- Professional HTML formatting

## Important Notes

- The contact form will **always save to the database** even if email fails
- Email errors are logged but don't prevent the form submission from succeeding
- You can reply directly to the customer using the "Reply-To" field in the email

