import { Resend } from 'resend';
import config from './config.js';

const resend = new Resend(config.RESEND_KEY);

async function sendConfirmation(to, firstName) {
  const html = `<h4>Hello ${firstName}!</h4>
    <p>Thank you for signing up to the auth-test service!</p>`;

  const { data, error } = await resend.emails.send({
    from: 'Auth-demo notifications <auth-demo@notification.mavirgil.com>',
    to: [to],
    subject: `Signup confirmation`,
    html: html,
  });

  return error ?? data;
}

export default {
  sendConfirmation,
}
