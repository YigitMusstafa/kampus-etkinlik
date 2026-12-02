import "dotenv/config";
import app from "./app.js";
import { connectDatabase } from "./config/database.js";

const PORT = process.env.PORT || 3000;

// secret'ın koda yazılmış yedeği yok; .env'de yoksa sunucu açılmaz
for (const ad of ["JWT_SECRET", "JWT_EXPIRES_IN"]) {
  if (!process.env[ad]) {
    console.error(`${ad} tanımlı değil (.env)`);
    process.exit(1);
  }
}

try {
  await connectDatabase();
  app.listen(PORT, () =>
    console.log(`API: http://localhost:${PORT}`));
} catch (err) {
  console.error(`Bağlanılamadı: ${err.message}`);
  process.exit(1);
}
