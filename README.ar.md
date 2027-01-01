<div dir="rtl">

# dz-wilayas

[English](./README.md) · **العربية** · [Français](./README.fr.md)

مكتبة سريعة ومُنمّطة (typed) لبيانات ولايات الجزائر الـ 69، بأسمائها بالعربية والفرنسية والإنجليزية.

- تعمل مع TypeScript و JavaScript (‏`import` و `require`)
- تعريفات أنواع كاملة، منها النوع `WilayaCode` الذي يقترح تلقائيًا الرموز من `"01"` إلى `"69"`
- 552 دائرة مربوطة بولاياتها
- 1541 بلدية مربوطة بدائرتها وولايتها، مع رموز ONS
- البحث يتم عبر فهارس مبنية مسبقًا، فلا يمر على القائمة كاملة في كل مرة
- البحث بالاسم لا يتأثر بحالة الأحرف ولا بالحركات ولا بأشكال الهمزة والتاء المربوطة (`الاغواط` = `الأغواط`، و `Bejaia` = `Béjaïa`)
- بدون أي اعتماديات (dependencies)

## التثبيت

</div>

```bash
npm install dz-wilayas
# أو
pnpm add dz-wilayas
# أو
yarn add dz-wilayas
```

<div dir="rtl">

## الاستعمال

### TypeScript / ES modules

</div>

```ts
import { getWilaya, findWilayaByName, type Wilaya } from "dz-wilayas";

const algiers = getWilaya(16);
console.log(algiers?.name.ar); // "الجزائر"
console.log(algiers?.name.fr); // "Alger"
console.log(algiers?.name.en); // "Algiers"

findWilayaByName("بجاية")?.code;   // "06"
findWilayaByName("الاغواط")?.code; // "03"
```

<div dir="rtl">

### JavaScript / CommonJS

</div>

```js
const { getWilaya, getWilayas } = require("dz-wilayas");

console.log(getWilayas().length); // 69
console.log(getWilaya("31").name.ar); // "وهران"
```

<div dir="rtl">

## شكل كائن الولاية

</div>

```ts
{
  code: "16",
  name:    { ar: "الجزائر", fr: "Alger", en: "Algiers" },
  capital: { ar: "الجزائر", fr: "Alger", en: "Algiers" },
  region: "Nord",
  postalCode: "16000",
}
```

<div dir="rtl">

الولايات المستحدثة بعد 1984 لها أيضًا `parentCode`، أي رمز الولاية الأم التي انفصلت عنها. وبعضها له `aliases`، وهي كتابات أخرى للاسم يتعرف عليها البحث أيضًا:

</div>

```ts
{
  code: "65",
  name:    { ar: "عين وسارة", fr: "Aïn Ouessara", en: "Aïn Ouessara" },
  capital: { ar: "عين وسارة", fr: "Aïn Ouessara", en: "Aïn Ouessara" },
  region: "Centre-Sud",
  parentCode: "17",          // الجلفة
  aliases: ["Aïn Oussera"],
}
```

<div dir="rtl">

## الولايات الـ 69

| الرموز | السند القانوني |
| --- | --- |
| 01–48 | التقسيم الإقليمي لسنة 1984 (القانون 84-09) |
| 49–58 | القانون 19-12 المؤرخ في 11 ديسمبر 2019 |
| 59–69 | القانون 26-06 المؤرخ في 4 أفريل 2026 (الجريدة الرسمية رقم 25) والمرسوم الرئاسي 26-206 (الجريدة الرسمية رقم 40، جوان 2026) |

بخصوص الولايات من 59 إلى 69:

- الحقل `postalCode` غير محدد بعد، لأن بريد الجزائر لم يمنحها رموزًا بعد.
- الحقل `region` هو منطقة الولاية الأم.
- رموز ترقيم السيارات الجديدة من 59 إلى 69 تدخل حيز التنفيذ في 1 جانفي 2027.

</div>

<div dir="rtl">

## الدوال (API)

### الولايات

| الدالة | القيمة المُرجعة | الوصف |
| --- | --- | --- |
| `getWilayas()` | `readonly Wilaya[]` | كل الولايات الـ 69 مرتبة حسب الرمز. |
| `getWilaya(code)` | `Wilaya \| undefined` | البحث بالرمز. تقبل `16` أو `"16"` أو `6` أو `"06"`. |
| `getWilayaOrThrow(code)` | `Wilaya` | مثل `getWilaya` لكنها ترمي `WilayaNotFoundError` إذا لم تجد الولاية. |
| `getParentWilaya(code)` | `Wilaya | undefined` | الولاية الأم. `getParentWilaya(59)` تُرجع الأغواط. |
| `getChildWilayas(code)` | `readonly Wilaya[]` | الولايات المنبثقة عنها. `getChildWilayas(17)` تُرجع عين وسارة ومسعد. |
| `findWilayaByName(name, options?)` | `Wilaya \| undefined` | البحث بالاسم بأي لغة. ضع `options.locale` على `"ar"` أو `"fr"` أو `"en"` لتحديد لغة واحدة. |
| `findWilayaByNameOrThrow(name, options?)` | `Wilaya` | مثل `findWilayaByName` لكنها ترمي `WilayaNotFoundError`. |

