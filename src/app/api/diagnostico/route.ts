import { contactEmail, roles, solutions } from "@/lib/diagnostic";

const unavailable = "No pudimos enviar tu solicitud. Puedes escribirnos directamente por correo o WhatsApp.";

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!host || (origin !== `https://${host}` && origin !== `http://${host}`)) {
    return Response.json({ message: "Origen de solicitud inválido." }, { status: 403 });
  }

  if (!request.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded")) {
    return Response.json({ message: "Formato de solicitud inválido." }, { status: 415 });
  }

  const body = await request.text();
  if (body.length > 50_000) {
    return Response.json({ message: "La solicitud excede el tamaño permitido." }, { status: 413 });
  }

  const data = new URLSearchParams(body);
  const name = (data.get("name") ?? "").trim();
  const email = (data.get("email") ?? "").trim();
  const company = (data.get("company") ?? "").trim();
  const role = data.get("role");
  const selected = [...new Set(data.getAll("solutions"))];
  const details = (data.get("details") ?? "").trim();

  if (
    !name || name.length > 120 ||
    email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !company || company.length > 160 ||
    !roles.some((option) => option === role) ||
    !selected.length || !selected.every((value) => solutions.some((option) => option === value)) ||
    details.length < 20 || details.length > 3000
  ) {
    return Response.json({ message: "Revisa tus datos, elige una solución y describe el reto en al menos 20 caracteres." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.DIAGNOSTIC_FROM_EMAIL;
  if (!apiKey || !from) return Response.json({ message: unavailable }, { status: 503 });

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [contactEmail],
        reply_to: email,
        subject: "Nueva solicitud de diagnóstico técnico",
        text: `Nombre: ${name}\nCorreo: ${email}\nEmpresa: ${company}\nCargo: ${role}\nSoluciones: ${selected.join(", ")}\n\n${details}`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return Response.json({ message: unavailable }, { status: 502 });
  } catch {
    return Response.json({ message: unavailable }, { status: 502 });
  }

  return Response.json({ message: "Recibimos tu solicitud. Te contactaremos por correo para continuar." });
}
