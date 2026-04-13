import { TRPCError } from "@trpc/server";
import { ENV } from "./env";

export type EmailPayload = {
  to: string;
  subject: string;
  html: string;
};

const buildEndpointUrl = (baseUrl: string): string => {
  const normalizedBase = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
  return new URL("webdevtoken.v1.WebDevService/SendEmail", normalizedBase).toString();
};

const validatePayload = (input: EmailPayload): EmailPayload => {
  if (!input.to || !input.to.includes("@")) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Valid recipient email is required.",
    });
  }
  if (!input.subject || input.subject.trim().length === 0) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Email subject is required.",
    });
  }
  if (!input.html || input.html.trim().length === 0) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Email HTML content is required.",
    });
  }

  return {
    to: input.to.trim(),
    subject: input.subject.trim(),
    html: input.html.trim(),
  };
};

/**
 * Send an email through the Manus Forge email service.
 * Returns `true` if the email was sent successfully, `false` if the service is unavailable.
 */
export async function sendEmail(payload: EmailPayload): Promise<boolean> {
  const validatedPayload = validatePayload(payload);

  if (!ENV.forgeApiUrl) {
    console.error("[Email] Email service URL is not configured");
    return false;
  }

  if (!ENV.forgeApiKey) {
    console.error("[Email] Email service API key is not configured");
    return false;
  }

  const endpoint = buildEndpointUrl(ENV.forgeApiUrl);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        accept: "application/json",
        authorization: `Bearer ${ENV.forgeApiKey}`,
        "content-type": "application/json",
        "connect-protocol-version": "1",
      },
      body: JSON.stringify(validatedPayload),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      console.error(
        `[Email] Failed to send email to ${validatedPayload.to} (${response.status} ${response.statusText})${
          detail ? `: ${detail}` : ""
        }`
      );
      return false;
    }

    console.log(`[Email] Successfully sent email to ${validatedPayload.to}`);
    return true;
  } catch (error) {
    console.error("[Email] Error calling email service:", error);
    return false;
  }
}

/**
 * Generate a Marvel Rivals themed password reset email HTML
 */
export function generatePasswordResetEmailHTML(resetUrl: string, displayName: string): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reset Your Password - Marvel Rivals Tracker</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
      margin: 0;
      padding: 20px;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      background: #1f1f1f;
      border: 2px solid #dc2626;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 20px 60px rgba(220, 38, 38, 0.3);
    }
    .header {
      background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%);
      padding: 40px 20px;
      text-align: center;
      border-bottom: 3px solid #fbbf24;
    }
    .header h1 {
      margin: 0;
      color: #fff;
      font-size: 28px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .header p {
      margin: 8px 0 0 0;
      color: #fef3c7;
      font-size: 14px;
    }
    .content {
      padding: 40px 30px;
      color: #e5e7eb;
    }
    .greeting {
      font-size: 16px;
      margin-bottom: 20px;
      color: #f3f4f6;
    }
    .message {
      font-size: 14px;
      line-height: 1.6;
      color: #d1d5db;
      margin-bottom: 30px;
    }
    .button-container {
      text-align: center;
      margin: 40px 0;
    }
    .reset-button {
      display: inline-block;
      background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%);
      color: #fff;
      padding: 14px 40px;
      border-radius: 6px;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      border: 2px solid #fbbf24;
      transition: all 0.3s ease;
    }
    .reset-button:hover {
      background: linear-gradient(135deg, #991b1b 0%, #7f1d1d 100%);
      transform: translateY(-2px);
      box-shadow: 0 10px 25px rgba(220, 38, 38, 0.4);
    }
    .fallback-link {
      font-size: 12px;
      color: #9ca3af;
      margin-top: 15px;
      word-break: break-all;
    }
    .fallback-link a {
      color: #fbbf24;
      text-decoration: none;
    }
    .expiry-warning {
      background: rgba(220, 38, 38, 0.1);
      border-left: 4px solid #dc2626;
      padding: 15px;
      margin: 30px 0;
      border-radius: 4px;
      font-size: 13px;
      color: #fecaca;
    }
    .footer {
      background: #0f0f0f;
      padding: 20px;
      text-align: center;
      border-top: 1px solid #404040;
      font-size: 12px;
      color: #6b7280;
    }
    .footer p {
      margin: 5px 0;
    }
    .accent {
      color: #fbbf24;
      font-weight: 600;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🎮 RIVALS TRACKER</h1>
      <p>Password Reset</p>
    </div>
    
    <div class="content">
      <div class="greeting">
        Hey <span class="accent">${displayName || "Player"}</span>! 👋
      </div>
      
      <div class="message">
        We received a request to reset your password for your Marvel Rivals Proficiency Tracker account. 
        Click the button below to create a new password.
      </div>
      
      <div class="button-container">
        <a href="${resetUrl}" class="reset-button">Reset Your Password</a>
      </div>
      
      <div class="fallback-link">
        Or copy and paste this link in your browser:<br>
        <a href="${resetUrl}">${resetUrl}</a>
      </div>
      
      <div class="expiry-warning">
        ⏱️ <strong>This link expires in 1 hour.</strong> If you didn't request this reset, you can safely ignore this email.
      </div>
      
      <div class="message" style="margin-top: 30px; font-size: 13px; color: #9ca3af;">
        Need help? Make sure you're using the correct email address associated with your tracker account.
        If you continue to have issues, please try requesting a new password reset link.
      </div>
    </div>
    
    <div class="footer">
      <p><strong>Marvel Rivals Proficiency Tracker</strong></p>
      <p>Track your hero levels and compete with your community</p>
      <p style="margin-top: 10px; color: #4b5563;">© 2026 Marvel Rivals Tracker. All rights reserved.</p>
    </div>
  </div>
</body>
</html>
  `.trim();
}