### المناطق

| الدالة | القيمة المُرجعة | الوصف |
| --- | --- | --- |
| `getRegions()` | `readonly Region[]` | كل المناطق التي تضم ولايات. |
| `getWilayasByRegion(region)` | `readonly Wilaya[]` | ولايات منطقة معينة (بدون اعتبار حالة الأحرف). تُرجع `[]` إذا لم توجد ولايات. |

### الدوائر

عدد الدوائر 552. لكل دائرة مُعرّف `id` مكوّن من رمز الولاية واسم الدائرة بالفرنسية، مثل `"16-cheraga"`. وبعض الدوائر لها `aliases`، وهي كتابات قديمة للاسم يجدها البحث أيضًا.

| الدالة | القيمة المُرجعة | الوصف |
| --- | --- | --- |
| `getDairas(wilaya?)` | `readonly Daira[]` | كل الدوائر، أو دوائر ولاية واحدة. تُرجع `[]` إذا كان رمز الولاية غير موجود. |
| `getDaira(id)` | `Daira | undefined` | البحث عن دائرة بالمُعرّف. |
| `getDairaOrThrow(id)` | `Daira` | مثل `getDaira` لكنها ترمي `WilayaNotFoundError`. |
| `findDairasByName(name, options?)` | `readonly Daira[]` | البحث بالاسم بأي لغة. تُرجع مصفوفة لأن بعض الأسماء موجودة في أكثر من ولاية. الخيارات: `wilaya` و `locale`. |

</div>

```ts
import { getDairas, getDaira, findDairasByName } from "dz-wilayas";

getDairas(16).length;          // 13
getDaira("16-cheraga");
// { id: "16-cheraga", wilayaCode: "16",
//   name: { ar: "الشراقة", fr: "Chéraga", en: "Chéraga" }, communeCount: 5 }

findDairasByName("Mansourah");                // تلمسان، برج بوعريريج، غرداية، المنيعة
findDairasByName("Mansourah", { wilaya: 34 }); // برج بوعريريج فقط
```

<div dir="rtl">

### من الولاية إلى دوائرها وبلدياتها

لكل كائن ولاية ودائرة دوال تُرجع ما يتبعه مباشرة، فلا حاجة لتمرير الرموز والمُعرّفات يدويًا:

| الدالة | القيمة المُرجعة | تكافئ |
| --- | --- | --- |
| `wilaya.getDairas()` | `readonly Daira[]` | `getDairas(wilaya.code)` |
| `wilaya.getCommunes()` | `readonly Commune[]` | `getCommunes({ wilaya: wilaya.code })` |
| `daira.getCommunes()` | `readonly Commune[]` | `getCommunes({ daira: daira.id })` |
| `daira.getWilaya()` | `Wilaya` | `getWilaya(daira.wilayaCode)` |

</div>

```ts
import { getWilaya } from "dz-wilayas";

const alger = getWilaya(16);
const dairas = alger?.getDairas();          // دوائر الجزائر الـ 13
const communes = dairas?.[0].getCommunes(); // بلديات أول دائرة

for (const daira of getWilaya(31)?.getDairas() ?? []) {
  console.log(daira.name.ar, daira.getCommunes().map((c) => c.name.ar));
}
```

<div dir="rtl">

هذه الدوال غير قابلة للتعداد (non-enumerable): لا تظهر في `JSON.stringify` ولا `Object.keys` ولا `{ ...wilaya }`، فتبقى الكائنات بيانات عادية عند تحويلها إلى JSON.

</div>

<div dir="rtl">

### البلديات

عدد البلديات 1541. لكل بلدية مُعرّف `id` مكوّن من رمز الولاية واسمها بالفرنسية، و `dairaId` و `wilayaCode` اللذان تنتمي إليهما، و `onsCode`. رمز ONS هو الرمز ذو الأرقام الأربعة في تسمية الـ 48 ولاية: البلديات التي انتقلت إلى ولايات جديدة تحتفظ برمزها القديم، و6 بلديات من ولاية البيض سابقًا ليس لها رمز.

| الدالة | القيمة المُرجعة | الوصف |
| --- | --- | --- |
| `getCommunes(filter?)` | `readonly Commune[]` | كل البلديات، أو بلديات `{ wilaya }` و/أو `{ daira }`. تُرجع `[]` إذا لم تتطابق أي بلدية. |
| `getCommune(id)` | `Commune \| undefined` | البحث عن بلدية بالمُعرّف. |
| `getCommuneOrThrow(id)` | `Commune` | مثل `getCommune` لكنها ترمي `WilayaNotFoundError`. |
| `getCommuneByOnsCode(code)` | `Commune \| undefined` | البحث عن بلدية برمز ONS. تقبل `1601` أو `"1601"` أو `101`. |
| `findCommunesByName(name, options?)` | `readonly Commune[]` | البحث بالاسم بأي لغة، بما فيها الكتابات القديمة. الخيارات: `wilaya` و `daira` و `locale`. |

