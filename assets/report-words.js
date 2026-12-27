/* The words for what a Match Report says in codes, in the three languages of this site.

   A report holds no sentence: a caveat is { "code": "zones_not_published", "zones": ["waist"] },
   and whoever shows it to a person says it in the person's language. What each code means is in
   the specification, 03-matching.md, Caveats and reasons. The pages that show a report take the
   words from here. Each entry has English, Italian and French, in this order; a name in braces
   is the list of names the code carries.

   build.py checks that every code of the schema has its words in the three languages, so the
   table is JSON between its braces. */
"use strict";

const REPORT_WORDS = {
  "caveats": {
    "no_size_low_signal": ["There is not enough to go by to name a size, so none is named.", "Le informazioni non bastano per indicare una taglia, quindi non ne viene indicata nessuna.", "Il n’y a pas assez d’informations pour indiquer une taille : aucune n’est indiquée."],
    "no_size_all_returned": ["This person has already sent back every size of this garment, so none is named.", "Questa persona ha già restituito ogni taglia di questo capo, quindi non ne viene indicata nessuna.", "Cette personne a déjà renvoyé chaque taille de ce vêtement : aucune n’est indiquée."],
    "no_size_history_returned": ["Past purchases point only to sizes of this garment that have already been sent back, so none is named.", "Gli acquisti passati indicano solo taglie di questo capo già restituite, quindi non ne viene indicata nessuna.", "Les achats passés n’indiquent que des tailles de ce vêtement déjà renvoyées : aucune n’est indiquée."],
    "no_size_fits": ["No size of this garment fits: {reasons}.", "Nessuna taglia di questo capo va bene: {reasons}.", "Aucune taille de ce vêtement ne convient : {reasons}."],
    "no_history_for_brand": ["No past purchase of this brand and category can help.", "Nessun acquisto passato di questa marca e di questa categoria può aiutare.", "Aucun achat passé de cette marque et de cette catégorie ne peut aider."],
    "no_history_for_garment": ["The garment names no brand, so only past purchases of this very garment could help, and there are none that do.", "Il capo non indica una marca: potrebbero aiutare solo acquisti passati di questo stesso capo, e non ce ne sono.", "Le vêtement n’indique pas de marque : seuls des achats passés de ce même vêtement pourraient aider, et il n’y en a pas."],
    "history_other_size_system": ["There are past purchases, but in another size system, so they were not used.", "Ci sono acquisti passati, ma con un altro sistema di taglie: non sono stati usati.", "Il y a des achats passés, mais dans un autre système de tailles : ils n’ont pas été utilisés."],
    "low_confidence": ["Low confidence: take this as a starting point, not as an answer.", "Confidenza bassa: prendila come un punto di partenza, non come una risposta.", "Confiance faible : à prendre comme un point de départ, pas comme une réponse."],
    "history_only": ["The size comes from past purchases alone.", "La taglia è ricavata solo dagli acquisti passati.", "La taille est déduite des seuls achats passés."],
    "measurements_estimated": ["Some of the measurements used were estimated from size labels, so the confidence has a ceiling.", "Alcune delle misure usate sono stimate dalle etichette di taglia, quindi la confidenza ha un tetto.", "Certaines des mesures utilisées sont estimées à partir des étiquettes de taille : la confiance est plafonnée."],
    "closest_size_only": ["The size named is clearly too tight or too loose somewhere: it is the closest, not one that fits.", "La taglia indicata è chiaramente troppo stretta o troppo larga in qualche zona: è la più vicina, non una che calza.", "La taille indiquée est nettement trop serrée ou trop large quelque part : c’est la plus proche, pas une taille qui va."],
    "outside_generic_ease": ["Nothing says how much ease this kind of garment is meant to have somewhere, and the size named is outside a generic range there: it may be meant to fit that way, and it may not.", "In qualche zona niente dice quanto agio debba avere questo tipo di capo, e lì la taglia indicata è fuori da un intervallo generico: può essere voluto, oppure no.", "Quelque part, rien ne dit combien d’aisance ce type de vêtement doit avoir, et la taille indiquée y sort d’une plage générique : c’est peut-être voulu, peut-être pas."],
    "critical_zone_off": ["The size named is a little tight or loose at a zone that decides the fit, and no other size of this garment comes closer there.", "La taglia indicata è un po’ stretta o abbondante in una zona che decide la vestibilità, e lì nessun’altra taglia di questo capo va meglio.", "La taille indiquée est un peu serrée ou ample dans une zone qui décide du bien-aller, et aucune autre taille de ce vêtement n’y convient mieux."],
    "returned_sizes_removed": ["Left out because already sent back for this garment: {size_labels}.", "Escluse perché già restituite per questo capo: {size_labels}.", "Écartées, car déjà renvoyées pour ce vêtement : {size_labels}."],
    "size_out_of_stock": ["The garment says that this size is out of stock.", "Il capo dichiara che questa taglia è esaurita.", "Le vêtement déclare que cette taille est épuisée."],
    "garment_without_measurements": ["Nothing could be compared: this garment publishes no measurements.", "Nessuna zona confrontabile: questo capo non pubblica misure.", "Aucune zone comparable : ce vêtement ne publie pas de mesures."],
    "critical_zones_not_published": ["The garment does not publish the measurements for these critical zones, which were not judged: {zones}.", "Il capo non pubblica le misure di queste zone critiche, che non sono state valutate: {zones}.", "Le vêtement ne publie pas les mesures de ces zones critiques, qui n’ont pas été évaluées : {zones}."],
    "zones_not_published": ["The garment does not publish the measurements for these zones, which were not judged: {zones}.", "Il capo non pubblica le misure di queste zone, che non sono state valutate: {zones}.", "Le vêtement ne publie pas les mesures de ces zones, qui n’ont pas été évaluées : {zones}."],
    "sizes_incomplete": ["Left out because they lack a measurement that decides the fit and that other sizes have: {size_labels}.", "Escluse perché manca una misura che decide la vestibilità e che le altre taglie hanno: {size_labels}.", "Écartées, car il leur manque une mesure qui décide du bien-aller et que d’autres tailles ont : {size_labels}."],
    "intended_ease_missing": ["The garment does not say how much ease it is meant to have in every zone, so the usual values of its category were used.", "Il capo non dice quanto agio deve avere in ogni zona: sono stati usati i valori tipici della categoria.", "Le vêtement ne dit pas combien d’aisance il doit avoir dans chaque zone : les valeurs habituelles de la catégorie ont été utilisées."],
    "intended_ease_reversed": ["The garment gives these zones an ease whose minimum is above its maximum, so it was not used: {zones}.", "Per queste zone il capo dichiara un agio con il minimo più alto del massimo, che non è stato usato: {zones}.", "Pour ces zones, le vêtement déclare une aisance dont le minimum dépasse le maximum, qui n’a pas été utilisée : {zones}."],
    "stretch_missing": ["The garment does not say whether its fabric stretches, so it was judged as if it did not.", "Il capo non dice se il tessuto è elastico: è stato giudicato come se non lo fosse.", "Le vêtement ne dit pas si son tissu est extensible : il a été jugé comme s’il ne l’était pas."],
    "tolerance_missing": ["The garment does not give a production tolerance, so 1 cm was assumed.", "Il capo non dichiara una tolleranza di produzione: è stato supposto 1 cm.", "Le vêtement ne déclare pas de tolérance de production : 1 cm a été supposé."],
    "duplicate_size_labels": ["The garment lists more than one size under the same label, so the label does not say which: {size_labels}.", "Il capo elenca più taglie con la stessa etichetta, che quindi non dice di quale si tratta: {size_labels}.", "Le vêtement liste plusieurs tailles sous la même étiquette, qui ne dit donc pas laquelle : {size_labels}."],
    "profile_without_usable_measurements": ["Nothing could be compared: the profile has no measurements this garment can be matched against.", "Nessuna zona confrontabile: il profilo non ha misure da confrontare con questo capo.", "Aucune zone comparable : le profil n’a pas de mesures à comparer avec ce vêtement."],
    "profile_measurements_missing": ["Some zones were not judged because the profile lacks the measurement.", "Alcune zone non sono state valutate perché nel profilo manca la misura.", "Certaines zones n’ont pas été évaluées, car la mesure manque dans le profil."],
    "profile_measurements_unknown": ["The profile has measurements under names the program does not know, which were not used: {measurements}.", "Il profilo ha misure con nomi che il programma non conosce, e che non sono state usate: {measurements}.", "Le profil a des mesures sous des noms que le programme ne connaît pas, et qui n’ont pas été utilisées : {measurements}."],
    "zones_kept_private": ["Some zones are not explained here, at the person’s request.", "Alcune zone qui non sono spiegate, per scelta della persona.", "Certaines zones ne sont pas expliquées ici, à la demande de la personne."],
    "reasons_kept_private": ["Some of the reasoning is not given here, at the person’s request.", "Una parte dei motivi qui non è riportata, per scelta della persona.", "Une partie des raisons n’est pas donnée ici, à la demande de la personne."],
    "garment_measurements_not_used": ["The garment publishes measurements the program does not use: {measurements}.", "Il capo pubblica misure che il programma non usa: {measurements}.", "Le vêtement publie des mesures que le programme n’utilise pas : {measurements}."],
    "intended_ease_not_used": ["The garment gives an ease for zones the program does not judge: {zones}.", "Il capo dichiara un agio per zone che il programma non valuta: {zones}.", "Le vêtement déclare une aisance pour des zones que le programme n’évalue pas : {zones}."],
    "critical_zones_not_supported": ["These zones are critical here, but the program cannot judge them: {zones}.", "Queste zone qui sono critiche, ma il programma non sa valutarle: {zones}.", "Ces zones sont critiques ici, mais le programme ne sait pas les évaluer : {zones}."],
    "no_critical_zones_for_category": ["The program has no critical zones for this category, so every zone weighed the same.", "Il programma non ha zone critiche per questa categoria: ogni zona ha pesato allo stesso modo.", "Le programme n’a pas de zones critiques pour cette catégorie : chaque zone a pesé autant."],
    "profile_version_newer": ["The Fit Profile is of a newer version than the program knows, and what was added since was ignored.", "Il Fit Profile è di una versione più recente di quella che il programma conosce: ciò che è stato aggiunto dopo è stato ignorato.", "Le Fit Profile est d’une version plus récente que celle que le programme connaît : ce qui a été ajouté depuis a été ignoré."],
    "garment_version_newer": ["The Cut Profile is of a newer version than the program knows, and what was added since was ignored.", "Il Cut Profile è di una versione più recente di quella che il programma conosce: ciò che è stato aggiunto dopo è stato ignorato.", "Le Cut Profile est d’une version plus récente que celle que le programme connaît : ce qui a été ajouté depuis a été ignoré."]
  },
  "suggestions": {
    "add_measurements": ["Add to the profile: {measurements}.", "Aggiungi al profilo: {measurements}.", "Ajoutez au profil : {measurements}."],
    "remeasure": ["Take again with a tape: {measurements}.", "Rimisura con il metro: {measurements}.", "Reprenez avec un mètre ruban : {measurements}."],
    "record_outcomes": ["Record how past garments actually fitted: nothing helps more.", "Registra come calzano davvero i capi che hai avuto: è l’informazione che aiuta di più.", "Notez comment vos vêtements passés allaient vraiment : c’est l’information la plus utile."]
  },
  "reasons": {
    "already_returned": ["already sent back", "già restituita", "déjà renvoyée"],
    "too_tight_to_alter": ["too tight where it cannot be let out", "troppo stretta dove non si può allargare", "trop serrée là où elle ne peut pas être élargie"],
    "outside_person_limit": ["outside a limit the person has set", "fuori da un limite posto dalla persona", "hors d’une limite fixée par la personne"],
    "not_measured": ["not measured where the fit is decided", "non misurata dove si decide la vestibilità", "non mesurée là où se décide le bien-aller"],
    "garment_not_measured": ["the garment does not publish this measurement", "il capo non pubblica questa misura", "le vêtement ne publie pas cette mesure"],
    "body_not_measured": ["the profile does not have this measurement", "nel profilo questa misura manca", "cette mesure manque dans le profil"],
    "from_history": ["the size comes from past purchases", "la taglia viene dagli acquisti passati", "la taille vient des achats passés"]
  },
  "assessments": {
    "too_tight": ["Too tight", "Troppo stretto", "Trop serré"],
    "snug": ["Snug", "Aderente", "Ajusté"],
    "as_cut": ["As cut", "Come da taglio", "Conforme à la coupe"],
    "roomy": ["Roomy", "Abbondante", "Ample"],
    "too_loose": ["Too loose", "Troppo largo", "Trop large"],
    "too_short": ["Too short", "Troppo corto", "Trop court"],
    "short": ["Short", "Un po’ corto", "Un peu court"],
    "long": ["Long", "Un po’ lungo", "Un peu long"],
    "too_long": ["Too long", "Troppo lungo", "Trop long"],
    "unknown": ["Not assessable", "Non valutabile", "Non évaluable"]
  },
  "zones": {
    "overall": ["Overall", "Complessiva", "Ensemble"],
    "neck": ["Neck", "Collo", "Col"],
    "shoulders": ["Shoulders", "Spalle", "Épaules"],
    "chest": ["Chest", "Torace", "Poitrine"],
    "bust": ["Bust", "Seno", "Buste"],
    "waist": ["Waist", "Vita", "Taille"],
    "hip": ["Hip", "Fianchi", "Hanches"],
    "thigh": ["Thigh", "Coscia", "Cuisse"],
    "calf": ["Calf", "Polpaccio", "Mollet"],
    "sleeve_length": ["Sleeve", "Manica", "Manche"],
    "arm_width": ["Upper arm", "Braccio", "Haut du bras"],
    "inseam": ["Inseam", "Interno gamba", "Entrejambe"],
    "rise": ["Rise", "Cavallo", "Montant"],
    "total_length": ["Length", "Lunghezza", "Longueur"],
    "foot_length": ["Foot length", "Lunghezza del piede", "Longueur du pied"],
    "foot_width": ["Foot width", "Larghezza del piede", "Largeur du pied"]
  },
  "measurements": {
    "neck_circumference": ["neck", "collo", "cou"],
    "shoulder_width": ["shoulders", "spalle", "épaules"],
    "chest_circumference": ["chest", "torace", "poitrine"],
    "waist_circumference": ["waist", "vita", "taille"],
    "trouser_waist_circumference": ["trouser waist", "vita dei pantaloni", "taille du pantalon"],
    "hip_circumference": ["hips", "fianchi", "hanches"],
    "thigh_circumference": ["thigh", "coscia", "cuisse"],
    "arm_length": ["arm", "braccio", "bras"],
    "inseam": ["inside leg", "interno gamba", "entrejambe"]
  }
};

