import { Resend } from 'resend';
import { NextRequest, NextResponse } from 'next/server';

interface AuditRequest {
  name: string;
  email: string;
  storeUrl: string;
  revenue: string;
  challenges: string[];
  currentAds: string;
  emailTool: string;
  additionalContext: string;
}

// Basic spam protection
function isSpam(data: AuditRequest): boolean {
  const spamPatterns = [
    /\[url=/i,
    /\[link=/i,
    /<a\s+href/i,
    /viagra|cialis|casino|poker|lottery/i,
  ];

  const checkFields = [data.name, data.email, data.storeUrl, data.additionalContext];

  return checkFields.some(field =>
    spamPatterns.some(pattern => pattern.test(field || ''))
  );
}

export async function POST(request: NextRequest) {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'speedocode.systems@gmail.com';
    const FROM_EMAIL = process.env.FROM_EMAIL || 'Growtix <onboarding@resend.dev>';

    const body = await request.json() as AuditRequest;

    // Validate required fields
    if (!body.name || !body.email || !body.storeUrl || !body.revenue) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Spam protection
    if (isSpam(body)) {
      return NextResponse.json({ success: true });
    }

    const challengesList = Array.isArray(body.challenges) && body.challenges.length > 0
      ? body.challenges.map(c => `<li>${c}</li>`).join('')
      : '<li>None selected</li>';

    // Send notification email to admin
    await resend.emails.send({
      from: FROM_EMAIL,
      to: ADMIN_EMAIL,
      subject: `New Growth Audit Request from ${body.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #5EBB47;">New Free Growth Audit Request</h2>
          
          <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Name:</strong> ${body.name}</p>
            <p><strong>Email:</strong> ${body.email}</p>
            <p><strong>Store URL:</strong> <a href="${body.storeUrl}">${body.storeUrl}</a></p>
            <p><strong>Monthly Revenue:</strong> ${body.revenue}</p>
            <p><strong>Biggest Challenges:</strong></p>
            <ul>${challengesList}</ul>
            ${body.currentAds ? `<p><strong>Running Ads:</strong> ${body.currentAds}</p>` : ''}
            ${body.emailTool ? `<p><strong>Email Marketing Tool:</strong> ${body.emailTool}</p>` : ''}
            ${body.additionalContext ? `<p><strong>Additional Context:</strong> ${body.additionalContext}</p>` : ''}
          </div>
          
          <p style="color: #64748b; font-size: 12px;">
            Submitted at: ${new Date().toISOString()}
          </p>
        </div>
      `,
    });

    // Send confirmation email to user
    await resend.emails.send({
      from: FROM_EMAIL,
      to: body.email,
      subject: 'We received your Growth Audit request — Growtix',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #5EBB47;">Thanks, ${body.name}! We're on it.</h2>
          
          <p>We've received your free Shopify Growth Audit request and our team will review your store within <strong>24 hours</strong>.</p>
          
          <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0;">What happens next?</h3>
            <ul style="color: #475569;">
              <li>Our team reviews your store and your challenges</li>
              <li>We prepare a personalised growth roadmap</li>
              <li>You receive specific, actionable recommendations — no fluff</li>
            </ul>
          </div>
          
          <p>Best regards,<br/>
          <strong>The Growtix Team</strong></p>
          
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 30px 0;" />
          
          <p style="color: #94a3b8; font-size: 12px;">
            This is an automated confirmation. If you have questions, reach us at speedocode.systems@gmail.com
          </p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error('Email sending error:', error);
    return NextResponse.json(
      { error: 'Failed to send email' },
      { status: 500 }
    );
  }
}
