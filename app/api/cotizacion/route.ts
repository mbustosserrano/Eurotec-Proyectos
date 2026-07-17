import { NextResponse } from "next/server";

export const runtime = "nodejs";

const recipients = [
  "carlos.serrano@eurotec.pe",
  "melissa.bustos@eurotec.pe",
];

const allowedTypes = new Set(["application/pdf", "image/jpeg", "image/png"]);
const maxTotalBytes = 8 * 1024 * 1024;

function clean(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"]/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
  })[character] ?? character);
}

export async function POST(request: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.RESEND_FROM_EMAIL;
    if (!apiKey || !from) {
      return NextResponse.json({ error: "El servicio de correo aún no está configurado." }, { status: 503 });
    }

    const data = await request.formData();
    const nombre = clean(data.get("nombre"));
    const empresa = clean(data.get("empresa"));
    const telefono = clean(data.get("telefono"));
    const correo = clean(data.get("correo"));
    const servicio = clean(data.get("servicio"));
    const ubicacion = clean(data.get("ubicacion"));
    const descripcion = clean(data.get("descripcion"));

    if (!nombre || !telefono || !correo || !servicio || !ubicacion || !descripcion) {
      return NextResponse.json({ error: "Completa todos los campos obligatorios." }, { status: 400 });
    }

    const files = data.getAll("archivos").filter((item): item is File => item instanceof File && item.size > 0);
    const totalBytes = files.reduce((sum, file) => sum + file.size, 0);
    if (totalBytes > maxTotalBytes || files.some((file) => !allowedTypes.has(file.type))) {
      return NextResponse.json({ error: "Adjunta únicamente PDF, JPG o PNG, con un máximo total de 8 MB." }, { status: 400 });
    }

    const attachments = await Promise.all(files.map(async (file) => ({
      filename: file.name.replace(/[^a-zA-Z0-9._-]/g, "_"),
      content: Buffer.from(await file.arrayBuffer()).toString("base64"),
    })));

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: recipients,
        reply_to: correo,
        subject: `Nueva cotización: ${servicio} — ${nombre}`,
        html: `<h1>Nueva solicitud de cotización</h1>
          <p><strong>Nombre:</strong> ${escapeHtml(nombre)}</p>
          <p><strong>Empresa:</strong> ${escapeHtml(empresa || "No indicada")}</p>
          <p><strong>Teléfono:</strong> ${escapeHtml(telefono)}</p>
          <p><strong>Correo:</strong> ${escapeHtml(correo)}</p>
          <p><strong>Servicio:</strong> ${escapeHtml(servicio)}</p>
          <p><strong>Ubicación:</strong> ${escapeHtml(ubicacion)}</p>
          <p><strong>Descripción:</strong><br>${escapeHtml(descripcion).replace(/\n/g, "<br>")}</p>`,
        attachments,
      }),
    });

    if (!response.ok) {
      console.error("Resend error", response.status, await response.text());
      return NextResponse.json({ error: "No pudimos enviar la solicitud. Intenta nuevamente o escríbenos por WhatsApp." }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Quote form error", error);
    return NextResponse.json({ error: "Ocurrió un problema al procesar la solicitud." }, { status: 500 });
  }
}
