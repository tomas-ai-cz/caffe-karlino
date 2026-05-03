"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { cs } from "date-fns/locale";
import { CalendarIcon, Phone, Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

import { Button, buttonVariants } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { Reveal } from "@/components/Reveal";
import { reservationSchema, type ReservationInput } from "@/lib/validation";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const guestOptions = [1, 2, 3, 4, 5, 6, 7, 8] as const;

export function ReservationForm() {
  const [isPending, startTransition] = useTransition();
  const [submitted, setSubmitted] = useState<null | { date: string; time: string }>(null);

  const form = useForm<ReservationInput>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      date: "",
      time: "",
      guests: 2,
      notes: "",
      hp: "",
    },
    mode: "onBlur",
  });

  const isClosedDay = (d: Date) => site.closedWeekdays.includes(d.getDay());

  const onSubmit = form.handleSubmit((values) => {
    startTransition(async () => {
      try {
        const res = await fetch("/api/reservations", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
        const data = await res.json();
        if (!res.ok) {
          toast.error(data.error ?? "Něco se pokazilo, zkuste to prosím znovu.");
          return;
        }
        toast.success("Děkujeme! Ozveme se vám do hodiny s potvrzením.");
        setSubmitted({ date: values.date, time: values.time });
        form.reset();
      } catch {
        toast.error("Nepodařilo se odeslat. Zkontrolujte spojení a zkuste to znovu.");
      }
    });
  });

  if (submitted) {
    const niceDate = format(new Date(`${submitted.date}T${submitted.time}:00`), "EEEE d. MMMM yyyy", { locale: cs });
    return (
      <div className="rounded-2xl bg-bianco text-espresso p-8 md:p-10 ring-1 ring-border/60 text-center">
        <div className="mx-auto size-14 rounded-full bg-oliva/15 flex items-center justify-center">
          <CheckCircle2 className="size-7 text-oliva" />
        </div>
        <h3 className="font-display text-2xl mt-4 text-espresso">
          Rezervace odeslána
        </h3>
        <p className="mt-3 text-espresso/70 max-w-md mx-auto">
          Těšíme se na vás <strong>{niceDate}</strong> v <strong>{submitted.time}</strong>.
          Brzy vám pošleme potvrzení e-mailem.
        </p>
        <Button
          variant="outline"
          className="mt-6 rounded-full"
          onClick={() => setSubmitted(null)}
        >
          Vytvořit další rezervaci
        </Button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-bianco text-espresso p-6 md:p-8 ring-1 ring-border/60 shadow-sm">
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <Reveal>
            <h3 className="font-display text-2xl text-espresso">Rezervace stolu</h3>
            <p className="text-sm text-espresso/60 mt-1">
              Vyberte termín, vyplňte kontakt a my vám potvrzení pošleme do hodiny.
            </p>
          </Reveal>
        </div>
        <a
          href={site.phoneHref}
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "shrink-0 rounded-full hidden sm:inline-flex gap-1.5"
          )}
        >
          <Phone className="size-3.5" />
          Raději zavolat
        </a>
      </div>

      <Form {...form}>
        <form onSubmit={onSubmit} className="grid gap-5">
          {/* honeypot */}
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
            {...form.register("hp")}
          />

          <div className="grid sm:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel className="text-espresso font-medium">Datum</FormLabel>
                  <Popover>
                    <FormControl>
                      <PopoverTrigger
                        type="button"
                        className={cn(
                          buttonVariants({ variant: "outline" }),
                          "h-11 w-full rounded-lg justify-start font-normal text-left bg-crema/60 text-espresso gap-2 px-3 border-border",
                          !field.value && "text-espresso/40"
                        )}
                      >
                        <CalendarIcon className="size-4 text-terracotta" />
                        {field.value
                          ? format(new Date(field.value), "EEEE d. MMMM yyyy", { locale: cs })
                          : "Vyberte datum"}
                      </PopoverTrigger>
                    </FormControl>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value ? new Date(field.value) : undefined}
                        onSelect={(d) =>
                          field.onChange(d ? format(d, "yyyy-MM-dd") : "")
                        }
                        disabled={(d) => {
                          const today = new Date();
                          today.setHours(0, 0, 0, 0);
                          const max = new Date();
                          max.setDate(max.getDate() + 60);
                          return d < today || d > max || isClosedDay(d);
                        }}
                        locale={cs}
                        weekStartsOn={1}
                        captionLayout="label"
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="time"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-espresso font-medium">Čas</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className="h-11 rounded-lg bg-crema/40 w-full">
                        <SelectValue placeholder="Vyberte čas" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="max-h-72">
                      {site.reservationSlots.map((slot) => (
                        <SelectItem key={slot} value={slot}>
                          {slot}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="guests"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-espresso font-medium">Počet osob</FormLabel>
                <Select
                  onValueChange={(v) => field.onChange(Number(v))}
                  value={String(field.value)}
                >
                  <FormControl>
                    <SelectTrigger className="h-11 rounded-lg bg-crema/40 w-full sm:w-1/2">
                      <SelectValue />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {guestOptions.map((n) => (
                      <SelectItem key={n} value={String(n)}>
                        {n} {n === 1 ? "osoba" : n < 5 ? "osoby" : "osob"}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid sm:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-espresso font-medium">Jméno a příjmení</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder="Jan Novák"
                      className="h-11 rounded-lg bg-crema/60 text-espresso placeholder:text-espresso/40 border-border"
                      autoComplete="name"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-espresso font-medium">Telefon</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder="+420 ___ ___ ___"
                      className="h-11 rounded-lg bg-crema/60 text-espresso placeholder:text-espresso/40 border-border"
                      autoComplete="tel"
                      inputMode="tel"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-espresso font-medium">E-mail</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="email"
                    placeholder="vas@email.cz"
                    className="h-11 rounded-lg bg-crema/60 text-espresso placeholder:text-espresso/40 border-border"
                    autoComplete="email"
                    inputMode="email"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="notes"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-espresso font-medium">
                  Poznámka <span className="text-espresso/40 font-normal">(volitelné)</span>
                </FormLabel>
                <FormControl>
                  <Textarea
                    {...field}
                    placeholder="Slavíte něco speciálního? Potřebujete klidnější stůl?"
                    className="rounded-lg bg-crema/60 text-espresso placeholder:text-espresso/40 border-border min-h-24"
                    maxLength={500}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex items-center justify-between gap-3 pt-2 flex-wrap">
            <p className="text-xs text-espresso/50 max-w-sm">
              Odesláním souhlasíte se zpracováním kontaktních údajů pro potvrzení rezervace.
            </p>
            <div className="flex gap-2">
              <a
                href={site.phoneHref}
                className={cn(
                  buttonVariants({ variant: "ghost" }),
                  "rounded-full sm:hidden gap-1.5"
                )}
              >
                <Phone className="size-3.5" />
                Zavolat
              </a>
              <Button
                type="submit"
                disabled={isPending}
                className="bg-terracotta hover:bg-terracotta/90 text-bianco rounded-full px-7 h-11"
              >
                {isPending && <Loader2 className="size-4 animate-spin" />}
                {isPending ? "Odesílám…" : "Rezervovat stůl"}
              </Button>
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
}

export function Reservation() {
  return (
    <section id="rezervace" className="section bg-espresso text-crema relative overflow-hidden">
      <div className="absolute inset-0 grain opacity-15 pointer-events-none" />
      <div className="container-tight relative grid gap-10 md:grid-cols-2 md:gap-16 items-start">
        <Reveal>
          <p className="font-italic-display text-terracotta text-lg">prenotazione</p>
          <h2 className="font-display text-4xl md:text-5xl mt-2 leading-tight">
            Rezervujte si stůl
          </h2>
          <p className="mt-6 text-crema/80 text-base md:text-lg leading-relaxed max-w-md">
            Ať už jdete na schůzku, rande nebo si chcete v klidu pracovat —
            připravíme vám stůl. Otevřeno jsme každý den kromě pondělí.
          </p>
          <div className="mt-8 space-y-3 text-sm">
            <p className="text-crema/70">
              <strong className="text-crema">Telefon:</strong>{" "}
              <a href={site.phoneHref} className="hover:text-terracotta">
                {site.phone}
              </a>
            </p>
            <p className="text-crema/70">
              <strong className="text-crema">E-mail:</strong>{" "}
              <a href={`mailto:${site.email}`} className="hover:text-terracotta">
                {site.email}
              </a>
            </p>
          </div>
          <div className="hidden md:block mt-12">
            <p className="font-italic-display text-2xl text-gold">{site.motto}</p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <ReservationForm />
        </Reveal>
      </div>
    </section>
  );
}
