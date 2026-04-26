import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyToken } from '@/lib/auth';

export async function PATCH(req: NextRequest) {
  try {
    // 1. Récupération du token
    const authHeader = req.headers.get('authorization');
    console.log('Authorization header:', authHeader);

    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Token manquant' }, { status: 401 });
    }

    const token = authHeader.split(' ')[1];
    console.log('Token reçu:', token);

    // 2. Vérification du token
    let decoded;
    try {
      decoded = verifyToken(token);
      console.log('Token décodé:', decoded);
    } catch (err) {
      console.error('Erreur de vérification du token:', err);
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    // 3. Extraction de l'identifiant (accepte id ou userId)
    const userId = decoded?.id || decoded?.userId;
    if (!userId) {
      console.error('Token décodé ne contient ni id ni userId:', decoded);
      return NextResponse.json({ error: 'Token invalide (pas d’id)' }, { status: 401 });
    }

    // 4. Mise à jour du profil
    const { firstName, lastName, phone, avatarUrl } = await req.json();

    const updated = await prisma.user.update({
      where: { id: userId },
      data: {
        firstName: firstName || undefined,
        lastName: lastName || undefined,
        phone: phone || undefined,
        avatarUrl: avatarUrl || undefined,
      },
    });

    // 5. Réponse
    return NextResponse.json({
      user: {
        id: updated.id,
        email: updated.email,
        firstName: updated.firstName,
        lastName: updated.lastName,
        phone: updated.phone,
        avatarUrl: updated.avatarUrl,
      },
    });
  } catch (error) {
    console.error('Update profile error:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}