/* What a page needs to show a report, in one language: "en", "it" or "fr". */
function reportWords(lang) {
  const column = { it: 1, fr: 2 }[lang] || 0;
  const strange = ["The report says something this page does not know: ",
                   "Il report dice qualcosa che questa pagina non conosce: ",
                   "Le rapport dit quelque chose que cette page ne connaît pas : "][column];
  const or = [" or ", " o ", " ou "][column];

  const word = (group, name) => (REPORT_WORDS[group][name] || [])[column];
  const reason = (code) => word("reasons", code) || code;

  /* a caveat or a suggestion: its sentence, with the names it carries in it */
  function notice(group, entry) {
    const sentence = word(group, entry.code);
    if (!sentence) return strange + entry.code + ".";
    return sentence.replace(/\{(\w+)\}/g, (_, detail) => {
      const names = entry[detail] || [];
      if (detail === "reasons") return names.map(reason).join(or);
      if (detail === "zones") return names.map(n => (word("zones", n) || n).toLocaleLowerCase(lang)).join(", ");
      if (group === "suggestions") return names.map(n => word("measurements", n) || n).join(", ");
      return names.join(", ");    // size labels, and the names of fields, as the documents write them
    });
  }

  return {
    caveat: (entry) => notice("caveats", entry),
    suggestion: (entry) => notice("suggestions", entry),
    reason,
    assessment: (code) => word("assessments", code) || code,
    zone: (name) => word("zones", name) || name
  };
}
