import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const category = searchParams.get('category')

    // Récupère tous les artisans vérifiés avec leurs relations
    const artisans = await prisma.artisan.findMany({
      where: {
        user: { role: 'artisan' },
        isVerified: true,
      },
      include: {
        user: {
          select: { id: true, firstName: true, lastName: true, avatarUrl: true },
        },
        categories: { include: { category: true } },
        interventionZones: true,
      },
    })

    // Si une catégorie est spécifiée, on filtre en mémoire (insensible à la casse)
    let filtered = artisans
    if (category) {
      const catLower = category.toLowerCase()
      filtered = artisans.filter((a) =>
        a.categories.some((c) => c.category.name.toLowerCase().includes(catLower))
      )
    }

    const result = filtered.map((a) => ({
      id: a.userId,
      userId: a.userId,
      name: `${a.user.firstName} ${a.user.lastName}`,
      user: {
        firstName: a.user.firstName,
        lastName: a.user.lastName,
        avatarUrl: a.user.avatarUrl,
      },
      companyName: a.companyName,
      categories: a.categories.map((c) => c.category.name),
      avgRating: a.avgRating,
      totalReviews: a.totalReviews,
      verified: a.isVerified,
      isVerified: a.isVerified,
      interventionZones: a.interventionZones,
    }))

    return NextResponse.json(result)
  } catch (error) {
    console.error('API Artisans Error:', error)
    return NextResponse.json(
      { error: 'Erreur serveur', details: error instanceof Error ? error.message : 'Unknown' },
      { status: 500 }
    )
  }
}