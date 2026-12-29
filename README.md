# Daily Attendance Manager (FSL & FTL)

Live web app hosted on GitHub Pages and backed by Supabase Auth + PostgreSQL (Row Level Security).

- **Live URL:** https://freemakebd.github.io/attendance-tracker/
- **Features:** Daily Sheet (FSL & FTL), Weekly (Fri/Sat) & Govt/Official Holidays with Red Lock & Special Support Team, AM/PM Time Picker, Working Days calculation, Official Employee & Designation sorting, WhatsApp Chat Auto-Import, PDF Template Importer, Live PDF Review before download, Monthly Graphical Analytics, Excel & PDF exports, Dark/Light mode & EN/Bangla UI.

> **Security:** Only the public Supabase publishable key is included in `supabase-config.js`. All database reads and writes require an authorized Admin login protected by Supabase Row Level Security. Private SQL seed/backup files are excluded from this repository.