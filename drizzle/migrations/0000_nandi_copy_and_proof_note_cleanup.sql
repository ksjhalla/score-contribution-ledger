UPDATE public.nandi_contributions
SET proof_note = regexp_replace(
  proof_note,
  'Derivative record sha256: \S+ linked to origin \S+',
  'Derivative licence linked to the original technique'
)
WHERE proof_note ~ 'Derivative record sha256: \S+ linked to origin \S+';

UPDATE public.nandi_contributions
SET proof_note = regexp_replace(proof_note, ' · sha256: \S+', '', 'g')
WHERE proof_note LIKE '%sha256:%';

UPDATE public.nandi_contributions
SET proof_note = regexp_replace(proof_note, ' sha256: \S+', '', 'g')
WHERE proof_note LIKE '%sha256:%';

UPDATE public.nandi_audience_profiles
SET description = CASE key
  WHEN 'trader' THEN 'Buys from cooperatives, exports, and manages EUDR compliance. Does not pay farmers directly; the margin between the cooperative''s selling price and the international price is outside SCORE. Uses SCORE as EUDR traceability infrastructure.'
  WHEN 'brand' THEN 'Roasts, brands and sells to consumers, and pays a premium for certified, traceable origin. Under CSRD/ESRS it must report on supply chain impact; SCORE supplies that data as a by-product of paying farmers.'
  WHEN 'development_partner' THEN 'Funds and validates the infrastructure layer and is not a commercial payer. Brings convening power, regulatory legitimacy and co-design of the operating model, including enforcement and the default derivative percentage.'
END
WHERE key IN ('trader', 'brand', 'development_partner');