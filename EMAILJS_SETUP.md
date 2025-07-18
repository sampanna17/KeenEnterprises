# EmailJS Setup Instructions

To get the contact form working, you need to set up EmailJS. Follow these steps:

## 1. Create EmailJS Account

1. Go to [EmailJS.com](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

## 2. Create Email Service

1. In your EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup instructions for your provider
5. Note down your **Service ID**

## 3. Create Email Template

1. Go to "Email Templates" in your dashboard
2. Click "Create New Template"
3. Use this template structure:

```
Subject: New Contact Form Submission from {{from_name}}

From: {{from_name}} ({{from_email}})
Phone: {{phone}}
Project Type: {{project_type}}
Budget: {{budget}}
Timeline: {{timeline}}

Message:
{{message}}

---
Sent via Keen Enterprise Contact Form
```

4. Save the template and note down your **Template ID**

## 4. Get Public Key

1. Go to "Account" → "General"
2. Find your **Public Key** (also called User ID)

## 5. Update Environment Variables

1. Open the `.env.local` file in your project root
2. Replace the placeholder values:

```env
VITE_EMAILJS_SERVICE_ID=your_actual_service_id
VITE_EMAILJS_TEMPLATE_ID=your_actual_template_id
VITE_EMAILJS_PUBLIC_KEY=your_actual_public_key
```

## 6. Restart Development Server

After updating the environment variables, restart your development server:

```bash
npm run dev
```

## Troubleshooting

### 400 Error

- Double-check all your IDs are correct
- Make sure template variable names match ({{from_name}}, {{from_email}}, etc.)
- Verify your email service is properly connected

### 403 Error

- Check if your domain is allowed in EmailJS settings
- For development, add `localhost` to allowed domains

### Network Errors

- Check your internet connection
- Verify EmailJS service status

## Testing

1. Fill out the contact form
2. Check the browser console for any errors
3. Check your email for the received message
4. Verify the success message appears

For more help, visit the [EmailJS Documentation](https://www.emailjs.com/docs/).
