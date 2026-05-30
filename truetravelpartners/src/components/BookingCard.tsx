"use client";

import { useState } from "react";
import { format, addDays } from "date-fns";
import { Search, MapPin, Calendar as CalendarIcon, Users } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";

export default function BookingCard() {
  const [destination, setDestination] = useState("Dubai");
  const [pickup, setPickup] = useState<Date | undefined>(addDays(new Date(), 1));
  const [ret, setRet] = useState<Date | undefined>(addDays(new Date(), 4));
  const [travelers, setTravelers] = useState(2);

  const onSearch = () => {
    document.getElementById("cars")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      id="booking"
      className="mx-auto w-full max-w-[1080px] rounded-2xl bg-white shadow-[0_20px_60px_rgba(0,0,0,0.12)] border border-hairline p-2"
    >
      <div className="grid grid-cols-1 md:grid-cols-[1.3fr_1fr_1fr_0.9fr_auto] divide-y md:divide-y-0 md:divide-x divide-hairline">
        <FieldWrap icon={<MapPin className="h-4 w-4 text-accent" />} label="Destination">
          <input
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full bg-transparent outline-none text-[14.5px] font-medium text-ink/85"
            placeholder="Where to?"
          />
        </FieldWrap>

        <DatePop label="Pickup" value={pickup} onChange={setPickup} fromDate={new Date()} />
        <DatePop label="Return" value={ret} onChange={setRet} fromDate={pickup ?? new Date()} />

        <FieldWrap icon={<Users className="h-4 w-4 text-accent" />} label="Travelers">
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setTravelers(Math.max(1, travelers - 1))} className="h-6 w-6 rounded-full border border-hairline text-[13px] leading-none">−</button>
            <span className="text-[14.5px] font-medium">{travelers} {travelers === 1 ? "adult" : "adults"}</span>
            <button type="button" onClick={() => setTravelers(travelers + 1)} className="h-6 w-6 rounded-full border border-hairline text-[13px] leading-none">+</button>
          </div>
        </FieldWrap>

        <div className="p-2 flex md:items-stretch">
          <button
            type="button"
            onClick={onSearch}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-ink text-white px-5 py-3 text-[13.5px] font-medium hover:bg-black transition"
          >
            <Search className="h-4 w-4" />
            Search
          </button>
        </div>
      </div>
    </div>
  );
}

function FieldWrap({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="px-5 py-4">
      <div className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
        {icon}
        {label}
      </div>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}

function DatePop({
  label, value, onChange, fromDate,
}: { label: string; value?: Date; onChange: (d: Date | undefined) => void; fromDate?: Date }) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button type="button" className="text-left px-5 py-4 hover:bg-muted/50 transition rounded-xl">
          <div className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            <CalendarIcon className="h-4 w-4 text-accent" />
            {label}
          </div>
          <div className="mt-1.5 text-[14.5px] font-medium text-ink/85">
            {value ? format(value, "EEE, MMM d") : "Add date"}
          </div>
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={value}
          onSelect={onChange}
          disabled={(d) => (fromDate ? d < new Date(new Date(fromDate).setHours(0, 0, 0, 0)) : false)}
          defaultMonth={value ?? fromDate}
          className={cn("p-3 pointer-events-auto")}
        />
      </PopoverContent>
    </Popover>
  );
}
