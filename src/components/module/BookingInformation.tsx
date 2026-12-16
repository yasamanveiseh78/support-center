
import type { Booking } from "@/types/support";
import {
  LuPlane,
  LuBuilding2,
  LuTrainFront,
  LuMapPin,
  LuCalendarDays,
  LuUsers,
  LuTicket,
} from "react-icons/lu";

interface BookingInformationProps {
  booking: Booking;
  category: string;
}

export default function BookingInformation({
  booking,
  category,
}: BookingInformationProps) {
  const categoryLabels: Record<string, string> = {
    flight: "Flight Booking",
    hotel: "Hotel Booking",
    rail: "Rail Booking",
    other: "Related Booking",
  };

  const Icon =
    category === "flight"
      ? LuPlane
      : category === "hotel"
        ? LuBuilding2
        : category === "rail"
          ? LuTrainFront
          : LuTicket;

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="mb-5 flex items-center gap-2">
        <Icon size={19} className="text-blue-600" />
        <h2 className="font-semibold text-slate-800">
          {categoryLabels[category] || "Booking Information"}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {booking.provider && (
          <div>
            <p className="text-xs text-slate-400">Provider</p>
            <p className="mt-1 text-sm text-slate-700">{booking.provider}</p>
          </div>
        )}

        {booking.bookingStatus && (
          <div>
            <p className="text-xs text-slate-400">Booking Status</p>
            <p className="mt-1 text-sm text-slate-700">{booking.bookingStatus}</p>
          </div>
        )}

        {booking.origin && (
          <div>
            <p className="text-xs text-slate-400">Origin</p>
            <p className="mt-1 flex items-center gap-2 text-sm text-slate-700">
              <LuMapPin size={15} />
              {booking.origin}
            </p>
          </div>
        )}

        {booking.destination && (
          <div>
            <p className="text-xs text-slate-400">Destination</p>
            <p className="mt-1 flex items-center gap-2 text-sm text-slate-700">
              <LuMapPin size={15} />
              {booking.destination}
            </p>
          </div>
        )}

        {booking.departureAt && (
          <div>
            <p className="text-xs text-slate-400">Departure</p>
            <p className="mt-1 flex items-center gap-2 text-sm text-slate-700">
              <LuCalendarDays size={15} />
              {new Date(booking.departureAt).toLocaleString()}
            </p>
          </div>
        )}

        {booking.hotelName && (
          <div>
            <p className="text-xs text-slate-400">Hotel</p>
            <p className="mt-1 text-sm text-slate-700">{booking.hotelName}</p>
          </div>
        )}

        {booking.city && (
          <div>
            <p className="text-xs text-slate-400">City</p>
            <p className="mt-1 text-sm text-slate-700">{booking.city}</p>
          </div>
        )}

        {booking.checkIn && (
          <div>
            <p className="text-xs text-slate-400">Check-in</p>
            <p className="mt-1 text-sm text-slate-700">{booking.checkIn}</p>
          </div>
        )}

        {booking.checkOut && (
          <div>
            <p className="text-xs text-slate-400">Check-out</p>
            <p className="mt-1 text-sm text-slate-700">{booking.checkOut}</p>
          </div>
        )}

        {booking.flightNumber && (
          <div>
            <p className="text-xs text-slate-400">Flight Number</p>
            <p className="mt-1 text-sm text-slate-700">{booking.flightNumber}</p>
          </div>
        )}

        {booking.pnr && (
          <div>
            <p className="text-xs text-slate-400">PNR</p>
            <p className="mt-1 text-sm text-slate-700">{booking.pnr}</p>
          </div>
        )}

        {booking.trainNumber && (
          <div>
            <p className="text-xs text-slate-400">Train Number</p>
            <p className="mt-1 text-sm text-slate-700">{booking.trainNumber}</p>
          </div>
        )}

        {booking.passengerCount !== undefined && (
          <div>
            <p className="text-xs text-slate-400">Passengers</p>
            <p className="mt-1 flex items-center gap-2 text-sm text-slate-700">
              <LuUsers size={15} />
              {booking.passengerCount}
            </p>
          </div>
        )}

        {booking.totalAmount !== undefined && (
          <div>
            <p className="text-xs text-slate-400">Total Amount</p>
            <p className="mt-1 text-sm text-slate-700">
              {booking.totalAmount.toLocaleString()} {booking.currency || ""}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
