// This component represents the welcome email/message template
// that would be sent to subscribers in a production environment

export const getWelcomeEmailContent = (subscriberEmail: string) => {
  return {
    from: "nicholasfcooper@gmail.com",
    to: subscriberEmail,
    subject: "Welcome to NECS 2026! 🎮",
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Welcome to NECS 2026</title>
        </head>
        <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #0f172a;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #0f172a;">
            <tr>
              <td align="center" style="padding: 40px 20px;">
                <table width="600" cellpadding="0" cellspacing="0" style="background: linear-gradient(135deg, #1e293b 0%, #334155 100%); border-radius: 16px; overflow: hidden; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);">
                  
                  <!-- Header -->
                  <tr>
                    <td style="background: linear-gradient(90deg, #06b6d4, #3b82f6, #a855f7); padding: 40px; text-align: center;">
                      <h1 style="margin: 0; color: #ffffff; font-size: 32px; font-weight: bold;">
                        NECS 2026
                      </h1>
                      <p style="margin: 10px 0 0 0; color: rgba(255, 255, 255, 0.9); font-size: 16px;">
                        National Esports Championship Series
                      </p>
                    </td>
                  </tr>
                  
                  <!-- Welcome Message -->
                  <tr>
                    <td style="padding: 40px;">
                      <h2 style="margin: 0 0 20px 0; color: #ffffff; font-size: 24px;">
                        Welcome to the Championship! 🎉
                      </h2>
                      <p style="margin: 0 0 20px 0; color: #cbd5e1; font-size: 16px; line-height: 1.6;">
                        Thank you for signing up for National Esports Championship Series 2026 updates!
                      </p>
                      <p style="margin: 0 0 30px 0; color: #cbd5e1; font-size: 16px; line-height: 1.6;">
                        You'll receive exclusive notifications about:
                      </p>
                      
                      <!-- Features List -->
                      <table width="100%" cellpadding="0" cellspacing="0">
                        <tr>
                          <td style="padding: 12px 0;">
                            <span style="display: inline-block; width: 8px; height: 8px; background: #06b6d4; border-radius: 50%; margin-right: 12px;"></span>
                            <span style="color: #cbd5e1; font-size: 15px;">Tournament announcements and schedules</span>
                          </td>
                        </tr>
                        <tr>
                          <td style="padding: 12px 0;">
                            <span style="display: inline-block; width: 8px; height: 8px; background: #a855f7; border-radius: 50%; margin-right: 12px;"></span>
                            <span style="color: #cbd5e1; font-size: 15px;">Team reveals and player updates</span>
                          </td>
                        </tr>
                        <tr>
                          <td style="padding: 12px 0;">
                            <span style="display: inline-block; width: 8px; height: 8px; background: #3b82f6; border-radius: 50%; margin-right: 12px;"></span>
                            <span style="color: #cbd5e1; font-size: 15px;">Ticket sales and special promotions</span>
                          </td>
                        </tr>
                        <tr>
                          <td style="padding: 12px 0;">
                            <span style="display: inline-block; width: 8px; height: 8px; background: #ec4899; border-radius: 50%; margin-right: 12px;"></span>
                            <span style="color: #cbd5e1; font-size: 15px;">Livestream schedules and VOD releases</span>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                  
                  <!-- Event Details -->
                  <tr>
                    <td style="padding: 0 40px 40px 40px;">
                      <div style="background: rgba(6, 182, 212, 0.1); border: 1px solid rgba(6, 182, 212, 0.3); border-radius: 12px; padding: 24px;">
                        <h3 style="margin: 0 0 16px 0; color: #ffffff; font-size: 18px;">
                          Event Details
                        </h3>
                        <table width="100%" cellpadding="0" cellspacing="0">
                          <tr>
                            <td width="50%" style="padding: 8px 0;">
                              <p style="margin: 0; color: #94a3b8; font-size: 13px;">Dates</p>
                              <p style="margin: 4px 0 0 0; color: #ffffff; font-size: 15px; font-weight: 600;">May 6-10, 2026</p>
                            </td>
                            <td width="50%" style="padding: 8px 0;">
                              <p style="margin: 0; color: #94a3b8; font-size: 13px;">Location</p>
                              <p style="margin: 4px 0 0 0; color: #ffffff; font-size: 15px; font-weight: 600;">Nashville, TN</p>
                            </td>
                          </tr>
                        </table>
                        <div style="margin-top: 16px;">
                          <p style="margin: 0 0 8px 0; color: #94a3b8; font-size: 13px;">Featured Games</p>
                          <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                            <span style="display: inline-block; padding: 6px 12px; background: #1e293b; border-radius: 6px; color: #06b6d4; font-size: 12px; font-weight: 600;">Tactical Strike</span>
                            <span style="display: inline-block; padding: 6px 12px; background: #1e293b; border-radius: 6px; color: #a855f7; font-size: 12px; font-weight: 600;">Rocket Soccer</span>
                            <span style="display: inline-block; padding: 6px 12px; background: #1e293b; border-radius: 6px; color: #3b82f6; font-size: 12px; font-weight: 600;">Smash Guys</span>
                            <span style="display: inline-block; padding: 6px 12px; background: #1e293b; border-radius: 6px; color: #ec4899; font-size: 12px; font-weight: 600;">Bash Royal</span>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                  
                  <!-- Contact Section -->
                  <tr>
                    <td style="padding: 0 40px 40px 40px;">
                      <div style="border-top: 1px solid rgba(148, 163, 184, 0.2); padding-top: 24px;">
                        <p style="margin: 0 0 16px 0; color: #94a3b8; font-size: 14px;">
                          Questions or need help?
                        </p>
                        <p style="margin: 0 0 8px 0;">
                          <a href="mailto:nicholasfcooper@gmail.com" style="color: #06b6d4; text-decoration: none; font-size: 14px;">
                            📧 nicholasfcooper@gmail.com
                          </a>
                        </p>
                        <p style="margin: 0;">
                          <a href="tel:406-920-5326" style="color: #a855f7; text-decoration: none; font-size: 14px;">
                            📱 406-920-5326
                          </a>
                        </p>
                      </div>
                    </td>
                  </tr>
                  
                  <!-- Footer -->
                  <tr>
                    <td style="background: #0f172a; padding: 24px 40px; text-align: center;">
                      <p style="margin: 0; color: #64748b; font-size: 12px;">
                        © 2026 National Esports Championship Series. All rights reserved.
                      </p>
                      <p style="margin: 8px 0 0 0; color: #64748b; font-size: 11px;">
                        You're receiving this email because you signed up for NECS 2026 updates.
                      </p>
                    </td>
                  </tr>
                  
                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `,
    text: `
Welcome to NECS 2026!

Thank you for signing up for National Esports Championship Series 2026 updates!

You'll receive exclusive notifications about:
• Tournament announcements and schedules
• Team reveals and player updates
• Ticket sales and special promotions
• Livestream schedules and VOD releases

EVENT DETAILS
Dates: May 6-10, 2026
Location: Nashville, TN
Games: Tactical Strike, Rocket Soccer, Smash Guys, Bash Royal

Questions or need help?
Email: nicholasfcooper@gmail.com
Phone: 406-920-5326

Best regards,
NECS 2026 Team

---
© 2026 National Esports Championship Series. All rights reserved.
You're receiving this email because you signed up for NECS 2026 updates.
    `
  };
};

export const getWelcomeSMSContent = (subscriberPhone: string) => {
  return {
    from: "406-920-5326",
    to: subscriberPhone,
    body: "Welcome to NECS 2026! 🎮 Thank you for signing up. You'll receive exclusive updates about the tournament May 6-10 in Nashville featuring Tactical Strike, Rocket Soccer, Smash Guys & Bash Royal. Questions? Email nicholasfcooper@gmail.com or call 406-920-5326"
  };
};