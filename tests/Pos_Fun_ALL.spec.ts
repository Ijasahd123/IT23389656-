import { test, expect } from '@playwright/test';
import { openChangathi, typeHuman, getValue } from './utils/changathiHelper';

const POS_TESTS = [
  { id: "Pos_Fun_0001", name: "Convert a short daily greeting phrase", input: "naan veetla irukken" },
  { id: "Pos_Fun_0002", name: "compound", input: "Naan velila poganum aanak neram illa " },
  { id: "Pos_Fun_0003", name: "Complex sentences", input: "avan vandhadhukku munnaadi naan poiten " },
  { id: "Pos_Fun_0004", name: "Convert a Interrogative word", input: "neenga nallaa irukkingala? " },
  { id: "Pos_Fun_0005", name: "Convert a Imperative word", input: "aval udan pesa vendam " },
  { id: "Pos_Fun_0006", name: "Convert a positive form", input: "nee periya aal aaguva " },
  { id: "Pos_Fun_0007", name: "Convert a negative form", input: "naan marakka maaten" },
  { id: "Pos_Fun_0008", name: "Convert a common greeting phrase", input: "pirandha naal vaazhthukkal" },
  { id: "Pos_Fun_0009", name: "Convert request phrase", input: "idha konjam paathukkelumaa? " },
  { id: "Pos_Fun_0010", name: "Convert a request", input: "idha konjam paathukkelumaa?" },
  { id: "Pos_Fun_0011", name: "Convert polite request", input: "thayavu seithu indha vishayaththil enakku kaiedu seyyalama? " },
  { id: "Pos_Fun_0012", name: "Convert informal greeting", input: "Anna, enna solreenga? " },
  { id: "Pos_Fun_0013", name: "Convert present tense", input: "naan ippo thoonga poren " },
  { id: "Pos_Fun_0014", name: "Convert daily language usage", input: "naan ippo thoonga poren " },
  { id: "Pos_Fun_0015", name: "Convert future tense", input: "naan naalai varamaaten" },
  { id: "Pos_Fun_0016", name: "Convert daily need sentence", input: "naan ippo thoonga poren" },
  { id: "Pos_Fun_0017", name: "Convert formatting instruction", input: "ennala seiya mudiyadhu " },
  { id: "Pos_Fun_0018", name: "Convert past tense", input: "naan netru vaithiyasalai ponen " },
  { id: "Pos_Fun_0019", name: "Convert future negative", input: "naan naalai varamaaten " },
  { id: "Pos_Fun_0020", name: "Convert inability statement", input: "ennala seiya mudiyadhu " },
  { id: "Pos_Fun_0021", name: "Convert interrogative", input: "nee varuviya " },
  { id: "Pos_Fun_0022", name: "Convert interrogative (polite)", input: "neenga vaariyaa " },
  { id: "Pos_Fun_0023", name: "Convert polite request (long)", input: "thayavu seidhu thevayana thakavalgalai valangi engalukku udhavungal " },
  { id: "Pos_Fun_0024", name: "Convert request phrase", input: "Ungal prachinai allathu thevaiyai thelivagavum muzhuvagavum vilakkumaaru kettukkolgirom, athanaal viraivana theervu vazhanga iyalum " },
];

for (const tc of POS_TESTS) {
  test(`${tc.id} - ${tc.name}`, async ({ page }) => {
    const box = await openChangathi(page);
    await typeHuman(box, tc.input);

    const valueNow = await getValue(box);
    console.log(`${tc.id} => ${valueNow}`);

    // POS = must show Tamil letters
    expect(valueNow).toMatch(/[\u0B80-\u0BFF]/);
  });
}
