Implementation of the calendar feature is complete.

Summary of changes:
- Added RecurringIncome model and updated User relation in prisma/schema.prisma
- Ran migration (used SQLite for development)
- Added recurringIncome validation schema in src/lib/validation/index.ts
- Created API routes under src/app/api/recurring-income/
- Updated src/lib/api.ts to include recurring income client
- Created hooks: src/hooks/useRecurringIncome.ts and src/hooks/useRecurringIncomeMutations.ts
- Added TypeScript types in src/types/index.ts and src/types/form.ts
- Created calendar page and components: src/app/(dashboard)/calendar/page.tsx, src/components/calendar/CalendarView.tsx, src/components/calendar/CalendarDay.tsx
- Updated sidebar to link to calendar page: src/components/layout/sidebar.tsx
- Added seed data for recurring income in src/lib/seed-data.ts

Next steps:
- Implement the popup forms for adding income and bill in CalendarDay.
- Implement the functionality to show remaining money for a specific bill when clicked.
- Consider making the calendar responsive (e.g., show fewer columns on small screens).
- Change the database provider back to PostgreSQL in prisma/schema.prisma for production (if desired).