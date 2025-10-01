import { PrismaClient, Role } from '@prisma/client';

const db = new PrismaClient();

async function seedDatabase(): Promise<void> {
  console.log('Comenzando la carga inicial de datos...');

  // Lista de tenants a crear según referencia
  const listaTenants = [
    { id: 1, name: 'Tech Solutions' },
    { id: 2, name: 'Marketing Pro' },
    { id: 3, name: 'Consulting Exp' },
  ];

  for (const tenantItem of listaTenants) {
    // Upsert: crea el tenant si no existe, si existe no hace cambios
    const tenantCreado = await db.tenat.upsert({
      where: { ID: tenantItem.id },
      update: {},
      create: {
        name: tenantItem.name,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    });

    // Generar dos cuentas de usuario por cada tenant
    const cuentas = [
      {
        email: `admin_${tenantCreado.ID}@example.com`,
        name: `Admin ${tenantCreado.name}`,
        password: 'admin123',
        telephone: '8888-0000',
        role: Role.ADMIN,
        tenatID: tenantCreado.ID,
      },
      {
        email: `user_${tenantCreado.ID}@example.com`,
        name: `User ${tenantCreado.name}`,
        password: 'user123',
        telephone: '8888-6666',
        role: Role.USER,
        tenatID: tenantCreado.ID,
      },
    ];

    for (const cuenta of cuentas) {
      await db.user.upsert({
        where: { email: cuenta.email },
        update: {},
        create: cuenta,
      });
    }
  }

  console.log('Todo bien');
}

seedDatabase()
  .catch((error) => {
    console.error('Algo malo paso:', error);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
