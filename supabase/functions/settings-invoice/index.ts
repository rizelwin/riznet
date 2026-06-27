import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { corsHeaders, handleCors } from '../_shared/cors.ts';
import { handleError } from '../_shared/errors.ts';

serve(async (req) => {
  const corsResponse = handleCors(req);
  if (corsResponse) return corsResponse;

  try {
    const body = await req.json();
    const {
      invoice_number,
      queue_number,
      reference,
      plan,
      amount,
      sender_name,
      sender_phone,
      payment_method,
      created_at,
    } = body;

    if (!invoice_number || !plan || !amount) {
      throw new Error('Missing required fields');
    }

    const formattedAmount = typeof amount === 'number'
      ? amount.toLocaleString('id-ID')
      : amount;

    const createdAt = created_at
      ? new Date(created_at).toLocaleString('id-ID', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        })
      : new Date().toLocaleString('id-ID');

    const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Invoice ${invoice_number}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: #f5f5f5;
      padding: 40px 20px;
      color: #1a1a1a;
    }
    .invoice-container {
      max-width: 800px;
      margin: 0 auto;
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.08);
      overflow: hidden;
    }
    .header {
      background: linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%);
      color: white;
      padding: 40px;
    }
    .logo { font-size: 32px; font-weight: 800; }
    .content { padding: 40px; }
    .total { font-size: 24px; font-weight: 700; color: #06b6d4; }
  </style>
</head>
<body>
  <div class="invoice-container">
    <div class="header">
      <div class="logo">Riz.Net</div>
      <h1>INVOICE ${invoice_number}</h1>
    </div>
    <div class="content">
      <p><strong>Customer:</strong> ${sender_name || 'Customer'}</p>
      <p><strong>Plan:</strong> ${plan.toUpperCase()}</p>
      <p><strong>Amount:</strong> Rp ${formattedAmount}</p>
      <p><strong>Date:</strong> ${createdAt}</p>
      <p class="total">Total: Rp ${formattedAmount}</p>
    </div>
  </div>
</body>
</html>`;

    return new Response(html, {
      headers: {
        ...corsHeaders,
        'Content-Type': 'text/html; charset=utf-8',
      },
    });
  } catch (error) {
    return handleError(error);
  }
});
