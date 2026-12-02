import jwt from "jsonwebtoken";

function unauthorized(res, message) {
  return res.status(401).json({ error: { message } });
}

// Korumalı rotalardan önce: "Authorization: Bearer <token>"
export function auth(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return unauthorized(res, "Token missing");
  }
  const token = header.slice("Bearer ".length);
  let payload;
  try {
    // decode değil verify: imzayı ve süreyi kontrol eder
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return unauthorized(res, "Invalid or expired token");
  }
  req.user = { id: payload.sub };
  next();
}
