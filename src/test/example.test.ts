import { describe, expect, it } from "vitest";
import { buildLeadSheetRow } from "@/lib/leads";

describe("buildLeadSheetRow", () => {
  it("maps form data to the expected sheet columns", () => {
    const row = buildLeadSheetRow({
      challenge: "Fractions and word problems",
      childClass: "Class 4",
      city: "Pune",
      language: "English",
      name: "Asha Mehta",
      phone: "+91 9876543210",
    });

    expect(Object.keys(row)).toEqual([
      "Date",
      "Parent Name",
      "Phone",
      "Child Class",
      "City",
      "Language",
      "Maths Challenge",
      "Source",
      "Status",
      "Follow up date",
      "Notes",
    ]);
    expect(row["Parent Name"]).toBe("Asha Mehta");
    expect(row.Phone).toBe("+91 9876543210");
    expect(row["Child Class"]).toBe("Class 4");
    expect(row.City).toBe("Pune");
    expect(row.Language).toBe("English");
    expect(row["Maths Challenge"]).toBe("Fractions and word problems");
    expect(row.Source).toBe("Website Form");
    expect(row.Status).toBe("New Lead");
    expect(row["Follow up date"]).toBe("");
    expect(row.Notes).toBe("");
  });
});
