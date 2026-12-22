/**
 * Dropdown
 * - Tokyo CURA Healthcare Center
 * - Hongkong CURA Healthcare Center
 * - Seoul CURA Healthcare Center
 *
 * HCP
 * - Medicare
 * - Medicaid
 * - None
 *
 * Different Date
 * - 10/12/2026
 * - 11/12/2026
 * - 12/12/2026
 */

export default class TestData {
  static makeAppointmentTestData() {
    return [
      {
        testID: "TC001",
        facility: "Tokyo CURA Healthcare Center",
        hcp: "Medicare",
        visitDate: "10/12/2026",
      },
      {
        testID: "TC002",
        facility: "Hongkong CURA Healthcare Center",
        hcp: "Medicaid",
        visitDate: "11/12/2026",
      },
      {
        testID: "TC003",
        facility: "Seoul CURA Healthcare Center",
        hcp: "None",
        visitDate: "12/12/2026",
      },
    ];
  }

  static apiUserCreation() {
    return [
      {
        name: "morpheus",
        job: "leader",
      },
      { 
        name: `test user_${Date.now()}`, 
        email: `test_user_${Date.now()}@abc.com`, 
        password: "Password1!" 
      },
    ];
  }
}
