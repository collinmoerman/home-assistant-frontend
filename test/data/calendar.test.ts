import { describe, expect, it } from "vitest";

import type { Calendar } from "../../src/data/calendar";
import { normalizeSubscriptionEventData } from "../../src/data/calendar";

describe("normalizeSubscriptionEventData", () => {
  const calendar: Calendar = {
    entity_id: "calendar.family",
    name: "Family",
    backgroundColor: "#123456",
  };

  it("prefers valid event colors over calendar colors", () => {
    const event = normalizeSubscriptionEventData(
      {
        summary: "Dinner",
        start: { dateTime: "2026-05-29T18:00:00-04:00" },
        end: { dateTime: "2026-05-29T19:00:00-04:00" },
        color_id: "7",
        background_color: "#46d6db",
        foreground_color: "#1d1d1d",
      },
      calendar
    );

    expect(event).toMatchObject({
      backgroundColor: "#46d6db",
      borderColor: "#46d6db",
      textColor: "#1d1d1d",
      eventData: {
        color_id: "7",
        background_color: "#46d6db",
        foreground_color: "#1d1d1d",
      },
    });
  });

  it("falls back to the calendar color when event color is invalid", () => {
    const event = normalizeSubscriptionEventData(
      {
        summary: "Dinner",
        start: "2026-05-29",
        end: "2026-05-30",
        background_color: "not-a-color",
      },
      calendar
    );

    expect(event).toMatchObject({
      backgroundColor: "#123456",
      borderColor: "#123456",
      textColor: undefined,
      eventData: {
        background_color: "#123456",
      },
    });
  });
});
