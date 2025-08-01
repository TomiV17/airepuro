import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  try {
    const data = req.body;

    await resend.emails.send({
      from: 'Aire Puro <tomasvvillalba@gmail.com>',
      to: 'quiercuando@gmail.com',
      subject: 'Nuevo pedido desde Aire Puro',
      html: `<pre>${JSON.stringify(data, null, 2)}</pre>`,
    });

    res.status(200).json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
