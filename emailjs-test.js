// EmailJS Configuration Test
// Run this in your browser console to test your EmailJS setup

const testEmailJSConfig = () => {
  console.log("=== EmailJS Configuration Test ===");

  // Check environment variables
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  console.log("Service ID:", serviceId);
  console.log("Template ID:", templateId);
  console.log("Public Key:", publicKey);

  // Check if values are set
  const isServiceIdValid = serviceId && !serviceId.includes("your_service_id");
  const isTemplateIdValid =
    templateId && !templateId.includes("your_template_id");
  const isPublicKeyValid = publicKey && !publicKey.includes("your_public_key");

  console.log("Service ID Valid:", isServiceIdValid);
  console.log("Template ID Valid:", isTemplateIdValid);
  console.log("Public Key Valid:", isPublicKeyValid);

  if (isServiceIdValid && isTemplateIdValid && isPublicKeyValid) {
    console.log("✅ All configuration values appear to be set correctly!");
    return true;
  } else {
    console.log(
      "❌ Some configuration values need to be updated in .env.local"
    );
    return false;
  }
};

// Test the configuration
testEmailJSConfig();

// How to get real EmailJS values:
console.log(`
📋 How to get your EmailJS values:

1. Go to https://dashboard.emailjs.com/
2. Login to your account

3. For Service ID:
   - Go to "Email Services"
   - Find your service (Gmail, Outlook, etc.)
   - Copy the Service ID (starts with 'service_')

4. For Template ID:
   - Go to "Email Templates"
   - Find your template
   - Copy the Template ID (starts with 'template_')

5. For Public Key:
   - Go to "Account" → "General"
   - Find "Public Key" or "User ID"
   - Copy the key (usually alphanumeric)

6. Update your .env.local file with these values
7. Restart your development server (npm run dev)
`);
