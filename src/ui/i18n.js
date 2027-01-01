// One file for each language. Words in {braces} are filled in by the app.
import bg from './texts/bg.js';
import cs from './texts/cs.js';
import da from './texts/da.js';
import de from './texts/de.js';
import el from './texts/el.js';
import en from './texts/en.js';
import es from './texts/es.js';
import et from './texts/et.js';
import fi from './texts/fi.js';
import fr from './texts/fr.js';
import hr from './texts/hr.js';
import hu from './texts/hu.js';
import it from './texts/it.js';
import lt from './texts/lt.js';
import lv from './texts/lv.js';
import nl from './texts/nl.js';
import pl from './texts/pl.js';
import pt from './texts/pt.js';
import ro from './texts/ro.js';
import ru from './texts/ru.js';
import sk from './texts/sk.js';
import sl from './texts/sl.js';
import sv from './texts/sv.js';
import uk from './texts/uk.js';

export const TEXTS = { bg, cs, da, de, el, en, es, et, fi, fr, hr, hu, it, lt, lv, nl, pl, pt, ro, ru, sk, sl, sv, uk };

/** @param {string} text @param {Record<string, string|number>} values */
export const say = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key]);
