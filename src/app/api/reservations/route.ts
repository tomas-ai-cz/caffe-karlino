import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { reservations } from "@/lib/schema";
import { reservationSchema } from "@/lib/validation";
import { site } from "@/data/site";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Neplatné tělo požadavku" }, { status: 400 });
  }

  const parsed = reservationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validace selhala", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const data = parsed.data;
  if (data.hp) {
    // Honeypot — tiše akceptujeme, nic neukládáme.
    return NextResponse.json({ ok: true });
  }

  // Server-side check: blokované dny + datum v budoucnu
  const dt = new Date(`${data.date}T${data.time}:00`);
  if (Number.isNaN(dt.getTime())) {
    return NextResponse.json({ error: "Neplatné datum nebo čas" }, { status: 400 });
  }
  if (dt.getTime() < Date.now() - 60 * 60 * 1000) {
    return NextResponse.json({ error: "Datum musí být v budoucnu" }, { status: 400 });
  }
  if (site.closedWeekdays.includes(dt.getDay())) {
    return NextResponse.json(
      { error: "Vybraný den máme zavřeno" },
      { status: 400 }
    );
  }

  try {
    const [row] = await db
      .insert(reservations)
      .values({
        name: data.name,
        email: data.email,
        phone: data.phone,
        date: data.date,
        time: data.time,
        guests: data.guests,
        notes: data.notes || null,
      })
      .returning();

    return NextResponse.json({ ok: true, id: row.id });
  } catch (err) {
    console.error("Reservation insert failed", err);
    return NextResponse.json(
      { error: "Nepovedlo se uložit rezervaci. Zkuste to prosím znovu." },
      { status: 500 }
    );
  }
}
