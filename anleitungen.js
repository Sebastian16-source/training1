"use strict";
// Ausführliche Anleitungen je Übung – ergänzen die Kurzanleitung ("tipps") in data.js.
// einstellen: Gerät, Bank, Griff, Stand · fehler: häufige Fehler · spueren: wo du die Übung merken solltest
const ANLEITUNG = {
  // ---------- Beine ----------
  Smith_Machine_Squat: {
    einstellen: "Stange auf Schulterhöhe einhängen, Sicherheitsstopper knapp unter die tiefste Position. Füße schulterbreit und etwa eine halbe Fußlänge vor der Stange.",
    fehler: ["Knie fallen beim Hochdrücken nach innen – aktiv nach außen über die Zehen schieben.", "Fersen heben ab – Füße etwas weiter nach vorne stellen.", "Nur halb tief – lieber weniger Gewicht und tiefer."],
    spueren: "Vorderer Oberschenkel, je tiefer, desto mehr auch Gesäß.",
  },
  Leg_Press: {
    einstellen: "Rückenlehne so, dass die Knie am Start etwa 90° gebeugt sind. Füße schulterbreit mittig auf der Platte.",
    fehler: ["Po hebt sich unten vom Polster – Bewegung früher stoppen.", "Knie vorne ganz durchdrücken – kurz davor stoppen."],
    spueren: "Vorderer Oberschenkel und Gesäß.",
  },
  Goblet_Squat: {
    einstellen: "Eine Kurzhantel senkrecht an einem Ende mit beiden Händen vor der Brust halten. Füße etwas breiter als schulterbreit, Zehen leicht nach außen.",
    fehler: ["Oberkörper kippt nach vorne – Hantel nah an der Brust, Ellbogen nach unten.", "Fersen heben ab – mehr in die Hüfte setzen."],
    spueren: "Vorderer Oberschenkel, Gesäß und der Rumpf hält mit.",
  },
  Dumbbell_Squat: {
    einstellen: "Hanteln seitlich neben dem Körper, Füße schulterbreit.",
    fehler: ["Rücken rundet sich unten – nur so tief, wie er gerade bleibt.", "Griff gibt nach, bevor die Beine müde sind – dann lieber Goblet Squat."],
    spueren: "Vorderer Oberschenkel und Gesäß.",
  },
  Bodyweight_Squat: {
    einstellen: "Füße schulterbreit, Zehen leicht nach außen, Arme nach vorne.",
    fehler: ["Zu schnell runterfallen – 3 Sek. absenken.", "Knie fallen nach innen."],
    spueren: "Vorderer Oberschenkel und Gesäß.",
  },
  Dumbbell_Lunges: {
    einstellen: "Hanteln seitlich, aufrecht stehen. Genug Platz nach vorne lassen.",
    fehler: ["Schritt zu kurz – das vordere Knie schiebt weit über die Zehen.", "Oberkörper fällt nach vorne – Brust bleibt oben."],
    spueren: "Vorderer Oberschenkel und Gesäß des vorderen Beins.",
  },
  Dumbbell_Step_Ups: {
    einstellen: "Bank flach und stabil stellen, Höhe so, dass das Knie oben etwa 90° gebeugt ist. Hanteln seitlich.",
    fehler: ["Mit dem unteren Bein abstoßen – es soll nur leicht mithelfen.", "Oben ins Hohlkreuz kippen."],
    spueren: "Oberschenkel und Gesäß des oberen Beins.",
  },
  Dumbbell_Rear_Lunge: {
    einstellen: "Hanteln seitlich, Füße hüftbreit.",
    fehler: ["Schritt nach hinten zu kurz.", "Vorderes Knie wackelt nach innen."],
    spueren: "Vorderes Bein: Oberschenkel und Gesäß.",
  },
  Bodyweight_Walking_Lunge: {
    einstellen: "Einen freien Gang von ein paar Metern suchen.",
    fehler: ["Schritte zu klein.", "Hinteres Knie knallt auf den Boden – kontrolliert absenken."],
    spueren: "Oberschenkel und Gesäß.",
  },
  Split_Squat_with_Dumbbells: {
    einstellen: "Vor die Bank stellen, ein Fuß mit dem Spann auf die Bank. Stell dich so weit vor, dass das vordere Schienbein unten etwa senkrecht steht. Erst ohne Gewicht den Abstand finden.",
    fehler: ["Vorderer Fuß zu nah an der Bank – das Knie schiebt weit nach vorne.", "Mit dem hinteren Bein mitdrücken.", "Schwanken – Blick auf einen festen Punkt, Rumpf fest."],
    spueren: "Vorderer Oberschenkel und Gesäß; leicht nach vorne geneigt mehr Gesäß, aufrecht mehr Oberschenkel.",
  },
  "Smith_Single-Leg_Split_Squat": {
    einstellen: "Stange auf Schulterhöhe, Bank 60–90 cm dahinter. Stopper knapp über Kniehöhe. Erst ohne Gewicht den Fußabstand testen.",
    fehler: ["Vorderer Fuß zu weit unter der Stange – Knie schiebt zu weit vor.", "Nicht tief genug."],
    spueren: "Vorderer Oberschenkel und Gesäß.",
  },
  "Smith_Machine_Stiff-Legged_Deadlift": {
    einstellen: "Stange auf Oberschenkelmitte einhängen, Füße hüftbreit unter der Stange, Griff schulterbreit.",
    fehler: ["Rücken rundet sich – nur so tief, wie er gerade bleibt.", "Knie werden zur Kniebeuge gebeugt – sie bleiben fast gestreckt.", "Stange weg vom Körper."],
    spueren: "Deutlicher Zug in der Beinrückseite, oben Gesäß. Nicht im unteren Rücken.",
  },
  "Stiff-Legged_Dumbbell_Deadlift": {
    einstellen: "Hanteln vor den Oberschenkeln, Füße hüftbreit, Knie locker.",
    fehler: ["Hanteln wandern nach vorne weg – nah an den Beinen führen.", "Rücken rund."],
    spueren: "Beinrückseite dehnt sich unten deutlich, oben arbeitet das Gesäß.",
  },
  Smith_Machine_Hip_Thrust: {
    einstellen: "Flachbank quer hinter die Multipresse. Stange so tief einhängen, dass sie über deiner Hüfte liegt, wenn du vor der Bank auf dem Boden sitzt. Polster oder gefaltetes Handtuch dazwischen, Füße hüftbreit.",
    fehler: ["Oben ins Hohlkreuz drücken – Kinn zur Brust, Rippen unten lassen.", "Füße zu weit weg – dann arbeitet die Beinrückseite mehr als das Gesäß.", "Unten nicht tief genug."],
    spueren: "Gesäß, oben ein deutliches Brennen.",
  },
  Pull_Through: {
    einstellen: "Seil ans untere Kabel, mit dem Rücken zum Turm zwei große Schritte nach vorne, breiter Stand.",
    fehler: ["Mit den Armen ziehen.", "In die Knie gehen statt die Hüfte nach hinten zu schieben."],
    spueren: "Gesäß und Beinrückseite.",
  },
  Single_Leg_Glute_Bridge: {
    einstellen: "Rückenlage, ein Fuß nah am Po aufgestellt, das andere Bein angezogen.",
    fehler: ["Hüfte kippt zur Seite.", "Aus dem unteren Rücken drücken."],
    spueren: "Gesäß des Standbeins.",
  },
  Butt_Lift_Bridge: {
    einstellen: "Rückenlage, Füße hüftbreit nah am Po.",
    fehler: ["Hohlkreuz oben.", "Zu schnell – oben halten."],
    spueren: "Gesäß.",
  },
  Superman: {
    einstellen: "Bauchlage auf einer Matte, Arme lang nach vorne.",
    fehler: ["Kopf in den Nacken – Blick bleibt zum Boden.", "Zu hoch reißen."],
    spueren: "Unterer Rücken und Gesäß.",
  },
  Natural_Glute_Ham_Raise: {
    einstellen: "Sitz des Latzugs so hoch, dass du kniend die Fersen fest unter das Knie-Polster klemmen kannst. Weiche Unterlage unter die Knie. Mit dem Gesicht vom Gerät weg.",
    fehler: ["In der Hüfte abknicken – Körper bleibt eine gerade Linie.", "Zu schnell fallen lassen – das Absenken ist die eigentliche Übung.", "Zu viel auf einmal: Starte mit 3–5 Wiederholungen, die Beinrückseite ist danach oft tagelang verkatert."],
    spueren: "Beinrückseite, kräftig – vor allem in der zweiten Hälfte.",
  },
  // ---------- Waden ----------
  Calf_Press_On_The_Leg_Press_Machine: {
    einstellen: "Beinpresse auf, Sicherung bleibt drin. Nur die Fußballen unten auf die Platte, Beine fast gestreckt.",
    fehler: ["Federn statt ganz absenken.", "Knie beugen und mitdrücken."],
    spueren: "Waden, unten deutliche Dehnung.",
  },
  Smith_Machine_Calf_Raise: {
    einstellen: "Hantelscheibe oder Stufe unter die Stange, Stange auf dem oberen Rücken.",
    fehler: ["Halbe Bewegung – ganz tief und ganz hoch.", "Wippen."],
    spueren: "Waden.",
  },
  Standing_Dumbbell_Calf_Raise: {
    einstellen: "Ballen auf eine Stufe, eine Hand hält sich fest, die andere hält die Hantel (einbeinig geht schwerer).",
    fehler: ["Nicht tief genug absenken.", "Zu schnell."],
    spueren: "Waden.",
  },
  "Dumbbell_Seated_One-Leg_Calf_Raise": {
    einstellen: "Am Bankende sitzen, Fußballen auf eine Hantelscheibe, Hantel quer auf den Oberschenkel knapp über dem Knie, mit beiden Händen halten.",
    fehler: ["Ferse nicht tief genug.", "Mit den Händen die Hantel hochziehen."],
    spueren: "Tief in der Wade (Schollenmuskel).",
  },
  // ---------- Brust ----------
  Smith_Machine_Bench_Press: {
    einstellen: "Flachbank so unter die Stange, dass sie über der unteren Brust läuft. Stopper knapp über der Brust einstellen. Griff etwas breiter als schulterbreit.",
    fehler: ["Ellbogen 90° vom Körper – eher 45°, schont die Schulter.", "Po hebt von der Bank.", "Stange prallt auf der Brust ab."],
    spueren: "Brust, dazu vordere Schulter und Trizeps.",
  },
  Smith_Machine_Incline_Bench_Press: {
    einstellen: "Bank auf 30° unter die Stange, die Stange läuft über der oberen Brust (unter den Schlüsselbeinen).",
    fehler: ["Bank zu steil – dann arbeitet vor allem die Schulter.", "Stange senkt sich zum Hals."],
    spueren: "Obere Brust.",
  },
  Dumbbell_Bench_Press: {
    einstellen: "Hanteln auf die Oberschenkel, hinlegen und die Hanteln mit den Knien hochbringen. Schulterblätter zusammen, Füße fest.",
    fehler: ["Hanteln oben aneinanderschlagen.", "Unten nicht tief genug – auf Brusthöhe absenken."],
    spueren: "Brust, dazu Trizeps und vordere Schulter.",
  },
  Incline_Dumbbell_Press: {
    einstellen: "Bank auf 30°, Hanteln mit den Knien hochbringen.",
    fehler: ["Bank steiler als 45°.", "Ellbogen weit seitlich."],
    spueren: "Obere Brust.",
  },
  Standing_Cable_Chest_Press: {
    einstellen: "Beide Kabel auf Brusthöhe, Schrittstellung mit dem Rücken zum Turm.",
    fehler: ["Oberkörper kippt nach vorne.", "Mehr Gewicht, als du stabil halten kannst."],
    spueren: "Brust und Rumpf.",
  },
  Dumbbell_Floor_Press: {
    einstellen: "Rückenlage am Boden, Knie gebeugt.",
    fehler: ["Ellbogen knallen auf den Boden."],
    spueren: "Brust und Trizeps.",
  },
  Pushups: {
    einstellen: "Hände etwas breiter als schulterbreit, Körper eine Linie.",
    fehler: ["Hüfte hängt durch.", "Nur halbe Bewegung."],
    spueren: "Brust, Trizeps, Rumpf.",
  },
  "Decline_Push-Up": {
    einstellen: "Füße auf die Bank, Hände auf den Boden.",
    fehler: ["Hüfte knickt ein."],
    spueren: "Obere Brust und Schultern.",
  },
  Cable_Crossover: {
    einstellen: "Beide Kabel oben, Griffe nehmen, ein Schritt nach vorne, leicht vorgebeugt.",
    fehler: ["Arme werden gebeugt und gestreckt – es ist kein Drücken.", "Zu schwer, dann zieht der Oberkörper mit."],
    spueren: "Brust, besonders unten und innen.",
  },
  Low_Cable_Crossover: {
    einstellen: "Beide Kabel ganz unten, ein Schritt nach vorne.",
    fehler: ["Mit den Schultern hochziehen."],
    spueren: "Obere Brust.",
  },
  Incline_Cable_Flye: {
    einstellen: "Schrägbank (30–45°) mittig zwischen die unteren Kabel.",
    fehler: ["Ellbogenwinkel ändert sich.", "Nicht weit genug öffnen."],
    spueren: "Obere Brust, unten Dehnung.",
  },
  Flat_Bench_Cable_Flyes: {
    einstellen: "Flachbank mittig zwischen die unteren Kabel, Griffe vor dem Hinlegen greifen.",
    fehler: ["Arme zu gestreckt – das belastet die Ellbogen.", "Zu weit öffnen, bis es in der Schulter zieht."],
    spueren: "Brust.",
  },
  Dumbbell_Flyes: {
    einstellen: "Flachbank, Hanteln über der Brust, Handflächen zueinander.",
    fehler: ["Zu schwer – die Arme werden zu Drückern."],
    spueren: "Brust, unten Dehnung.",
  },
  Incline_Dumbbell_Flyes: {
    einstellen: "Bank auf 30°, leichte Hanteln wählen – Fliegende brauchen viel weniger Gewicht als Drücken.",
    fehler: ["Zu tief, bis es in der Schulter sticht.", "Arme werden gebeugt und gestreckt."],
    spueren: "Obere Brust, unten deutliche Dehnung.",
  },
  // ---------- Schulter ----------
  Seated_Dumbbell_Press: {
    einstellen: "Lehne fast senkrecht (75–90°), Hanteln mit den Knien auf Schulterhöhe bringen.",
    fehler: ["Hohlkreuz – Rücken an die Lehne.", "Hanteln zu weit vorne."],
    spueren: "Schultern und Trizeps.",
  },
  Smith_Machine_Overhead_Shoulder_Press: {
    einstellen: "Bank mit fast senkrechter Lehne so unter die Stange, dass sie vor dem Gesicht läuft.",
    fehler: ["Stange hinter den Kopf – schlecht für die Schulter.", "Po rutscht nach vorne."],
    spueren: "Schultern und Trizeps.",
  },
  Dumbbell_Shoulder_Press: {
    einstellen: "Hanteln auf Schulterhöhe, hüftbreit stehen, Po und Bauch fest.",
    fehler: ["Ins Hohlkreuz fallen.", "Schwung aus den Beinen."],
    spueren: "Schultern, Trizeps, Rumpf.",
  },
  Arnold_Dumbbell_Press: {
    einstellen: "Aufrecht sitzen, Hanteln vor dem Gesicht.",
    fehler: ["Drehung zu schnell."],
    spueren: "Vordere und seitliche Schulter.",
  },
  "Handstand_Push-Ups": {
    einstellen: "Hände etwa 20 cm vor der Wand.",
    fehler: ["Kopf knallt auf den Boden – Kissen unterlegen."],
    spueren: "Schultern und Trizeps.",
  },
  Side_Lateral_Raise: {
    einstellen: "Leichte Hanteln, leicht vorgebeugt stehen.",
    fehler: ["Schwung aus dem Oberkörper.", "Schultern ziehen zu den Ohren – Nacken arbeitet statt Schulter.", "Höher als Schulterhöhe heben."],
    spueren: "Seitlich an der Schulter.",
  },
  Seated_Side_Lateral_Raise: {
    einstellen: "Aufrecht am Bankende, Hanteln hängen neben der Bank.",
    fehler: ["Schultern hochziehen."],
    spueren: "Seitlich an der Schulter.",
  },
  "Standing_Low-Pulley_Deltoid_Raise": {
    einstellen: "Ein Kabel ganz unten, Einzelgriff. Seitlich zum Turm stellen, die äußere Hand greift.",
    fehler: ["Oberkörper kippt weg.", "Zu schwer."],
    spueren: "Seitlich an der Schulter, auch unten schon Spannung.",
  },
  "One-Arm_Incline_Lateral_Raise": {
    einstellen: "Bank auf etwa 45°, seitlich dagegen lehnen. Leichte Hantel – die Übung ist schwerer, als sie aussieht.",
    fehler: ["Arm zu weit hinter den Körper.", "Schwung."],
    spueren: "Seitliche Schulter, besonders im unteren Teil.",
  },
  Face_Pull: {
    einstellen: "Seil am Kabel auf Kopf- bis Stirnhöhe, Griff mit Daumen nach hinten.",
    fehler: ["Mit dem Rücken zurücklehnen.", "Ellbogen sinken nach unten – sie bleiben hoch."],
    spueren: "Hintere Schulter und zwischen den Schulterblättern.",
  },
  Cable_Rear_Delt_Fly: {
    einstellen: "Beide Kabel auf Schulter- bis Kopfhöhe, ohne Griff direkt am Kabel oder mit Einzelgriffen über Kreuz.",
    fehler: ["Schulterblätter zusammenziehen statt die Arme führen.", "Zu schwer."],
    spueren: "Hintere Schulter.",
  },
  Reverse_Flyes: {
    einstellen: "Leichte Hanteln, weit vorgebeugt, Rücken gerade.",
    fehler: ["Aufrichten mit Schwung."],
    spueren: "Hintere Schulter.",
  },
  Dumbbell_Lying_Rear_Lateral_Raise: {
    einstellen: "Bank auf die erste Stufe schräg stellen, mit der Brust darauf, Kinn über dem Ende.",
    fehler: ["Brust hebt von der Bank ab.", "Schulterblätter weit zusammenziehen – das nimmt der hinteren Schulter Arbeit."],
    spueren: "Hintere Schulter.",
  },
  "Cable_Rope_Rear-Delt_Rows": {
    einstellen: "Seil am Rudergerät bzw. unteren Kabel, aufrecht sitzen.",
    fehler: ["Ellbogen sinken – sie bleiben auf Schulterhöhe.", "Zurücklehnen."],
    spueren: "Hintere Schulter und oberer Rücken.",
  },
  // ---------- Rücken ----------
  "Wide-Grip_Lat_Pulldown": {
    einstellen: "Knie-Polster so, dass die Oberschenkel fest darunter sind. Griff etwa 1,5-mal schulterbreit.",
    fehler: ["Weit zurücklehnen und mit Schwung ziehen.", "Stange hinter den Kopf ziehen.", "Oben nicht ganz strecken."],
    spueren: "Breiter Rücken unter den Achseln.",
  },
  "Close-Grip_Front_Lat_Pulldown": {
    einstellen: "Enger Griff (oder V-Griff), Knie unter dem Polster.",
    fehler: ["Nur mit den Armen ziehen – Ellbogen zur Hüfte denken."],
    spueren: "Breiter Rücken.",
  },
  Underhand_Cable_Pulldowns: {
    einstellen: "Stange im Untergriff, Hände etwas enger als schulterbreit.",
    fehler: ["Zu weit zurücklehnen.", "Handgelenke abknicken."],
    spueren: "Breiter Rücken und Bizeps.",
  },
  One_Arm_Lat_Pulldown: {
    einstellen: "Einzelgriff am oberen Kabel, kniend oder sitzend.",
    fehler: ["Oberkörper dreht weg."],
    spueren: "Breiter Rücken der Zugseite, oben Dehnung.",
  },
  "Straight-Arm_Pulldown": {
    einstellen: "Stange oder Seil am oberen Kabel, zwei Schritte zurück, leicht vorgebeugt.",
    fehler: ["Arme beugen – dann wird es ein Trizepsdrücken."],
    spueren: "Breiter Rücken.",
  },
  "Bent-Arm_Dumbbell_Pullover": {
    einstellen: "Quer über die Flachbank, nur die Schultern liegen auf.",
    fehler: ["Zu tief bei steifer Schulter."],
    spueren: "Breiter Rücken und Brust, Dehnung hinter dem Kopf.",
  },
  Pullups: {
    einstellen: "Obergriff etwas breiter als schulterbreit.",
    fehler: ["Schwung aus den Beinen.", "Nur halbe Wiederholungen."],
    spueren: "Breiter Rücken und Bizeps.",
  },
  "Chin-Up": {
    einstellen: "Untergriff schulterbreit.",
    fehler: ["Unten nicht ganz strecken."],
    spueren: "Rücken und Bizeps.",
  },
  Seated_Cable_Rows: {
    einstellen: "Füße gegen die Platte, Knie leicht gebeugt. V-Griff oder Stange.",
    fehler: ["Mit dem Oberkörper vor- und zurückschaukeln.", "Schultern nach oben ziehen."],
    spueren: "Mittlerer Rücken zwischen den Schulterblättern, dazu Bizeps.",
  },
  "Seated_One-arm_Cable_Pulley_Rows": {
    einstellen: "Wie beim Kabelrudern sitzen, aber mit Einzelgriff. Die freie Hand stützt am Oberschenkel.",
    fehler: ["Oberkörper dreht mit.", "Ellbogen geht weit vom Körper weg."],
    spueren: "Rücken der Zugseite, vorne deutliche Dehnung.",
  },
  "One-Arm_Dumbbell_Row": {
    einstellen: "Gleichseitiges Knie und Hand auf die Flachbank, das andere Bein steht.",
    fehler: ["Oberkörper dreht auf.", "Hantel zur Brust statt zur Hüfte."],
    spueren: "Breiter Rücken der Zugseite.",
  },
  Smith_Machine_Bent_Over_Row: {
    einstellen: "Stange knapp unter Kniehöhe, schulterbreiter Griff.",
    fehler: ["Aufrichten beim Ziehen.", "Rücken rund."],
    spueren: "Mittlerer und oberer Rücken.",
  },
  Dumbbell_Incline_Row: {
    einstellen: "Bank auf etwa 30°, Bauchlage, Füße am Boden.",
    fehler: ["Brust hebt von der Bank ab."],
    spueren: "Mittlerer Rücken und hintere Schulter.",
  },
  "Bent_Over_Two-Dumbbell_Row": {
    einstellen: "Vorgebeugt etwa 45°, Knie leicht gebeugt.",
    fehler: ["Rücken rund.", "Mit Schwung."],
    spueren: "Rücken.",
  },
  Inverted_Row: {
    einstellen: "Stange der Multipresse auf Hüfthöhe einhängen, darunter legen.",
    fehler: ["Hüfte hängt durch."],
    spueren: "Rücken und Bizeps.",
  },
  // ---------- Arme ----------
  Dumbbell_Bicep_Curl: {
    einstellen: "Aufrecht stehen, Hanteln seitlich.",
    fehler: ["Schwung aus dem Rücken.", "Ellbogen wandern nach vorne."],
    spueren: "Bizeps.",
  },
  Hammer_Curls: {
    einstellen: "Hanteln im Hammergriff (Daumen oben).",
    fehler: ["Schwung."],
    spueren: "Bizeps und Unterarm außen.",
  },
  Concentration_Curls: {
    einstellen: "Bankende, Beine breit, Ellbogen innen am Oberschenkel abstützen.",
    fehler: ["Den Oberkörper zurückziehen statt den Arm beugen.", "Unten nicht strecken."],
    spueren: "Bizeps, oben starke Anspannung.",
  },
  Standing_Biceps_Cable_Curl: {
    einstellen: "Stange am unteren Kabel, einen kleinen Schritt zurück.",
    fehler: ["Ellbogen kommen nach vorne."],
    spueren: "Bizeps.",
  },
  "Cable_Hammer_Curls_-_Rope_Attachment": {
    einstellen: "Seil am unteren Kabel.",
    fehler: ["Schwung."],
    spueren: "Bizeps und Unterarm.",
  },
  Incline_Dumbbell_Curl: {
    einstellen: "Bank auf 45–60°, zurücklehnen, Arme hängen senkrecht.",
    fehler: ["Ellbogen schieben nach vorne.", "Zu schwer – hier reicht deutlich weniger als stehend."],
    spueren: "Bizeps, unten starke Dehnung.",
  },
  Triceps_Pushdown: {
    einstellen: "Stange am oberen Kabel, Ellbogen an der Seite.",
    fehler: ["Ellbogen wandern nach vorne.", "Mit dem Oberkörper drücken."],
    spueren: "Trizeps (Rückseite Oberarm).",
  },
  "Triceps_Pushdown_-_Rope_Attachment": {
    einstellen: "Seil am oberen Kabel, Hände an den Enden.",
    fehler: ["Ellbogen bewegen sich.", "Unten nicht auseinanderziehen."],
    spueren: "Trizeps.",
  },
  Cable_Rope_Overhead_Triceps_Extension: {
    einstellen: "Seil am unteren Kabel (oder auf Hüfthöhe), umdrehen, Seil hinter dem Kopf, Schrittstellung.",
    fehler: ["Ellbogen gehen weit auseinander.", "Ins Hohlkreuz."],
    spueren: "Trizeps, unten starke Dehnung.",
  },
  Standing_Dumbbell_Triceps_Extension: {
    einstellen: "Eine Hantel mit beiden Händen am oberen Ende, über dem Kopf.",
    fehler: ["Hohlkreuz – Bauch fest."],
    spueren: "Trizeps.",
  },
  Lying_Dumbbell_Tricep_Extension: {
    einstellen: "Flachbank, Hanteln über der Brust.",
    fehler: ["Ellbogen gehen auseinander.", "Oberarme bewegen sich mit."],
    spueren: "Trizeps.",
  },
  "Smith_Machine_Close-Grip_Bench_Press": {
    einstellen: "Flachbank unter die Stange, Griff schulterbreit.",
    fehler: ["Griff zu eng – belastet die Handgelenke."],
    spueren: "Trizeps und innere Brust.",
  },
  Tricep_Dumbbell_Kickback: {
    einstellen: "Vorgebeugt, Hand und Knie auf der Bank.",
    fehler: ["Oberarm sinkt ab."],
    spueren: "Trizeps.",
  },
  Bench_Dips: {
    einstellen: "Hände hinter dir auf die Bank.",
    fehler: ["Zu tief, bis die Schulter vorne zieht."],
    spueren: "Trizeps.",
  },
  // ---------- Rumpf ----------
  Ab_Crunch_Machine: {
    einstellen: "Sitz so einstellen, dass die Polster bzw. Griffe auf Brusthöhe sind, Füße unter die Rollen.",
    fehler: ["Mit den Armen ziehen.", "Nur in der Hüfte beugen – den Rücken einrollen."],
    spueren: "Gerader Bauchmuskel.",
  },
  Cable_Crunch: {
    einstellen: "Seil am oberen Kabel, davor knien.",
    fehler: ["Po geht zu den Fersen – die Hüfte bleibt."],
    spueren: "Bauch.",
  },
  Plank: { einstellen: "Ellbogen unter den Schultern.", fehler: ["Hüfte hängt durch.", "Po zu hoch."], spueren: "Bauch und ganzer Rumpf." },
  Side_Bridge: { einstellen: "Ellbogen unter der Schulter.", fehler: ["Hüfte sinkt ab."], spueren: "Seitlicher Rumpf." },
  Dead_Bug: { einstellen: "Rückenlage, Arme zur Decke.", fehler: ["Unterer Rücken hebt sich."], spueren: "Tiefe Bauchmuskeln." },
  Hanging_Leg_Raise: { einstellen: "An der Klimmzugstange hängen.", fehler: ["Schwingen."], spueren: "Unterer Bauch." },
  Pallof_Press: { einstellen: "Kabel auf Brusthöhe, seitlich stehen.", fehler: ["Körper dreht mit."], spueren: "Seitlicher Rumpf." },
  Standing_Cable_Wood_Chop: { einstellen: "Kabel oben, seitlich stehen.", fehler: ["Nur mit den Armen ziehen."], spueren: "Seitlicher Bauch." },
  Reverse_Crunch: { einstellen: "Rückenlage, Knie angezogen.", fehler: ["Schwung aus den Beinen."], spueren: "Unterer Bauch." },
};

// Für alle Übungen gleich – passend zur Art der Übung
const ANLEITUNG_ALLGEMEIN = {
  atmung: {
    kg: "Vor der Bewegung einatmen und den Bauch fest anspannen. In der anstrengenden Phase ausatmen, beim Zurückgehen einatmen.",
    wdh: "In der anstrengenden Phase ausatmen, beim Zurückgehen einatmen. Nie die Luft lange anhalten.",
    sek: "Ruhig weiteratmen, nicht die Luft anhalten.",
  },
  tempo: {
    kg: "Etwa 2–3 Sek. kontrolliert zurück (absenken), kurz ohne Abfedern, dann zügig, aber kontrolliert zurück. Kein Schwung.",
    wdh: "Kontrolliert, etwa 2 Sek. für den leichteren Teil – kein Schwung.",
    sek: "Position sauber halten. Wird die Form schlechter, ist der Satz vorbei.",
  },
  gewicht: "Gewicht so wählen, dass du den Wiederholungsbereich mit sauberer Technik schaffst und am Ende noch die angegebene Reserve hättest. Beim ersten Mal lieber zu leicht beginnen.",
};
