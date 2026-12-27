import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.4';
import { corsHeaders } from '../_shared/cors.ts';

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      throw new Error('Missing authorization header');
    }

    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      }
    );

    const { data: { user } } = await supabaseAdmin.auth.getUser(authHeader);
    if (!user) {
      throw new Error('Unauthorized');
    }

    const { 
      invoice_number, 
      customer_name, 
      customer_email, 
      customer_phone, 
      customer_address,
      items, 
      subtotal, 
      tax, 
      discount, 
      total, 
      notes,
      due_date 
    } = await req.json();

    // Validate
    if (!invoice_number || !customer_name || !customer_email) {
      throw new Error('Invoice number, customer name, and email are required');
    }

    if (!items || items.length === 0) {
      throw new Error('At least one item is required');
    }

    if (total <= 0) {
      throw new Error('Total must be greater than 0');
    }

    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Invoice ${invoice_number}</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 40px; }
    .header { border-bottom: 2px solid #333; padding-bottom: 20px; margin-bottom: 30px; }
    .invoice-title { font-size: 32px; font-weight: bold; color: #333; }
    .info { margin-bottom: 30px; }
    .info-row { margin: 5px 0; }
    table { width: 100%; border-collapse: collapse; margin: 30px 0; }
    th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
    th { background-color: #f5f5f5; font-weight: bold; }
    .total { text-align: right; font-size: 18px; font-weight: bold; margin-top: 20px; }
    .footer { margin-top: 50px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 12px; color: #666; }
  </style>
</head>
<body>
  <div class="header">
    <div class="invoice-title">INVOICE</div>
    <div>${invoice_number}</div>
  </div>
  
  <div class="info">
    <div class="info-row"><strong>Bill To:</strong></div>
    <div class="info-row">${customer_name}</div>
    <div class="info-row">${customer_email}</div>
    ${customer_phone ? `<div class="info-row">${customer_phone}</div>` : ''}
    ${customer_address ? `<div class="info-row">${customer_address}</div>` : ''}
  </div>

  <table>
    <thead>
      <tr>
        <th>Description</th>
        <th>Quantity</th>
        <th>Price</th>
        <th>Total</th>
      </tr>
    </thead>
    <tbody>
      ${items.map((item: any) => `
        <tr>
          <td>${item.description}</td>
          <td>${item.quantity}</td>
          <td>Rp ${item.price.toLocaleString()}</td>
          <td>Rp ${(item.quantity * item.price).toLocaleString()}</td>
        </tr>
      `).join('')}
    </tbody>
  </table>

  <div class="total">
    ${tax ? `<div>Tax: Rp ${tax.toLocaleString()}</div>` : ''}
    ${discount ? `<div>Discount: -Rp ${discount.toLocaleString()}</div>` : ''}
    <div>Subtotal: Rp ${subtotal.toLocaleString()}</div>
    <div style="color: #007bff; font-size: 24px;">Total: Rp ${total.toLocaleString()}</div>
  </div>

  ${due_date ? `<div style="margin-top: 20px;"><strong>Due Date:</strong> ${due_date}</div>` : ''}
  ${notes ? `<div style="margin-top: 20px;"><strong>Notes:</strong> ${notes}</div>` : ''}

  <div class="footer">
    <div>Riz.Net Official - Professional IT Services</div>
    <div>Jl. Melati No.10, Central Jakarta</div>
    <div>WhatsApp: +62 822-5766-0240</div>
    <div>Thank you for your business!</div>
  </div>
</body>
</html>
    `;

    return new Response(htmlContent, {
      headers: { 
        ...corsHeaders, 
        'Content-Type': 'text/html',
        'Content-Disposition': `attachment; filename="invoice-${invoice_number}.html"`
      }
    });
  } catch (error: any) {
    console.error('Error in invoice function:', error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message 
      }),
      { 
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});