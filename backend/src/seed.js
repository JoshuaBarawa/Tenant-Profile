
require("dotenv").config();
const sequelize = require("./db");

const Tenant = require("./models/Tenant");
const RentalHistory = require("./models/RentalHistory");
const TenancyScore = require("./models/TenancyScore");

async function seed() {
  await sequelize.sync({ alter: true });

  const tenant = await Tenant.create({
    name:      "Jimmy Flemmings",
    email:     "jimmy.flemmings@gmail.com",
    phone:     "0898876678",
    photo_url: "https://randomuser.me/api/portraits/men/32.jpg",
  });


  await RentalHistory.bulkCreate([
    {
      tenant_id:        tenant.id,
      property_address: "Suite 5, Plaza 256, Blanchardstown Corporate Park",
      country:          "Germany",
      lease_start:      "2022-12-01",
      lease_end:        null, 
      monthly_rent:     2000,
      status:           "active",
    },
    {
      tenant_id:        tenant.id,
      property_address: "Suite 4, Plaza 688, Blanchardstown Corporate Park",
      country:          "Ireland",
      lease_start:      "2022-08-01",
      lease_end:        "2022-11-30",
      monthly_rent:     1800,
      status:           "expired",
    },
    {
      tenant_id:        tenant.id,
      property_address: "Suite 3, Plaza 774, Blanchardstown Corporate Park",
      country:          "Ireland",
      lease_start:      "2022-01-01",
      lease_end:        "2022-06-30",
      monthly_rent:     1600,
      status:           "expired",
    },
    {
      tenant_id:        tenant.id,
      property_address: "Al Nahda, Sharjah",
      country:          "United Arab Emirates",
      lease_start:      "2021-12-01",
      lease_end:        "2021-12-31",
      monthly_rent:     1200,
      status:           "expired",
    },
  ]);


  await TenancyScore.bulkCreate([
    {
      tenant_id:    tenant.id,
      score:        9.8,
      rating_label: "Exceptional",
      verified_by:  "Suite 5, Plaza 256, Blanchardstown Corporate Park",
      review_date:  "2023-10-30",
    },
    {
      tenant_id:    tenant.id,
      score:        6.8,
      rating_label: "Satisfactory",
      verified_by:  "Suite 5, Plaza 256, Blanchardstown Corporate Park",
      review_date:  "2023-10-20",
    },
    {
      tenant_id:    tenant.id,
      score:        7.5,
      rating_label: "Good",
      verified_by:  "Al Nahda, Sharjah",
      review_date:  "2023-10-20",
    },
  ]);

  console.log(` Seeded tenant: ${tenant.name}`);
  console.log(`   - 4 rental history records`);
  console.log(`   - 3 tenancy score reviews`);
  console.log(`   - Overall score: 8.0`);
  process.exit(0);
}

seed().catch(err => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});