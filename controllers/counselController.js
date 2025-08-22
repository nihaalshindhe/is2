const db = require('../config/db');

function scorePackage(pkg, treatment) {
    let efficacy = 60;
    let downtimePenalty = -treatment.typical_downtime_days;
    let pricePenalty = -(pkg.price / 1000);
    let total = efficacy + downtimePenalty + pricePenalty;

    return { total, breakdown: { efficacy, downtime_penalty: downtimePenalty, price_penalty: pricePenalty } };
}

exports.handleCounsel = (req, res) => {
    const { q, invasiveness = 'any' } = req.body;

    db.get("SELECT * FROM concerns WHERE ? LIKE '%' || name || '%'", [q], (err, concern) => {
        if (!concern) {
            return res.json({ query: q, mapped_concern: null, treatments: [], curated: [], alternatives: [] });
        }

        db.all(
            "SELECT t.* FROM treatments t JOIN concern_treatments ct ON t.id = ct.treatment_id WHERE ct.concern_id = ?",
            [concern.id],
            (err2, treatments) => {
                if (invasiveness !== 'any') {
                    treatments = treatments.filter(t => t.invasiveness === invasiveness);
                }

                const treatmentIds = treatments.map(t => t.id);
                if (treatmentIds.length === 0) {
                    return res.json({ query: q, mapped_concern: concern.name, treatments: [], curated: [], alternatives: [] });
                }

                db.all(
                    `SELECT * FROM packages WHERE treatment_id IN (${treatmentIds.map(() => '?').join(',')})`,
                    treatmentIds,
                    (err3, packages) => {
                        let scored = packages.map(pkg => {
                            let treatment = treatments.find(t => t.id === pkg.treatment_id);
                            let { total, breakdown } = scorePackage(pkg, treatment);
                            return { package: pkg, score: total, breakdown };
                        });

                        scored.sort((a, b) => b.score - a.score);

                        res.json({
                            query: q,
                            mapped_concern: concern.name,
                            treatments,
                            curated: scored.slice(0, 3),
                            alternatives: scored.slice(3, 11)
                        });
                    }
                );
            }
        );
    });
};