</div>

```ts
import { getCommunes, getCommune, getCommuneByOnsCode, findCommunesByName } from "dz-wilayas";

getCommunes({ wilaya: 16 }).length;    // 57
getCommunes({ daira: "16-sidi-mhamed" }); // الجزائر الوسطى، المدنية، المرادية، سيدي امحمد
getCommune("16-alger-centre");
// { id: "16-alger-centre", wilayaCode: "16", dairaId: "16-sidi-mhamed",
//   name: { ar: "الجزائر الوسطى", fr: "Alger-Centre", en: "Alger-Centre" }, onsCode: "1601" }

getCommuneByOnsCode(3101);              // Oran
findCommunesByName("Messerghin");       // مسرغين (كتابة قديمة)
```

<div dir="rtl">

### أدوات مساعدة

| الدالة | القيمة المُرجعة | الوصف |
| --- | --- | --- |
| `isWilayaCode(value)` | `boolean` | تتحقق من النوع: `true` إذا كانت القيمة رمزًا موجودًا من رقمين مثل `"16"`. |
| `toWilayaCode(input)` | `WilayaCode \| undefined` | تحوّل `16` أو `"6"` إلى `"16"` أو `"06"`. |
| `normalizeName(text)` | `string` | دالة التوحيد المستعملة في البحث بالاسم، مفيدة للفلترة الخاصة بك. |

### الأنواع (Types)

`Wilaya`، `Daira`، `Commune`، `CommuneId`، `CommuneFilter`، `FindCommunesOptions`، `DairaId`، `FindDairasOptions`، `WilayaCode`، `WilayaCodeInput`، `Region`، `Locale`، `LocalizedName`، `FindByNameOptions`.

### الأخطاء

ترمي دوال `...OrThrow` الخطأ `WilayaNotFoundError`، وتحمل خاصيته `query` القيمة التي تم البحث عنها.

</div>

```ts
import { getWilayaOrThrow, WilayaNotFoundError } from "dz-wilayas";

try {
  getWilayaOrThrow(99);
} catch (error) {
  if (error instanceof WilayaNotFoundError) console.log(error.query); // 99
}
```

<div dir="rtl">

## الانتقال من الإصدار 1

غيّر الإصدار 2 شكل كائن الولاية:

| الإصدار 1 | الإصدار 2 |
| --- | --- |
| `name` | `name.fr` |
| `ar_name` | `name.ar` |
| (غير موجود) | `name.en` |
| `capital` | `capital.fr` (وأيضًا `capital.ar` و `capital.en`) |
| `codePostal` | `postalCode` |

دوال الإصدار 1 ما زالت تعمل لكنها مُهملة (deprecated)، وما زالت ترمي خطأ إذا لم تجد نتيجة:

| الإصدار 1 (مُهمل) | البديل في الإصدار 2 |
| --- | --- |
| `getAllWilayas()` | `getWilayas()` |
| `getWilayaByCode(code)` | `getWilaya(code)` أو `getWilayaOrThrow(code)` |
| `getWilayaByName(name)` | `findWilayaByName(name, { locale: "fr" })` |
| `getWilayaByArName(name)` | `findWilayaByName(name, { locale: "ar" })` |
| `getWilayaByRegion(region)` | `getWilayasByRegion(region)` |

تم أيضًا إصلاح خلل: `getWilayaByCode(16)` برقم كانت ترمي خطأ، والآن تُرجع ولاية الجزائر.

## التطوير

</div>

```bash
pnpm install
pnpm test       # تشغيل الاختبارات
pnpm typecheck  # فحص الأنواع
pnpm build      # بناء dist/ (ESM و CJS و .d.ts)
pnpm check      # كل ما سبق
```

<div dir="rtl">

## مصادر البيانات

الدوائر مأخوذة من [othmanus/algeria-cities](https://github.com/othmanus/algeria-cities) (تقسيم 58 ولاية)، ثم نُقلت إلى الولايات من 59 إلى 69 حسب قوائم البلديات في [MGhemri/DZ_cities_69_wilayas](https://github.com/MGhemri/DZ_cities_69_wilayas) و [islam-re/Algeria-wilayas](https://github.com/islam-re/Algeria-wilayas). راجع [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md). البلديات مأخوذة من نفس المصادر، ورموز ONS من [dzcode-io/leblad](https://github.com/dzcode-io/leblad). الأسماء الفرنسية بالـ accents، والدوائر المستحدثة منذ 2018 (عين السمارة، برج عمر إدريس، الدبداب)، مأخوذة من صفحات ويكيبيديا الفرنسية « Daïras de la wilaya de … ». الكتابات القديمة محفوظة في `aliases`، والبحث يجدها دائمًا.

إذا وجدت خطأ، افتح issue مع ذكر المصدر الرسمي.

## الرخصة

MIT

</div>
