export const cancellationPolicy = [
  { when: "More than 60 days before departure", deduction: "5%" },
  { when: "30 to 60 days before departure", deduction: "10%" },
  { when: "10 to 30 days before departure", deduction: "50%" },
  { when: "Less than 10 days before departure", deduction: "No refund" },
];

export const cancellationNote =
  "Cash refunds apply only to bookings made without a promotional offer code, and are processed within 7 to 14 working days.";
