import { NextRequest, NextResponse } from 'next/server';
import { saveParticipant } from '@/lib/supabase';
import { sendTicketConfirmationEmail } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { 
      name, 
      email, 
      phone, 
      ticketNumbers, 
      paymentMethod, 
      amountPaid 
    } = body;

    // Validar dados obrigatórios
    if (!name || !email || !ticketNumbers || !paymentMethod || !amountPaid) {
      return NextResponse.json(
        { error: 'Dados obrigatórios não fornecidos' },
        { status: 400 }
      );
    }

    // Salvar participante no banco de dados
    const participantData = {
      name,
      email,
      phone: phone || '',
      ticket_numbers: ticketNumbers,
      payment_method: paymentMethod,
      amount_paid: amountPaid,
      draw_date: '2025-12-25T20:00:00'
    };

    const savedParticipant = await saveParticipant(participantData);

    // Enviar email de confirmação
    try {
      await sendTicketConfirmationEmail({
        to: email,
        name,
        ticketNumbers,
        totalAmount: amountPaid,
        paymentMethod,
        drawDate: '25 de Dezembro de 2025 às 20h'
      });
    } catch (emailError) {
      console.error('Erro ao enviar email:', emailError);
      // Não falha a operação se o email não for enviado
    }

    return NextResponse.json({
      success: true,
      message: 'Participação registrada com sucesso!',
      participant: savedParticipant,
      ticketNumbers
    });

  } catch (error) {
    console.error('Erro ao processar compra:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}