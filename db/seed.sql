insert into concerns (id, name) values
                                    (1, 'acne scars'),
                                    (2, 'dark circles'),
                                    (3, 'tummy scar');

insert into treatments (id, name, invasiveness, typical_downtime_days) values
                                                                           (1, 'Laser resurfacing', 'non-invasive', 3),
                                                                           (2, 'Subcision + Fillers', 'minimally-invasive', 1),
                                                                           (3, 'Scar revision surgery', 'invasive', 14),
                                                                           (4, 'Under-eye filler', 'minimally-invasive', 0);

insert into concern_treatments (concern_id, treatment_id) values
                                                              (1, 1), (1, 2), (1, 3),
                                                              (2, 4),
                                                              (3, 3);

INSERT INTO packages (id, clinic_name, package_name, treatment_id, price, highlights) VALUES
                                                                                          (1, 'Aesthetic Clinic A', 'Scar Laser Deluxe', 1, 15000, '3 sessions, topical numbing'),
                                                                                          (2, 'SkinCare Pro', 'Acne Scar Fix', 2, 10000, '1 session + followup'),
                                                                                          (3, 'SurgicalCare', 'Scar Revision Surgery', 3, 45000, '1 surgery, 2 weeks recovery'),
                                                                                          (4, 'EyeClinic', 'Under-eye Filler 1ml', 4, 7000, '0 downtime'),
                                                                                          (5, 'GlowCare Clinic', 'Advanced Fractional CO2 Laser', 1, 18000, 'Fractional CO2 laser with fast recovery');
