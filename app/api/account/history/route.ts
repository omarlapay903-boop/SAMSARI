import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyToken } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
    }

    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token);
    if (!decoded?.id) {
      return NextResponse.json({ error: 'Token invalide' }, { status: 401 });
    }

    const requests = await prisma.serviceRequest.findMany({
      where: { clientId: decoded.id },
      include: {
        category: true,
        quotes: {
          include: {
            artisan: {
              include: { user: { select: { firstName: true, lastName: true } } },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    const history = requests
      .filter((req) => req.quotes.length > 0)
      .map((req) => ({
        id: req.id,
        artisanName: `${req.quotes[0].artisan.user.firstName} ${req.quotes[0].artisan.user.lastName}`,
        artisanId: req.quotes[0].artisanId,
        category: req.category.name,
        city: req.city,
        date: req.createdAt.toISOString(),
        status:
          req.status === 'completed'
            ? 'Terminé'
            : req.status === 'assigned'
            ? 'Réservé'
            : 'Devis reçu',
        amount: req.quotes[0].amount,
      }));

    return NextResponse.json(history);
  } catch (error) {
    console.error('History error:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}