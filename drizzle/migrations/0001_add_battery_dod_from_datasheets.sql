UPDATE public.catalog_items c SET specs = c.specs || to_jsonb(v.line), updated_at = now()
FROM (VALUES
 ('pdf:bat_fidus_16','عمق التفريغ : 100 %'),
 ('pdf:bat_fidus_pro_5','عمق التفريغ : 95 %'),
 ('pdf:bat_hero_4','عمق التفريغ : 90 %'),
 ('pdf:bat_hithium_16','عمق التفريغ : 90 %'),
 ('pdf:bat_pylon_l260','عمق التفريغ : 98 %'),
 ('pdf:bat_pylon_reef','عمق التفريغ : 95 %'),
 ('BAT_PYLON_REEFMAGIC_7_5K','عمق التفريغ : 95 %')
) v(key,line)
WHERE c.key = v.key AND jsonb_typeof(c.specs)='array' AND c.specs::text !~* 'عمق التفريغ|DoD';