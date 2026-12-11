/**
 * Make Appointment Scenario
 *
 * Facility : Hongkong CURA Healthcare Center,
 *            Seoul CURA Healthcare Center,
 *            Tokyo CURA Healthcare Center
 *
 * HCP: Medicare, Madicaid, None
 *
 * Date: 11/12/2026, 12/12/2026, 13/12/2026.
 */

export default class TestData {
  static makeAppointTestData() {
    return [
      {
        testID: "TC01",
        facility: "Hongkong CURA Healthcare Center",
        hcp: "Medicare",
        visitDate: "11/12/2026",
      },
      {
        testID: "TC02",
        facility: "Seoul CURA Healthcare Center",
        hcp: "Medicaid",
        visitDate: "12/12/2026",
      },
      {
        testID: "TC03",
        facility: "Tokyo CURA Healthcare Center",
        hcp: "None",
        visitDate: "13/12/2026",
      },
    ];
  }
}
