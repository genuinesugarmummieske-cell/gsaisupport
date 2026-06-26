interface SendEmailInput {
    to: string;
    subject: string;
    html: string;
}

export async function sendGsEmail({ to, subject, html }: SendEmailInput): Promise<boolean> {
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.RESEND_FROM_EMAIL || 'Genuine Sugar Mummies <no-reply@genuinesugarmummies.co.ke>';

    if (!apiKey) {
        console.warn('RESEND_API_KEY is not configured. Email skipped:', subject);
        return false;
    }

    const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ from, to, subject, html }),
    });

    if (!response.ok) {
        const text = await response.text().catch(() => '');
        console.error('Resend email failed:', response.status, text);
        return false;
    }

    return true;
}

export function gsEmailShell(content: string): string {
    return `
<!doctype html>
<html>
  <body style="margin:0;background:#f6f7fb;font-family:Arial,Helvetica,sans-serif;color:#172033;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:28px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background:#ffffff;border:1px solid #e7eaf0;border-radius:16px;overflow:hidden;">
            <tr>
              <td style="padding:26px 28px;background:linear-gradient(135deg,#0ea5a4,#f59e0b);color:#ffffff;">
                <div style="width:52px;height:52px;border-radius:16px;background:#ffffff;color:#0f766e;font-weight:900;display:inline-flex;align-items:center;justify-content:center;font-size:22px;line-height:52px;text-align:center;">GS</div>
                <h1 style="margin:14px 0 0;font-size:22px;line-height:1.25;">Genuine Sugar Mummies</h1>
                <p style="margin:6px 0 0;font-size:14px;opacity:.94;">Official Admin Mary G support</p>
              </td>
            </tr>
            <tr>
              <td style="padding:28px;font-size:15px;line-height:1.65;">
                ${content}
              </td>
            </tr>
            <tr>
              <td style="padding:18px 28px;background:#f8fafc;border-top:1px solid #e7eaf0;font-size:12px;color:#64748b;">
                Only trust official GS links: genuinesugarmummies.co.ke and genuinesugarmummies.com.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}
