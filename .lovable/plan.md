# Make the feasibility study match the reference app exactly

I opened the reference app (swift-app-downloads-hub → حلول أنظمة الطاقة → دراسة الجدوى الاقتصادية) and read its report template and calculations. Our study has the same section names but a different layout, and some numbers are calculated differently.

## Differences found

Layout (ours vs reference):
- Ours is one long dark-blue page with rounded boxes. The reference has **two A4 pages**: a white header with a green title, a green line under it and the ACTES logo on the left.
- Section titles in the reference are blue text with a blue bar on the right. Ours uses filled dark-blue bars.
- Values in the reference sit in **4-column tiles** (small label above, large blue number). Ours uses two-column label/value rows.
- The reference cash-flow chart is a green line with a light-green area above zero, dashed grid lines with $ amounts, and a red dashed "Breakeven X y" marker. Ours uses red/green bars.
- The reference cost comparison has a legend ("■ الديزل والشبكة" / "■ منظومة ACTES"). Ours has text labels on the lines.
- The reference 25-year table has 7 columns, including **الصيانة $** and **الصافي $**. Ours has 5.
- In the reference, the base scenario row is highlighted and the third scenario is called «مرتفع». Ours calls it «متفائل».
- Each reference page has a footer ("ACTES Energy Systems & Solutions — صفحة 1/2 / 2/2"). The assumptions note there also states tariff growth and the diesel price.

Calculation errors (ours vs reference):
- **Annual and monthly savings**: the reference counts energy × tariff. Ours subtracts maintenance first, so our annual saving shows too low.
- **Payback period in the scenarios**: the reference uses the yearly net. Ours differs slightly.
- **Trees**: reference CO₂ ÷ 21. Ours divides by 21.77.
- **Oil barrels**: reference CO₂ ÷ 0.43. Ours uses kWh ÷ 1700.
- **Car kilometres**: reference ÷ 0.17. Ours ÷ 0.12.
- **Diesel price**: the reference lets the customer enter it (default 1.1 $/L). Ours is fixed at 1 $.
- **Lifetime production**: the reference shows kWh. Ours shows MWh.
- **ROI**: the reference rounds it to a whole number.

## What will change

1. The study page will be rebuilt to match the reference's two pages, colours, tiles, charts, tables, legend and footers. The ACTES logo goes in the header. The inverter and battery names added earlier stay as extra tiles under «بيانات المنظومة».
2. The calculations will follow the reference: savings, scenario payback, environmental equivalents, ROI rounding, and lifetime production in kWh.
3. A «سعر لتر الديزل بالدولار» field will be added to the study window, defaulting to 1.1. Its value is used in «تكلفة الديزل المتفاداة» and in the note.
4. The study will still open inside the window on phone, and «حفظ PDF» stays as it is now.
5. Check: generate a sample study, compare it page by page with the reference template, and update the calculation tests to the reference's numbers.

## Technical details

- `src/lib/feasibility-calc.ts`: annualSaving = year-1 energy × tariff. Add per-year `om` and `net`, rename gridCumulative to baseline, and compute scenario payback from `net`. Equivalents become trees = co2t·1000/21, barrels = co2t/0.43, carKm = co2t·1000/0.17. ROI is rounded. Diesel price becomes an input.
- `src/lib/feasibility-report.ts`: port the reference `$a` HTML/CSS (190 mm pages, `.kpis` 4-column grid, SVG 700×230 charts, `tr.base`) without its auto-print script. The logo uses this project's existing ACTES logo file.
- `src/components/UserReports.tsx`: add the diesel price input and pass it through.
- `src/test/`: update the feasibility tests with the reference's expected values.
