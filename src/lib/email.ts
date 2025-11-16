import nodemailer from 'nodemailer';

// Configuração do transporter de email
const transporter = nodemailer.createTransporter({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export interface EmailData {
  to: string;
  name: string;
  ticketNumbers: string[];
  totalAmount: number;
  paymentMethod: string;
  drawDate: string;
}

export const sendTicketConfirmationEmail = async (emailData: EmailData) => {
  const { to, name, ticketNumbers, totalAmount, paymentMethod, drawDate } = emailData;

  const mailOptions = {
    from: process.env.SMTP_FROM || 'noreply@rifaportugal.com',
    to: to,
    subject: '🎉 Confirmação da sua participação na Mega Rifa de Natal!',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Confirmação de Participação - RifaPortugal</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #3B82F6, #8B5CF6); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px; }
          .ticket-numbers { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #3B82F6; }
          .number { display: inline-block; background: #3B82F6; color: white; padding: 8px 12px; margin: 4px; border-radius: 6px; font-weight: bold; }
          .info-box { background: #e3f2fd; padding: 15px; border-radius: 8px; margin: 15px 0; }
          .footer { text-align: center; margin-top: 30px; padding: 20px; color: #666; font-size: 12px; }
          .guarantee { background: #f1f8e9; padding: 15px; border-radius: 8px; margin: 15px 0; border-left: 4px solid #4caf50; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎄 MEGA RIFA DE NATAL</h1>
            <h2>Confirmação de Participação</h2>
          </div>
          
          <div class="content">
            <h3>Olá, ${name}!</h3>
            <p>Parabéns! Sua participação na <strong>Mega Rifa de Natal</strong> foi confirmada com sucesso!</p>
            
            <div class="ticket-numbers">
              <h4>🎫 Seus Números da Sorte:</h4>
              <div>
                ${ticketNumbers.map(number => `<span class="number">${number}</span>`).join('')}
              </div>
            </div>
            
            <div class="info-box">
              <h4>📋 Detalhes da sua participação:</h4>
              <ul>
                <li><strong>Quantidade de bilhetes:</strong> ${ticketNumbers.length}</li>
                <li><strong>Valor pago:</strong> €${totalAmount.toFixed(2)}</li>
                <li><strong>Método de pagamento:</strong> ${paymentMethod}</li>
                <li><strong>Data do sorteio:</strong> ${drawDate}</li>
              </ul>
            </div>
            
            <div class="guarantee">
              <h4>🛡️ Suas Garantias:</h4>
              <ul>
                <li>✅ Seus números foram arquivados em nosso banco de dados seguro</li>
                <li>✅ Sorteio 100% transparente no dia 25/12/2025 às 20h</li>
                <li>✅ Prêmios: iPhone 17 Pro Max + €1.500 em dinheiro</li>
                <li>✅ Entrega imediata dos prêmios ao ganhador</li>
              </ul>
            </div>
            
            <div class="info-box">
              <h4>🎁 Prêmios da Rifa:</h4>
              <p><strong>1º Prêmio:</strong> iPhone 17 Pro Max (256GB) - Valor: €1.449</p>
              <p><strong>2º Prêmio:</strong> €1.500 em dinheiro (transferência imediata)</p>
            </div>
            
            <p><strong>Importante:</strong> Guarde este email como comprovante da sua participação. Em caso de dúvidas, entre em contato conosco.</p>
            
            <p>Boa sorte e obrigado por participar!</p>
            
            <p><strong>Equipe RifaPortugal</strong><br>
            🎄 Realizando sonhos no Natal de 2025!</p>
          </div>
          
          <div class="footer">
            <p>Este é um email automático, não responda a esta mensagem.</p>
            <p>RifaPortugal - Sorteios transparentes e seguros</p>
            <p>Data de envio: ${new Date().toLocaleString('pt-PT')}</p>
          </div>
        </div>
      </body>
      </html>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Email enviado:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Erro ao enviar email:', error);
    throw error;
  }
};