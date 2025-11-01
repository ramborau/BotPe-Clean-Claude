/**
 * Database Seed File
 * Run with: npx prisma db seed
 */

import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seed...");

  // Clean existing data (be careful in production!)
  await prisma.activityLog.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.expense.deleteMany();
  await prisma.inventory.deleteMany();
  await prisma.invoice.deleteMany();
  await prisma.delivery.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.service.deleteMany();
  await prisma.address.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.storeStaff.deleteMany();
  await prisma.store.deleteMany();
  await prisma.subscription.deleteMany();
  await prisma.session.deleteMany();
  await prisma.user.deleteMany();
  await prisma.tenant.deleteMany();

  console.log("✅ Cleaned existing data");

  // Create Demo Tenant
  const tenant = await prisma.tenant.create({
    data: {
      name: "Demo Laundry Co.",
      slug: "demo-laundry",
      email: "admin@demolaundry.com",
      phone: "+91 98765 43210",
      address: "123 Main Street, Mumbai",
      currency: "INR",
      timezone: "Asia/Kolkata",
      status: "ACTIVE",
    },
  });

  console.log("✅ Created tenant:", tenant.name);

  // Hash password for demo users
  const hashedPassword = await bcrypt.hash("password123", 10);

  // Create Owner User
  const owner = await prisma.user.create({
    data: {
      tenantId: tenant.id,
      email: "owner@demolaundry.com",
      emailVerified: true,
      emailVerifiedAt: new Date(),
      password: hashedPassword,
      name: "John Doe",
      phone: "+91 98765 43210",
      role: "OWNER",
      status: "ACTIVE",
    },
  });

  // Create Admin User
  const admin = await prisma.user.create({
    data: {
      tenantId: tenant.id,
      email: "admin@demolaundry.com",
      emailVerified: true,
      emailVerifiedAt: new Date(),
      password: hashedPassword,
      name: "Jane Smith",
      phone: "+91 98765 43211",
      role: "ADMIN",
      status: "ACTIVE",
    },
  });

  // Create Staff User
  const staff = await prisma.user.create({
    data: {
      tenantId: tenant.id,
      email: "staff@demolaundry.com",
      emailVerified: true,
      emailVerifiedAt: new Date(),
      password: hashedPassword,
      name: "Mike Johnson",
      phone: "+91 98765 43212",
      role: "STAFF",
      status: "ACTIVE",
    },
  });

  // Create Driver
  const driver = await prisma.user.create({
    data: {
      tenantId: tenant.id,
      email: "driver@demolaundry.com",
      emailVerified: true,
      emailVerifiedAt: new Date(),
      password: hashedPassword,
      name: "Raj Kumar",
      phone: "+91 98765 43213",
      role: "DELIVERY_DRIVER",
      status: "ACTIVE",
    },
  });

  console.log("✅ Created users");

  // Create Subscription
  const subscription = await prisma.subscription.create({
    data: {
      tenantId: tenant.id,
      plan: "GROWTH",
      status: "ACTIVE",
      currentPeriodStart: new Date(),
      currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
    },
  });

  console.log("✅ Created subscription");

  // Create Stores
  const mainStore = await prisma.store.create({
    data: {
      tenantId: tenant.id,
      name: "Main Store",
      slug: "main-store",
      phone: "+91 22 1234 5678",
      email: "main@demolaundry.com",
      address: "123 Main Street",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400001",
      latitude: 19.076,
      longitude: 72.8777,
      status: "ACTIVE",
    },
  });

  const branchStore = await prisma.store.create({
    data: {
      tenantId: tenant.id,
      name: "Branch Store",
      slug: "branch-store",
      phone: "+91 22 1234 5679",
      email: "branch@demolaundry.com",
      address: "456 Park Avenue",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400002",
      latitude: 19.0896,
      longitude: 72.8656,
      status: "ACTIVE",
    },
  });

  console.log("✅ Created stores");

  // Assign staff to stores
  await prisma.storeStaff.createMany({
    data: [
      {
        storeId: mainStore.id,
        userId: admin.id,
        role: "MANAGER",
        isDefault: true,
      },
      {
        storeId: mainStore.id,
        userId: staff.id,
        role: "STAFF",
        isDefault: true,
      },
      {
        storeId: branchStore.id,
        userId: staff.id,
        role: "STAFF",
        isDefault: false,
      },
    ],
  });

  console.log("✅ Assigned staff to stores");

  // Create Services
  const services = await prisma.service.createMany({
    data: [
      {
        tenantId: tenant.id,
        name: "Shirt Wash & Iron",
        category: "LAUNDRY",
        unit: "PIECE",
        basePrice: 30,
        turnaround: 2,
        isActive: true,
      },
      {
        tenantId: tenant.id,
        name: "Jeans Wash",
        category: "LAUNDRY",
        unit: "PIECE",
        basePrice: 50,
        turnaround: 2,
        isActive: true,
      },
      {
        tenantId: tenant.id,
        name: "Suit Dry Clean",
        category: "DRY_CLEANING",
        unit: "PIECE",
        basePrice: 200,
        turnaround: 3,
        isActive: true,
      },
      {
        tenantId: tenant.id,
        name: "Saree Wash & Iron",
        category: "LAUNDRY",
        unit: "PIECE",
        basePrice: 80,
        turnaround: 2,
        isActive: true,
      },
      {
        tenantId: tenant.id,
        name: "Blanket Dry Clean",
        category: "DRY_CLEANING",
        unit: "PIECE",
        basePrice: 300,
        turnaround: 3,
        isActive: true,
      },
      {
        tenantId: tenant.id,
        name: "Iron Only",
        category: "IRONING",
        unit: "PIECE",
        basePrice: 15,
        turnaround: 1,
        isActive: true,
      },
      {
        tenantId: tenant.id,
        name: "Curtain Wash",
        category: "SPECIAL",
        unit: "KG",
        basePrice: 100,
        turnaround: 4,
        isActive: true,
      },
      {
        tenantId: tenant.id,
        name: "Alterations",
        category: "ALTERATIONS",
        unit: "PIECE",
        basePrice: 50,
        turnaround: 2,
        isActive: true,
      },
    ],
  });

  const allServices = await prisma.service.findMany({
    where: { tenantId: tenant.id },
  });

  console.log("✅ Created services");

  // Create Customers
  const customer1 = await prisma.customer.create({
    data: {
      tenantId: tenant.id,
      name: "Priya Sharma",
      email: "priya@example.com",
      phone: "+91 98765 11111",
      whatsapp: "+91 98765 11111",
      address: "A-101, Sunview Apartments, Andheri",
      city: "Mumbai",
      pincode: "400053",
      status: "ACTIVE",
    },
  });

  const customer2 = await prisma.customer.create({
    data: {
      tenantId: tenant.id,
      name: "Rahul Verma",
      email: "rahul@example.com",
      phone: "+91 98765 22222",
      whatsapp: "+91 98765 22222",
      address: "B-202, Green Heights, Bandra",
      city: "Mumbai",
      pincode: "400050",
      status: "ACTIVE",
    },
  });

  const customer3 = await prisma.customer.create({
    data: {
      tenantId: tenant.id,
      name: "Amit Patel",
      email: "amit@example.com",
      phone: "+91 98765 33333",
      address: "C-303, Sea View Tower, Worli",
      city: "Mumbai",
      pincode: "400018",
      status: "ACTIVE",
    },
  });

  console.log("✅ Created customers");

  // Create Customer Addresses
  await prisma.address.createMany({
    data: [
      {
        customerId: customer1.id,
        label: "HOME",
        address: "A-101, Sunview Apartments, Andheri",
        city: "Mumbai",
        pincode: "400053",
        isDefault: true,
      },
      {
        customerId: customer1.id,
        label: "OFFICE",
        address: "Office Tower, BKC, Mumbai",
        city: "Mumbai",
        pincode: "400051",
        isDefault: false,
      },
      {
        customerId: customer2.id,
        label: "HOME",
        address: "B-202, Green Heights, Bandra",
        city: "Mumbai",
        pincode: "400050",
        isDefault: true,
      },
    ],
  });

  console.log("✅ Created customer addresses");

  // Create Sample Orders
  const order1 = await prisma.order.create({
    data: {
      tenantId: tenant.id,
      storeId: mainStore.id,
      customerId: customer1.id,
      userId: staff.id,
      orderNumber: "ORD-2024-0001",
      status: "PROCESSING",
      paymentStatus: "PAID",
      subtotal: 240,
      tax: 0,
      discount: 0,
      deliveryCharge: 30,
      total: 270,
      paidAmount: 270,
      pickupAddress: "A-101, Sunview Apartments, Andheri",
      deliveryAddress: "A-101, Sunview Apartments, Andheri",
      pickupDate: new Date(),
      deliveryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      items: {
        create: [
          {
            serviceId: allServices[0].id,
            quantity: 3,
            unitPrice: 30,
            total: 90,
          },
          {
            serviceId: allServices[1].id,
            quantity: 2,
            unitPrice: 50,
            total: 100,
          },
          {
            serviceId: allServices[5].id,
            quantity: 1,
            unitPrice: 50,
            total: 50,
          },
        ],
      },
      payments: {
        create: {
          amount: 270,
          method: "UPI",
          status: "COMPLETED",
          paidAt: new Date(),
        },
      },
    },
  });

  const order2 = await prisma.order.create({
    data: {
      tenantId: tenant.id,
      storeId: mainStore.id,
      customerId: customer2.id,
      userId: staff.id,
      orderNumber: "ORD-2024-0002",
      status: "READY",
      paymentStatus: "PAID",
      subtotal: 500,
      tax: 0,
      discount: 50,
      deliveryCharge: 0,
      total: 450,
      paidAmount: 450,
      items: {
        create: [
          {
            serviceId: allServices[2].id,
            quantity: 2,
            unitPrice: 200,
            total: 400,
          },
          {
            serviceId: allServices[1].id,
            quantity: 2,
            unitPrice: 50,
            total: 100,
          },
        ],
      },
      payments: {
        create: {
          amount: 450,
          method: "CASH",
          status: "COMPLETED",
          paidAt: new Date(),
        },
      },
    },
  });

  const order3 = await prisma.order.create({
    data: {
      tenantId: tenant.id,
      storeId: branchStore.id,
      customerId: customer3.id,
      userId: staff.id,
      orderNumber: "ORD-2024-0003",
      status: "PENDING",
      paymentStatus: "PENDING",
      subtotal: 180,
      tax: 0,
      discount: 0,
      deliveryCharge: 30,
      total: 210,
      paidAmount: 0,
      pickupAddress: "C-303, Sea View Tower, Worli",
      deliveryAddress: "C-303, Sea View Tower, Worli",
      pickupDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
      deliveryDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      items: {
        create: [
          {
            serviceId: allServices[0].id,
            quantity: 6,
            unitPrice: 30,
            total: 180,
          },
        ],
      },
    },
  });

  console.log("✅ Created orders");

  // Create Delivery for Order 1
  await prisma.delivery.create({
    data: {
      orderId: order1.id,
      driverId: driver.id,
      type: "BOTH",
      status: "PICKED_UP",
      pickupAddress: "A-101, Sunview Apartments, Andheri",
      deliveryAddress: "A-101, Sunview Apartments, Andheri",
      scheduledAt: new Date(),
      pickedUpAt: new Date(),
    },
  });

  console.log("✅ Created deliveries");

  // Create Invoices
  await prisma.invoice.createMany({
    data: [
      {
        tenantId: tenant.id,
        orderId: order1.id,
        invoiceNumber: "INV-2024-0001",
        subtotal: 240,
        tax: 0,
        discount: 0,
        total: 270,
        issuedAt: new Date(),
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        paidAt: new Date(),
      },
      {
        tenantId: tenant.id,
        orderId: order2.id,
        invoiceNumber: "INV-2024-0002",
        subtotal: 500,
        tax: 0,
        discount: 50,
        total: 450,
        issuedAt: new Date(),
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        paidAt: new Date(),
      },
    ],
  });

  console.log("✅ Created invoices");

  // Create Inventory Items
  await prisma.inventory.createMany({
    data: [
      {
        storeId: mainStore.id,
        itemName: "Liquid Detergent",
        category: "DETERGENT",
        quantity: 50,
        unit: "LITER",
        minStock: 10,
      },
      {
        storeId: mainStore.id,
        itemName: "Plastic Hangers",
        category: "HANGER",
        quantity: 200,
        unit: "PIECE",
        minStock: 50,
      },
      {
        storeId: mainStore.id,
        itemName: "Poly Bags (Large)",
        category: "POLY_BAG",
        quantity: 500,
        unit: "PIECE",
        minStock: 100,
      },
      {
        storeId: mainStore.id,
        itemName: "Price Tags",
        category: "TAG",
        quantity: 1000,
        unit: "PIECE",
        minStock: 200,
      },
    ],
  });

  console.log("✅ Created inventory items");

  // Create Expenses
  await prisma.expense.createMany({
    data: [
      {
        tenantId: tenant.id,
        storeId: mainStore.id,
        category: "RENT",
        amount: 50000,
        description: "Monthly rent for Main Store",
        paidBy: owner.id,
        paidAt: new Date(),
      },
      {
        tenantId: tenant.id,
        storeId: mainStore.id,
        category: "UTILITIES",
        amount: 5000,
        description: "Electricity bill",
        paidBy: admin.id,
        paidAt: new Date(),
      },
      {
        tenantId: tenant.id,
        storeId: mainStore.id,
        category: "SUPPLIES",
        amount: 8000,
        description: "Detergent and packaging materials",
        paidBy: admin.id,
        paidAt: new Date(),
      },
    ],
  });

  console.log("✅ Created expenses");

  // Create Activity Logs
  await prisma.activityLog.createMany({
    data: [
      {
        userId: staff.id,
        action: "CREATE",
        entity: "ORDER",
        entityId: order1.id,
        details: { orderNumber: "ORD-2024-0001" },
        ipAddress: "127.0.0.1",
      },
      {
        userId: staff.id,
        action: "CREATE",
        entity: "ORDER",
        entityId: order2.id,
        details: { orderNumber: "ORD-2024-0002" },
        ipAddress: "127.0.0.1",
      },
      {
        userId: owner.id,
        action: "LOGIN",
        entity: "USER",
        entityId: owner.id,
        details: { email: owner.email },
        ipAddress: "127.0.0.1",
      },
    ],
  });

  console.log("✅ Created activity logs");

  console.log("\n🎉 Database seeded successfully!");
  console.log("\n📝 Demo Credentials:");
  console.log("   Owner:  owner@demolaundry.com / password123");
  console.log("   Admin:  admin@demolaundry.com / password123");
  console.log("   Staff:  staff@demolaundry.com / password123");
  console.log("   Driver: driver@demolaundry.com / password123");
  console.log("\n📊 Created:");
  console.log("   - 1 Tenant (Demo Laundry Co.)");
  console.log("   - 4 Users (Owner, Admin, Staff, Driver)");
  console.log("   - 2 Stores (Main Store, Branch Store)");
  console.log("   - 8 Services");
  console.log("   - 3 Customers");
  console.log("   - 3 Orders");
  console.log("   - 4 Inventory Items");
  console.log("   - 3 Expenses");
}

main()
  .catch((e) => {
    console.error("❌ Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
